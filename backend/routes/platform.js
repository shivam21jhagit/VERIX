import express from 'express';
import Credential from '../models/Credential.js';
import Organization from '../models/Organization.js';
import VerificationRequest from '../models/VerificationRequest.js';
import AuditLog from '../models/AuditLog.js';
import {requireApiKey} from '../middleware/apiKey.js';
const r=express.Router();
const publicFields='credentialId type title description issuedAt expiresAt status credentialHash blockchainTx issuer holder';

r.get('/v1/verify/:credentialId',requireApiKey,async(req,res)=>{
 const c=await Credential.findOne({credentialId:req.params.credentialId}).populate('issuer','fullName organization walletAddress isVerifiedOnChain');
 if(!c)return res.status(404).json({verified:false,message:'Credential not found'});
 const expired=c.expiresAt&&new Date(c.expiresAt)<new Date();
 const status=expired?'EXPIRED':c.status;
 const verified=status==='ACTIVE'&&Boolean(c.signature||c.credentialHash);
 await VerificationRequest.create({verifier:null,credential:c._id,purpose:'API verification',status:'COMPLETED',completedAt:new Date()}).catch(()=>{});
 await AuditLog.create({organization:req.organization._id,action:'API_VERIFY',resourceType:'Credential',resourceId:c.credentialId,metadata:{verified,status}});
 res.json({verified,status,credential:{credentialId:c.credentialId,type:c.type,title:c.title,issuer:c.issuer?.organization||c.issuer?.fullName,issuedAt:c.issuedAt,expiresAt:c.expiresAt,hash:c.credentialHash}});
});

r.get('/v1/issuers/:slug',requireApiKey,async(req,res)=>{const org=await Organization.findOne({slug:req.params.slug});if(!org)return res.status(404).json({message:'Issuer not found'});res.json({issuer:{name:org.name,type:org.type,slug:org.slug,verified:org.verified,website:org.website,description:org.description}})});
export default r;
