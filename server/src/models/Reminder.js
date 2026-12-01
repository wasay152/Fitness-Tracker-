import mongoose from 'mongoose';
const u={type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true};

const schema=new mongoose.Schema({
  user:u,
  title:{type:String,required:[true,'Title is required'],trim:true},
  type:{type:String,enum:['Workout','Meal','Goal','Water'],default:'Workout'},
  time:{type:String,required:[true,'Time is required'],match:[/^\d{2}:\d{2}$/,'Time must be HH:MM']},
  active:{type:Boolean,default:true}
},{timestamps:true});

export default mongoose.model('Reminder',schema);
