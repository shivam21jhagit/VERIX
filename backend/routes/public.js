import express from 'express';
import Organization from '../models/Organization.js';
import Credential from '../models/Credential.js';
const r=express.Router();
r.get('/issuers',async(req,res)=>{const q=(req.query.q||'').trim();const filter={verified:true,...(q?{name:{$regex:q,$options:'i'}}:{})};const issuers=await Organization.find(filter).select('name slug type description website logoUrl verified').sort({name:1}).limit(50);res.json({issuers})});
r.get('/issuers/:slug',async(req,res)=>{const org=await Organization.findOne({slug:req.params.slug,verified:true});if(!org)return res.status(404).json({message:'Issuer not found'});const credentials=await Credential.countDocuments({issuer:org.owner,status:'ACTIVE'});res.json({issuer:{name:org.name,slug:org.slug,type:org.type,description:org.description,website:org.website,verified:org.verified,activeCredentials:credentials}})});
r.get('/credentials/:credentialId',async(req,res)=>{const c=await Credential.findOne({credentialId:req.params.credentialId}).populate('issuer','fullName organization walletAddress isVerifiedOnChain');if(!c)return res.status(404).json({message:'Credential not found'});const expired=c.expiresAt&&new Date(c.expiresAt)<new Date();res.json({verified:c.status==='ACTIVE'&&!expired,credential:{credentialId:c.credentialId,title:c.title,type:c.type,description:c.description,issuedAt:c.issuedAt,expiresAt:c.expiresAt,status:expired?'EXPIRED':c.status,issuer:c.issuer?.organization||c.issuer?.fullName,issuerOnChain:Boolean(c.issuer?.isVerifiedOnChain),hash:c.credentialHash}})});
export default r;
