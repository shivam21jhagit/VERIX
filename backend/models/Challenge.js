import mongoose from "mongoose";
const schema=new mongoose.Schema({nonce:{type:String,unique:true,index:true},user:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},address:{type:String,required:true,lowercase:true},purpose:{type:String,default:"did-authentication"},expiresAt:{type:Date,required:true},used:{type:Boolean,default:false}},{timestamps:true});
schema.index({expiresAt:1},{expireAfterSeconds:0});
export default mongoose.model("Challenge",schema);
