import mongoose from "mongoose";
const schema=new mongoose.Schema({organization:{type:mongoose.Schema.Types.ObjectId,ref:"Organization",required:true},name:{type:String,required:true},prefix:{type:String,required:true},hash:{type:String,required:true},lastUsedAt:{type:Date,default:null},revokedAt:{type:Date,default:null}},{timestamps:true});
export default mongoose.model("ApiKey",schema);
