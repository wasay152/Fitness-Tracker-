import mongoose from 'mongoose';
const u={type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,index:true};

const schema=new mongoose.Schema({
  user:u,
  name:{type:String,required:[true,'Food name is required'],trim:true},
  mealType:{type:String,enum:['Breakfast','Lunch','Dinner','Snack'],default:'Breakfast'},
  quantity:String,
  calories:{type:Number,required:[true,'Calories are required'],min:0},
  protein:{type:Number,min:0},carbs:{type:Number,min:0},fat:{type:Number,min:0},
  date:{type:Date,default:Date.now}
},{timestamps:true});

export default mongoose.model('Meal',schema);
