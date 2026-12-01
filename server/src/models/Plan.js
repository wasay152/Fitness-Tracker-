import mongoose from 'mongoose';

const schema=new mongoose.Schema({
  name:{type:String,required:true},tagline:String,
  price:{type:Number,required:true,min:0},
  popular:{type:Boolean,default:false},
  features:[String]
},{timestamps:true});

export default mongoose.model('Plan',schema);
