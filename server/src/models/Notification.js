import mongoose from 'mongoose';
const u={type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true};

const schema=new mongoose.Schema({
  user:u,
  text:{type:String,required:true},
  read:{type:Boolean,default:false}
},{timestamps:true});

export default mongoose.model('Notification',schema);
