import mongoose from 'mongoose';

const schema=new mongoose.Schema({
  name:{type:String,required:[true,'Name is required'],trim:true},
  email:{type:String,required:[true,'Email is required'],trim:true,match:[/^\S+@\S+\.\S+$/,'Enter a valid email']},
  subject:String,
  message:{type:String,required:[true,'Message is required']}
},{timestamps:true});

export default mongoose.model('Contact',schema);
