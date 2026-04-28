import mongoose from 'mongoose';
const schema = new mongoose.Schema({name:{type:String,required:true},email:{type:String,required:true,unique:true},password:{type:String,required:true},cartData:{type:Object,default:{}}},{minimize:false,timestamps:true});
export default mongoose.models.user || mongoose.model('user', schema);
