import mongoose from 'mongoose';
const u={type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true};

const schema=new mongoose.Schema({
  user:u,
  weight:{type:Number,min:0},chest:{type:Number,min:0},waist:{type:Number,min:0},hips:{type:Number,min:0},
  runTime:{type:Number,min:0},lift:{type:Number,min:0},
  date:{type:Date,default:Date.now}
},{timestamps:true});

export default mongoose.model('Progress',schema);
