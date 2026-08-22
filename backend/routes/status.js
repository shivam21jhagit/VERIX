import express from 'express';
import StatusEntry from '../models/StatusEntry.js';
import Credential from '../models/Credential.js';
const router=express.Router();
router.get('/:credentialId',async(req,res)=>{const c=await Credential.findOne({credentialId:req.params.credentialId});if(!c)return res.status(404).json({message:'Credential not found'});let e=await StatusEntry.findOne({credential:c._id});if(!e)e=await StatusEntry.create({credential:c._id,index:0,status:c.status==='REVOKED'?'REVOKED':'VALID'});res.json({credentialId:c.credentialId,status:e.status,index:e.index,listVersion:e.listVersion,updatedAt:e.updatedAt});});
export default router;
