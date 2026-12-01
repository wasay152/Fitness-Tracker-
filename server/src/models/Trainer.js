import mongoose from 'mongoose';

const schema=new mongoose.Schema({
  name:{type:String,required:true},speciality:String,experience:Number,certification:String,
  rating:{type:Number,min:0,max:5},bio:String
},{timestamps:true});

export default mongoose.model('Trainer',schema);
