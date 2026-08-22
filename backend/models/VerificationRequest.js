import mongoose from "mongoose";
const schema=new mongoose.Schema({verifier:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},credential:{type:mongoose.Schema.Types.ObjectId,ref:"Credential",required:true},purpose:{type:String,default:"Credential verification"},status:{type:String,enum:["PENDING","COMPLETED","EXPIRED"],default:"PENDING"},completedAt:{type:Date,default:null}},{timestamps:true});
export default mongoose.model("VerificationRequest",schema);
