import express from 'express';
import crypto from 'crypto';
import ProtocolSession from '../models/ProtocolSession.js';
import Credential from '../models/Credential.js';
import User from '../models/User.js';
import StatusEntry from '../models/StatusEntry.js';
import {requireAuth,requireRole} from '../middleware/auth.js';
import {verifyMessage} from 'ethers';

const r=express.Router();
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const token=()=>crypto.randomBytes(32).toString('base64url');
const issuerBase=()=>process.env.PUBLIC_BASE_URL||'http://localhost:5000';

// OpenID4VCI issuer metadata. This is the interoperability surface; production deployments must complete conformance testing.
r.get('/.well-known/openid-credential-issuer',async(req,res)=>{
  const base=issuerBase();
  res.json({
    credential_issuer:base,
    credential_endpoint:`${base}/api/protocols/oid4vci/credential`,
    token_endpoint:`${base}/api/protocols/oid4vci/token`,
    credential_configurations_supported:{
      EducationCredential:{format:'jwt_vc_json',scope:'education_credential',cryptographic_binding_methods_supported:['did','jwk'],credential_signing_alg_values_supported:['ES256K']},
      EmploymentCredential:{format:'jwt_vc_json',scope:'employment_credential',cryptographic_binding_methods_supported:['did','jwk'],credential_signing_alg_values_supported:['ES256K']}
    },
    display:[{name:'VERIX Trust Network'}]
  });
});

r.post('/oid4vci/offers',requireAuth,requireRole('ISSUER','ADMIN'),async(req,res)=>{
  try{
    const {credentialId}=req.body;
    const c=await Credential.findOne({credentialId,issuer:req.userId});
    if(!c)return res.status(404).json({message:'Credential not found'});
    const code=token();
    const sessionId=`vci_${crypto.randomUUID()}`;
    const expiresAt=new Date(Date.now()+10*60*1000);
    await ProtocolSession.create({kind:'ISSUANCE',sessionId,credential:c._id,user:c.holder,organization:null,preAuthorizedCodeHash:sha(code),status:'PENDING',expiresAt});
    const offer={credential_issuer:issuerBase(),credential_configuration_ids:[c.type==='EDUCATION'?'EducationCredential':'EmploymentCredential'],grants:{'urn:ietf:params:oauth:grant-type:pre-authorized_code':{['pre-authorized_code']:code}}};
    res.status(201).json({sessionId,expiresAt,credential_offer:offer,credential_offer_uri:`${issuerBase()}/api/protocols/oid4vci/offer/${sessionId}`});
  }catch(e){console.error(e);res.status(500).json({message:'Offer creation failed'})}
});

r.get('/oid4vci/offer/:sessionId',async(req,res)=>{
  const s=await ProtocolSession.findOne({sessionId:req.params.sessionId});
  if(!s)return res.status(404).json({message:'Offer not found'});
  if(s.expiresAt<new Date())return res.status(410).json({message:'Offer expired'});
  const c=await Credential.findById(s.credential);
  if(!c)return res.status(404).json({message:'Credential unavailable'});
  res.json({credential_issuer:issuerBase(),credential_configuration_ids:[c.type==='EDUCATION'?'EducationCredential':'EmploymentCredential'],grants:{'urn:ietf:params:oauth:grant-type:pre-authorized_code':{['pre-authorized_code']:'REDACTED'}},sessionId:s.sessionId,expiresAt:s.expiresAt});
});

r.post('/oid4vci/token',async(req,res)=>{
  const code=req.body['pre-authorized_code'];
  if(!code)return res.status(400).json({error:'invalid_request'});
  const s=await ProtocolSession.findOne({preAuthorizedCodeHash:sha(code),kind:'ISSUANCE'});
  if(!s||s.expiresAt<new Date()||s.status==='USED')return res.status(400).json({error:'invalid_grant'});
  const access=token();s.accessTokenHash=sha(access);s.status='AUTHORIZED';await s.save();
  res.json({access_token:access,token_type:'bearer',expires_in:600,c_nonce:token(),c_nonce_expires_in:600});
});

r.post('/oid4vci/credential',async(req,res)=>{
  const auth=req.get('authorization')||'';const access=auth.startsWith('Bearer ')?auth.slice(7):null;
  if(!access)return res.status(401).json({error:'invalid_token'});
  const s=await ProtocolSession.findOne({accessTokenHash:sha(access),kind:'ISSUANCE'}).populate('credential');
  if(!s||s.expiresAt<new Date()||s.status!=='AUTHORIZED')return res.status(401).json({error:'invalid_token'});
  s.status='USED';s.usedAt=new Date();await s.save();
  const c=s.credential;
  res.json({format:'jwt_vc_json',credential: c.credentialJson,credential_id:c.credentialId,notification_id:s.sessionId});
});

