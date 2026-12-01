import mongoose from 'mongoose';

const schema=new mongoose.Schema({
  name:{type:String,required:true},
  category:{type:String,enum:['Fat Loss','Muscle Gain','Strength','Cardio','Flexibility'],required:true},
  level:String,weeks:Number,perWeek:Number,description:String,image:String
},{timestamps:true});

export default mongoose.model('Program',schema);
