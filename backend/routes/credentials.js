import express from "express";import crypto from "crypto";import {v4 as uuid} from "uuid";import {Wallet,verifyMessage} from "ethers";import Credential from "../models/Credential.js";import User from "../models/User.js";import {requireAuth,requireRole} from "../middleware/auth.js";
import {canonicalize} from "../utils/canonical.js";
const r=express.Router();
const canonical=o=>JSON.stringify(o,Object.keys(o).sort());
const hash=o=>crypto.createHash("sha256").update(canonical(o)).digest("hex");
const signer=()=>process.env.ISSUER_PRIVATE_KEY?new Wallet(process.env.ISSUER_PRIVATE_KEY):null;

r.post("/issue",requireAuth,requireRole("ISSUER","ADMIN"),async(req,res)=>{try{
 const{holderEmail,title,type="EDUCATION",description="",subjectData,expiresAt}=req.body;
 if(!holderEmail||!title||!subjectData)return res.status(400).json({message:"holderEmail, title and subjectData are required"});
 const holder=await User.findOne({email:holderEmail.toLowerCase()});if(!holder)return res.status(404).json({message:"Holder not found"});
 const credentialId=`VX-${Date.now().toString(36).toUpperCase()}-${uuid().slice(0,6).toUpperCase()}`;
 const issuedAt=new Date().toISOString();
 const credentialJson={"@context":["https://www.w3.org/ns/credentials/v2","https://verix.network/credentials/v2"],type:["VerifiableCredential",`${type}Credential`],id:`urn:verix:${credentialId}`,issuer:{id:`did:verix:user:${req.userId}`},issuanceDate:issuedAt,expirationDate:expiresAt||undefined,credentialSubject:{id:`did:verix:user:${holder._id}`,...subjectData}};
 const clean=JSON.parse(JSON.stringify(credentialJson));const credentialHash=hash(clean);let signature=null,signingAddress=null;
 const s=signer();if(s){signature=await s.signMessage(credentialHash);signingAddress=s.address;}
 const credential=await Credential.create({credentialId,type,title,description,issuer:req.userId,holder:holder._id,subjectData,credentialHash,signature,signingAddress,credentialJson:clean,expiresAt:expiresAt||null});
 await User.findByIdAndUpdate(req.userId,{$inc:{"stats.credentialsIssued":1}});await User.findByIdAndUpdate(holder._id,{$inc:{"stats.credentialsReceived":1}});
 const full=await Credential.findById(credential._id).populate("issuer","fullName organization email").populate("holder","fullName email handle");res.status(201).json({credential:full,cryptographic:{signed:Boolean(signature),algorithm:"EIP-191 message signature",hashAlgorithm:"SHA-256"}});
}catch(e){console.error(e);res.status(500).json({message:"Credential issuance failed"})}});

r.get("/mine",requireAuth,async(req,res)=>{const list=await Credential.find({holder:req.userId}).populate("issuer","fullName organization").sort({createdAt:-1});res.json({credentials:list})});
r.get("/issued",requireAuth,requireRole("ISSUER","ADMIN"),async(req,res)=>{const list=await Credential.find({issuer:req.userId}).populate("holder","fullName email handle").sort({createdAt:-1});res.json({credentials:list})});
r.post("/:id/revoke",requireAuth,async(req,res)=>{const c=await Credential.findById(req.params.id);if(!c)return res.status(404).json({message:"Credential not found"});if(c.issuer.toString()!==req.userId&&req.role!=="ADMIN")return res.status(403).json({message:"Not allowed"});c.status="REVOKED";c.revokedAt=new Date();await c.save();res.json({credential:c})});

r.post("/:id/share",requireAuth,async(req,res)=>{const c=await Credential.findById(req.params.id);if(!c)return res.status(404).json({message:"Credential not found"});if(c.holder.toString()!==req.userId&&c.issuer.toString()!==req.userId&&req.role!=="ADMIN")return res.status(403).json({message:"Not allowed"});c.shareToken=crypto.randomBytes(24).toString("hex");c.shareCreatedAt=new Date();await c.save();res.json({shareToken:c.shareToken,verificationPath:`/verify/share/${c.shareToken}`})});
export default r;
