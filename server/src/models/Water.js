import mongoose from 'mongoose';

const schema=new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true},
  date:{type:String,required:true},               // YYYY-MM-DD
  glasses:{type:Number,default:0,min:0,max:20}
},{timestamps:true});
schema.index({user:1,date:1},{unique:true});      // one record per user per day

export default mongoose.model('Water',schema);
