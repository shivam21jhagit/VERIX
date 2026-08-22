import mongoose from 'mongoose';
const schema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},type:{type:String,required:true},title:{type:String,required:true},message:{type:String,required:true},data:{type:Object,default:{}},readAt:{type:Date,default:null}},{timestamps:true});
schema.index({user:1,createdAt:-1});
export default mongoose.model('Notification',schema);
