import mongoose from 'mongoose';
const schema=new mongoose.Schema({
  kind:{type:String,enum:['ISSUANCE','PRESENTATION'],required:true,index:true},
  sessionId:{type:String,unique:true,index:true},
  user:{type:mongoose.Schema.Types.ObjectId,ref:'User',default:null},
  organization:{type:mongoose.Schema.Types.ObjectId,ref:'Organization',default:null},
  credential:{type:mongoose.Schema.Types.ObjectId,ref:'Credential',default:null},
  preAuthorizedCodeHash:{type:String,default:null,index:true},
  accessTokenHash:{type:String,default:null,index:true},
  clientId:{type:String,default:null},
  nonce:{type:String,default:null},
  request:{type:Object,default:null},
  status:{type:String,enum:['PENDING','AUTHORIZED','USED','EXPIRED','REVOKED'],default:'PENDING'},
  expiresAt:{type:Date,required:true},
  usedAt:{type:Date,default:null}
},{timestamps:true});
schema.index({expiresAt:1},{expireAfterSeconds:0});
export default mongoose.model('ProtocolSession',schema);
