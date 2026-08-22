import express from 'express';
import AuditLog from '../models/AuditLog.js';
import Notification from '../models/Notification.js';
import {requireAuth} from '../middleware/auth.js';
const r=express.Router();
r.get('/',requireAuth,async(req,res)=>{const logs=await AuditLog.find({actor:req.userId}).sort({createdAt:-1}).limit(100);res.json({logs})});
r.get('/notifications',requireAuth,async(req,res)=>{const notifications=await Notification.find({user:req.userId}).sort({createdAt:-1}).limit(50);res.json({notifications})});
r.post('/notifications/:id/read',requireAuth,async(req,res)=>{const n=await Notification.findOneAndUpdate({_id:req.params.id,user:req.userId},{readAt:new Date()},{new:true});if(!n)return res.status(404).json({message:'Notification not found'});res.json({notification:n})});
export default r;
