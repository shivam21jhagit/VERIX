import mongoose from "mongoose";
const schema=new mongoose.Schema({organization:{type:mongoose.Schema.Types.ObjectId,ref:"Organization",required:true},name:{type:String,required:true},type:{type:String,required:true},description:{type:String,default:""},fields:[{key:String,label:String,type:{type:String,default:"text"},required:{type:Boolean,default:true}}],active:{type:Boolean,default:true}},{timestamps:true});
export default mongoose.model("CredentialTemplate",schema);
