import express from 'express';
import User from '../models/User.js';
import {requireAuth} from '../middleware/auth.js';
const r=express.Router();
r.get('/',requireAuth,async(req,res)=>{const u=await User.findById(req.userId);if(!u)return res.status(404).json({message:'User not found'});res.json({user:u.toSafeJSON()})});
r.patch('/wallet',requireAuth,async(req,res)=>{const {walletAddress,identityHash,identityTxHash,isVerifiedOnChain}=req.body;if(!walletAddress||!/^0x[a-fA-F0-9]{40}$/.test(walletAddress))return res.status(400).json({message:'Valid wallet address required'});const u=await User.findByIdAndUpdate(req.userId,{walletAddress,identityHash,identityTxHash,isVerifiedOnChain:Boolean(isVerifiedOnChain)},{new:true});res.json({user:u.toSafeJSON()})});
r.patch('/',requireAuth,async(req,res)=>{const allowed=['bio','profilePhoto','organization'];const update={};for(const k of allowed)if(req.body[k]!==undefined)update[k]=req.body[k];const u=await User.findByIdAndUpdate(req.userId,update,{new:true});res.json({user:u.toSafeJSON()})});
export default r;
