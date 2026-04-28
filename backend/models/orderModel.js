import mongoose from 'mongoose';
const schema = new mongoose.Schema({userId:{type:String,required:true},items:{type:Array,required:true},amount:{type:Number,required:true},address:{type:Object,required:true},status:{type:String,default:'Food is Getting Ready!'},date:{type:Date,default:Date.now},payment:{type:Boolean,default:false}},{timestamps:true});
export default mongoose.models.order || mongoose.model('order', schema);
