import mongoose from 'mongoose';
const schema=new mongoose.Schema({email:{type:String,unique:true,lowercase:true,trim:true,index:true},name:{type:String,default:''},useCase:{type:String,default:'STUDENT'},source:{type:String,default:'landing'},consent:{type:Boolean,default:false}},{timestamps:true});
export default mongoose.model('Waitlist',schema);
