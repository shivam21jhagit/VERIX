import express from 'express';
import mongoose from 'mongoose';
import {requireAuth} from '../middleware/auth.js';
import Organization from '../models/Organization.js';
import Credential from '../models/Credential.js';
import ProtocolSession from '../models/ProtocolSession.js';

const r=express.Router();

r.get('/status',async(req,res)=>{
  const db=mongoose.connection.readyState===1;
  const configured={
    database:db,
    jwt:Boolean(process.env.JWT_SECRET),
    publicBaseUrl:Boolean(process.env.PUBLIC_BASE_URL),
    issuerSigningKey:Boolean(process.env.ISSUER_PRIVATE_KEY),
    clientUrl:Boolean(process.env.CLIENT_URL)
  };
  const productionReady=Object.values(configured).every(Boolean);
  res.json({service:'VERIX',version:'11.0.0',environment:process.env.NODE_ENV||'development',productionReady,configured,standards:{vcDataModel:'2.0',openid4vci:'1.0',openid4vp:'1.0',statusList:'1.0'},security:{httpsRequired:process.env.NODE_ENV==='production',privateKeysServerSide:false,requestIds:true}});
});

r.get('/passport',requireAuth,async(req,res)=>{
  const [credentials,issued,offers]=await Promise.all([
    Credential.countDocuments({holder:req.userId}),
    Credential.countDocuments({issuer:req.userId}),
    ProtocolSession.countDocuments({user:req.userId,kind:'ISSUANCE',status:'PENDING'})
  ]);
  const org=await Organization.findOne({owner:req.userId}).select('name verified plan');
  res.json({identity:{userId:req.userId,role:req.role},credentials:{held:credentials,issued,pendingOffers:offers},organization:org||null,journey:[
    {key:'identity',label:'Identity created',complete:true},
    {key:'credential',label:'Credential received',complete:credentials>0},
    {key:'wallet',label:'Secure wallet ready',complete:true},
    {key:'presentation',label:'Presentation ready',complete:credentials>0},
    {key:'verification',label:'Verification network',complete:true}
  ]});
});

export default r;
