import mongoose from 'mongoose';
const u={type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true};

const schema=new mongoose.Schema({
  user:u,
  subject:{type:String,required:[true,'Subject is required'],trim:true},
  message:{type:String,required:[true,'Message is required']},
  status:{type:String,enum:['Open','In Progress','Resolved'],default:'Open'}
},{timestamps:true});

export default mongoose.model('Feedback',schema);
