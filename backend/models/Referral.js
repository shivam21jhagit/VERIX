import mongoose from 'mongoose';
const schema=new mongoose.Schema({referrer:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},code:{type:String,unique:true,index:true},uses:{type:Number,default:0},rewardStatus:{type:String,enum:['NONE','PENDING','EARNED','PAID'],default:'NONE'}},{timestamps:true});
export default mongoose.model('Referral',schema);
