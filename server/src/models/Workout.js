import mongoose from 'mongoose';
const u={type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true};

const schema=new mongoose.Schema({
  user:u,
  name:{type:String,required:[true,'Workout name is required'],trim:true},
  category:{type:String,enum:['Cardio','Strength','Flexibility','Sports'],default:'Cardio'},
  tags:String,
  sets:{type:Number,min:0},reps:{type:Number,min:0},weight:{type:Number,min:0},
  duration:{type:Number,min:0},calories:{type:Number,min:0,default:0},
  notes:String,
  date:{type:Date,default:Date.now}
},{timestamps:true});

export default mongoose.model('Workout',schema);
