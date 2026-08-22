import express from "express";
import crypto from "crypto";
import { ethers } from "ethers";
import User from "../models/User.js";
import Challenge from "../models/Challenge.js";
import { requireAuth } from "../middleware/auth.js";

const r=express.Router();
const normalize=(a)=>String(a||"").toLowerCase();
const didFor=(chainId,address)=>`did:pkh:eip155:${chainId}:${normalize(address)}`;

r.post("/challenge",requireAuth,async(req,res)=>{
  const {address,chainId=1}=req.body||{};
  if(!ethers.isAddress(address)) return res.status(400).json({message:"Valid wallet address required"});
  const nonce=crypto.randomBytes(32).toString("hex");
  const expiresAt=new Date(Date.now()+5*60*1000);
  await Challenge.deleteMany({user:req.userId,used:false});
  const c=await Challenge.create({nonce,user:req.userId,address:normalize(address),purpose:"did-authentication",expiresAt});
  const message=`VERIX DID Authentication\n\nNonce: ${nonce}\nAddress: ${address}\nChain ID: ${chainId}\nExpires: ${expiresAt.toISOString()}`;
  res.json({challengeId:c._id,nonce,message,expiresAt,did:didFor(chainId,address)});
});

r.post("/verify",requireAuth,async(req,res)=>{
  try{
    const {challengeId,signature,chainId=1}=req.body||{};
    const c=await Challenge.findOne({_id:challengeId,user:req.userId,used:false});
    if(!c)return res.status(404).json({message:"Challenge not found or already used"});
    if(c.expiresAt<new Date())return res.status(410).json({message:"Challenge expired"});
    const message=`VERIX DID Authentication\n\nNonce: ${c.nonce}\nAddress: ${c.address}\nChain ID: ${chainId}\nExpires: ${c.expiresAt.toISOString()}`;
    const recovered=normalize(ethers.verifyMessage(message,signature));
    if(recovered!==c.address)return res.status(401).json({message:"Signature does not match wallet"});
    c.used=true;await c.save();
    const did=didFor(chainId,recovered);
    await User.findByIdAndUpdate(req.userId,{walletAddress:recovered,did, didVerifiedAt:new Date()});
    res.json({verified:true,address:recovered,did,chainId,verifiedAt:new Date().toISOString()});
  }catch(e){res.status(400).json({message:"Invalid signature"})}
});

r.get("/document/:address",async(req,res)=>{
  const address=req.params.address;
  if(!ethers.isAddress(address))return res.status(400).json({message:"Invalid address"});
  const chainId=Number(req.query.chainId||1);
  const did=didFor(chainId,address);
  res.json({
    "@context":["https://www.w3.org/ns/did/v1"],
    id:did,
    controller:did,
    verificationMethod:[{id:`${did}#controller`,type:"EcdsaSecp256k1RecoveryMethod2020",controller:did,blockchainAccountId:`eip155:${chainId}:${normalize(address)}`}],
    authentication:[`${did}#controller`],
    assertionMethod:[`${did}#controller`],
    service:[{id:`${did}#verix`,type:"VERIXCredentialService",serviceEndpoint:`/api/did/document/${normalize(address)}`}],
    note:"VERIX DID document for demonstration. Production interoperability should use a reviewed DID method and resolver."
  });
});

export default r;
