import express from 'express';
import crypto from 'crypto';
import Credential from '../models/Credential.js';
import Presentation from '../models/Presentation.js';
import Consent from '../models/Consent.js';
import {requireAuth} from '../middleware/auth.js';
const r=express.Router();
const hash=o=>crypto.createHash('sha256').update(JSON.stringify(o,Object.keys(o).sort())).digest('hex');
const id=()=>`VP-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

r.get('/credentials',requireAuth,async(req,res)=>{
 const list=await Credential.find({holder:req.userId}).select('credentialId title type status credentialJson expiresAt issuedAt').sort({createdAt:-1});
 res.json({credentials:list});
});

r.post('/presentations',requireAuth,async(req,res)=>{
 try{
  const {credentialId,purpose,fields=[]}=req.body;
  if(!credentialId||!purpose||!Array.isArray(fields)||!fields.length)return res.status(400).json({message:'credentialId, purpose and at least one field are required'});
  const c=await Credential.findOne({credentialId,holder:req.userId});
  if(!c)return res.status(404).json({message:'Credential not found in your wallet'});
  if(c.status!=='ACTIVE'||(c.expiresAt&&new Date(c.expiresAt)<new Date()))return res.status(400).json({message:'Credential is not active'});
  const subject=c.credentialJson?.credentialSubject||{};
  const disclosed={id:subject.id};
  for(const field of fields){if(field==='id')continue;if(Object.prototype.hasOwnProperty.call(subject,field))disclosed[field]=subject[field];}
  const presentation={
   '@context':['https://www.w3.org/ns/credentials/v2'],
   type:['VerifiablePresentation'],
   id:`urn:uuid:${crypto.randomUUID()}`,
   holder:subject.id,
   verifiableCredential:[{...c.credentialJson,credentialSubject:disclosed}],
   proof:{type:'VERIX-SelectiveDisclosure-Demo',created:new Date().toISOString(),proofPurpose:'authentication',verificationMethod:subject.id}
  };
  const presentationId=id();
  const record=await Presentation.create({presentationId,holder:req.userId,credential:c._id,purpose,disclosedFields:fields,presentation,challenge:hash({presentationId,purpose}),expiresAt:new Date(Date.now()+15*60*1000)});
  await Consent.create({holder:req.userId,credential:c._id,purpose,fields,status:'GRANTED',expiresAt:record.expiresAt});
  res.status(201).json({presentationId,expiresAt:record.expiresAt,presentation,privacy:{mode:'selective-disclosure',note:'Only selected credentialSubject fields are included. This MVP does not claim zero-knowledge cryptographic proof.'}});
 }catch(e){console.error(e);res.status(500).json({message:'Presentation creation failed'})}
});

r.get('/presentations/:presentationId',async(req,res)=>{
 const p=await Presentation.findOne({presentationId:req.params.presentationId}).populate('credential','credentialId title type');
 if(!p)return res.status(404).json({message:'Presentation not found'});
 if(p.status!=='ACTIVE'||(p.expiresAt&&new Date(p.expiresAt)<new Date()))return res.status(410).json({message:'Presentation expired or unavailable'});
 res.json({presentationId:p.presentationId,purpose:p.purpose,disclosedFields:p.disclosedFields,expiresAt:p.expiresAt,presentation:p.presentation});
});

r.post('/consent/:id/revoke',requireAuth,async(req,res)=>{
 const c=await Consent.findById(req.params.id);
 if(!c||c.holder.toString()!==req.userId)return res.status(404).json({message:'Consent not found'});
 c.status='REVOKED';c.revokedAt=new Date();await c.save();
 res.json({consent:c});
});

export default r;
