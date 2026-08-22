import mongoose from 'mongoose';
const schema=new mongoose.Schema({
  presentationId:{type:String,unique:true,index:true},holder:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},credential:{type:mongoose.Schema.Types.ObjectId,ref:'Credential',required:true},verifier:{type:mongoose.Schema.Types.ObjectId,ref:'User',default:null},purpose:{type:String,required:true},disclosedFields:[{type:String}],presentation:{type:Object,required:true},challenge:{type:String,default:null},status:{type:String,enum:['ACTIVE','USED','REVOKED'],default:'ACTIVE'},expiresAt:{type:Date,default:null}
},{timestamps:true});
export default mongoose.model('Presentation',schema);
