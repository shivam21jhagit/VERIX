import mongoose from "mongoose";
const credentialSchema=new mongoose.Schema({
  credentialId:{type:String,unique:true,index:true},
  type:{type:String,required:true},title:{type:String,required:true},description:{type:String,default:""},
  issuer:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},holder:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
  subjectData:{type:Object,required:true},credentialHash:{type:String,required:true,index:true},
  signature:{type:String,default:null},signingAddress:{type:String,default:null},
  credentialJson:{type:Object,default:null},
  blockchainTx:{type:String,default:null},status:{type:String,enum:["ACTIVE","REVOKED","EXPIRED"],default:"ACTIVE"},
  issuedAt:{type:Date,default:Date.now},expiresAt:{type:Date,default:null},revokedAt:{type:Date,default:null},
  shareToken:{type:String,index:true},shareCreatedAt:{type:Date,default:null}
},{timestamps:true});
export default mongoose.model("Credential",credentialSchema);
