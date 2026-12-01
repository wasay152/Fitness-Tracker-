import {Workout,Meal,Progress,Water,User} from '../models/index.js';
import asyncHandler from '../utils/asyncHandler.js';
import {dayKey,sumBy} from '../utils/helpers.js';

// GET /api/dashboard — everything the dashboard page needs in one call
export const getDashboard=asyncHandler(async(req,res)=>{
  const uid=req.uid;
  const start=new Date();start.setHours(0,0,0,0);
  const week=new Date(start);week.setDate(week.getDate()-6);
  const [recentWorkouts,todayMeals,weekWorkouts,lastProgress,water,user]=await Promise.all([
    Workout.find({user:uid}).sort({date:-1}).limit(5),
    Meal.find({user:uid,date:{$gte:start}}).sort({date:-1}),
    Workout.find({user:uid,date:{$gte:week}}),
    Progress.findOne({user:uid,weight:{$ne:null}}).sort({date:-1}),
    Water.findOne({user:uid,date:dayKey(new Date())}),
    User.findById(uid)
  ]);
  const chart=[...Array(7)].map((_,i)=>{
    const d=new Date(week);d.setDate(week.getDate()+i);
    const w=weekWorkouts.filter(x=>dayKey(x.date)===dayKey(d));
    return {day:d.toLocaleDateString('en',{weekday:'short'}),calories:sumBy(w,'calories'),minutes:sumBy(w,'duration')};
  });
  const weight=lastProgress?.weight||user.weight;
  res.json({
    recentWorkouts,todayMeals,chart,weight,
    water:water?.glasses||0,
    weekWorkouts:weekWorkouts.length,
    caloriesBurned:sumBy(weekWorkouts.filter(x=>dayKey(x.date)===dayKey(new Date())),'calories'),
    caloriesEaten:sumBy(todayMeals,'calories'),
    bmi:weight&&user.height?+(weight/((user.height/100)**2)).toFixed(1):null
  });
});
