import mongoose from 'mongoose';
const schema=new mongoose.Schema({actor:{type:mongoose.Schema.Types.ObjectId,ref:'User',default:null},organization:{type:mongoose.Schema.Types.ObjectId,ref:'Organization',default:null},action:{type:String,required:true,index:true},resourceType:{type:String,required:true},resourceId:{type:String,default:null},metadata:{type:Object,default:{}},ip:{type:String,default:null},userAgent:{type:String,default:null}},{timestamps:true});
schema.index({organization:1,createdAt:-1});
export default mongoose.model('AuditLog',schema);