// OpenID4VP-style request creation for a verifier. The request is intentionally format-neutral.
r.post('/oid4vp/requests',requireAuth,requireRole('VERIFIER','ISSUER','ADMIN'),async(req,res)=>{
  try{
    const {purpose='Credential verification',fields=['degree','institution'],credentialType='EducationCredential'}=req.body;
    const sessionId=`vp_${crypto.randomUUID()}`;const nonce=token();const expiresAt=new Date(Date.now()+10*60*1000);
    const request={id:sessionId,client_id:`did:verix:verifier:${req.userId}`,response_type:'vp_token',response_mode:'direct_post',nonce,purpose,dcql_query:{credentials:[{id:'credential_1',format:'jwt_vc_json',meta:{type:[credentialType]},claims:fields.map(path=>({path:['credentialSubject',path]}))}]}};
    await ProtocolSession.create({kind:'PRESENTATION',sessionId,user:req.userId,clientId:request.client_id,nonce,request,status:'PENDING',expiresAt});
    res.status(201).json({requestId:sessionId,expiresAt,request,request_uri:`${issuerBase()}/api/protocols/oid4vp/requests/${sessionId}`});
  }catch(e){console.error(e);res.status(500).json({message:'Presentation request failed'})}
});

r.get('/oid4vp/requests/:id',async(req,res)=>{
 const s=await ProtocolSession.findOne({sessionId:req.params.id,kind:'PRESENTATION'});
 if(!s)return res.status(404).json({message:'Request not found'});
 if(s.expiresAt<new Date())return res.status(410).json({message:'Request expired'});
 res.json({request:s.request,expiresAt:s.expiresAt,status:s.status});
});

r.post('/oid4vp/submit',async(req,res)=>{
 try{
  const {requestId,presentation}=req.body;const s=await ProtocolSession.findOne({sessionId:requestId,kind:'PRESENTATION'});
  if(!s||s.expiresAt<new Date())return res.status(400).json({verified:false,message:'Request expired or unavailable'});
  if(!presentation)return res.status(400).json({verified:false,message:'Presentation required'});
  const nonce=presentation?.proof?.challenge;
  const nonceValid=nonce===s.nonce;
  const hasCredential=Array.isArray(presentation?.verifiableCredential)&&presentation.verifiableCredential.length>0;
  const signature=presentation?.proof?.proofValue;
  const signingAddress=presentation?.proof?.verificationMethod;
  const payload=`VERIX-PRESENTATION|${requestId}|${s.nonce}|${presentation.verifiableCredential[0]?.credentialHash||presentation.verifiableCredential[0]?.id||''}`;
  let signatureValid=false,recoveredAddress=null;
  if(signature){try{recoveredAddress=verifyMessage(payload,signature);signatureValid=!signingAddress||recoveredAddress.toLowerCase()===String(signingAddress).toLowerCase();}catch{signatureValid=false;}}
  s.status=nonceValid&&hasCredential&&signatureValid?'AUTHORIZED':'REVOKED';await s.save();
  res.json({verified:nonceValid&&hasCredential&&signatureValid,checks:{requestFound:true,nonceBound:nonceValid,credentialPresent:hasCredential,presentationSignature:signatureValid,recoveredAddress},requestId});
 }catch(e){console.error(e);res.status(500).json({verified:false,message:'Presentation verification failed'})}
});

// Minimal status-list endpoint. It is intentionally an implementation seam for W3C Bitstring Status List 1.0 conformance.
r.get('/status/:credentialId',async(req,res)=>{
 const c=await Credential.findOne({credentialId:req.params.credentialId});if(!c)return res.status(404).json({message:'Credential not found'});
 let entry=await StatusEntry.findOne({credential:c._id});if(!entry){entry=await StatusEntry.create({credential:c._id,index:await StatusEntry.countDocuments(),status:c.status==='REVOKED'?'REVOKED':'VALID'});}
 res.json({status_list:{type:'BitstringStatusList',statusPurpose:'revocation',listVersion:entry.listVersion},status:{status:entry.status,index:entry.index},standard:'W3C Bitstring Status List 1.0'});
});

r.post('/status/:credentialId',requireAuth,async(req,res)=>{
 const c=await Credential.findOne({credentialId:req.params.credentialId});if(!c)return res.status(404).json({message:'Credential not found'});
 if(c.issuer.toString()!==req.userId&&req.role!=='ADMIN')return res.status(403).json({message:'Not allowed'});
 const status=['VALID','REVOKED','SUSPENDED'].includes(req.body.status)?req.body.status:null;if(!status)return res.status(400).json({message:'Invalid status'});
 let entry=await StatusEntry.findOne({credential:c._id});if(!entry)entry=await StatusEntry.create({credential:c._id,index:await StatusEntry.countDocuments()});entry.status=status;entry.updatedAt=new Date();await entry.save();
 c.status=status==='REVOKED'?'REVOKED':status==='SUSPENDED'?'REVOKED':'ACTIVE';if(c.status==='REVOKED')c.revokedAt=new Date();await c.save();res.json({status:entry});
});
export default r;
