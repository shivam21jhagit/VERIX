import mongoose from 'mongoose';
const schema=new mongoose.Schema({organization:{type:mongoose.Schema.Types.ObjectId,ref:'Organization',required:true},plan:{type:String,enum:['FREE','STARTER','GROWTH','ENTERPRISE'],default:'FREE'},status:{type:String,enum:['TRIAL','ACTIVE','PAST_DUE','CANCELLED'],default:'TRIAL'},monthlyPriceInr:{type:Number,default:0},renewalAt:{type:Date,default:null},providerCustomerId:{type:String,default:null},providerSubscriptionId:{type:String,default:null}},{timestamps:true});
export default mongoose.model('Subscription',schema);
