import mongoose from 'mongoose';
const schema=new mongoose.Schema({
  credential:{type:mongoose.Schema.Types.ObjectId,ref:'Credential',unique:true,index:true},
  status:{type:String,enum:['VALID','REVOKED','SUSPENDED'],default:'VALID'},
  index:{type:Number,required:true},
  listVersion:{type:Number,default:1},
  updatedAt:{type:Date,default:Date.now}
},{timestamps:true});
export default mongoose.model('StatusEntry',schema);
