import 'dotenv/config';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import {plans,trainers,progress} from './data.js';
import {User,Workout,Meal,Progress,Reminder,Water,Notification,Program,Trainer,Plan} from '../models/index.js';

const img=id=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=70`;
const programs=[
  ['Fat Burn HIIT','Fat Loss','Beginner',6,4,'High-intensity intervals that torch calories and boost your metabolism in just 30 minutes a day.','photo-1571019613454-1cb2f99b2d8b'],
  ['Strength Foundations','Strength','Beginner',8,3,'Learn the big lifts — squat, bench, deadlift — with safe form and steady progressive overload.','photo-1534438327276-14e5300c3a48'],
  ['Hypertrophy Push-Pull-Legs','Muscle Gain','Advanced',12,6,'A 6-day split built for muscle size, with volume and rest tuned for growth.','photo-1540497077202-7c8a3999166f'],
  ['Yoga & Mobility Flow','Flexibility','All levels',4,5,'Daily flows to improve flexibility, posture and recovery between hard training days.','photo-1544367567-0f2fcb009e0b'],
  ['5K Runner Plan','Cardio','Intermediate',8,4,'Go from jogging to confidently running 5 km with interval, tempo and long-run sessions.','photo-1552674605-db6ffd4facb5'],
  ['Home Bodyweight Challenge','Fat Loss','Beginner',4,5,'No equipment needed. Push-ups, squats, lunges and planks you can do anywhere.','photo-1517836357463-d25dfeac3438'],
  ['Core & Abs Sculpt','Strength','Intermediate',6,4,'Targeted core training for a stronger midsection, better balance and injury prevention.','photo-1581009146145-b5ef050c2e1e'],
  ['Powerlifting Basics','Strength','Intermediate',10,4,'Peak your squat, bench and deadlift with structured percentages and deload weeks.','photo-1534438327276-14e5300c3a48']
].map(([name,category,level,weeks,perWeek,description,id])=>({name,category,level,weeks,perWeek,description,image:img(id)}));

const ago=n=>{const d=new Date();d.setDate(d.getDate()-n);d.setHours(12,0,0,0);return d};
const today=ago(0).toLocaleDateString('en-CA');

export async function seed({reset=false}={}){
  if(reset){
    await Promise.all([Program.deleteMany(),Trainer.deleteMany(),Plan.deleteMany()]);
    const old=await User.findOne({email:'demo@fittrack.com'});
    if(old){await Promise.all([Workout,Meal,Progress,Reminder,Water,Notification].map(M=>M.deleteMany({user:old._id})));await old.deleteOne()}
    console.log('↺ Old programs, trainers, plans and demo data removed');
  }
  const stale=!(await Program.countDocuments())||!(await Plan.countDocuments({tagline:{$exists:true}}))||!(await Trainer.countDocuments({certification:{$exists:true}}));
  if(stale){
    await Promise.all([Program.deleteMany(),Trainer.deleteMany(),Plan.deleteMany()]);
    await Program.insertMany(programs);await Trainer.insertMany(trainers);await Plan.insertMany(plans);
    console.log('✔ Seeded programs, trainers, plans');
  }
  if(await User.findOne({email:'demo@fittrack.com'}))return;
  const u=await User.create({name:'Ahmed Khan',email:'demo@fittrack.com',password:'demo123',weight:77.5,height:175,goal:'Lose weight'});
  const user=u._id;
  await Workout.insertMany([
    [0,'Bench Press','Strength','chest,push',4,10,60,45,320],[1,'Treadmill Run','Cardio','running,endurance',,,,30,320],
    [2,'Back Squats','Strength','legs,compound',5,5,80,50,380],[3,'HIIT Circuit','Cardio','hiit,fat loss',,,,25,350],
    [4,'Deadlift','Strength','back,compound',4,6,100,45,400],[5,'Yoga Flow','Flexibility','mobility,recovery',,,,40,150],
    [6,'Pull-ups & Rows','Strength','back,pull',4,8,,40,260],[8,'Cycling','Cardio','endurance',,,,45,420],[9,'Shoulder Press','Strength','shoulders,push',4,10,30,35,240]
  ].map(([d,name,category,tags,sets,reps,weight,duration,calories])=>({user,name,category,tags,sets,reps,weight,duration,calories,date:ago(d)})));
  await Meal.insertMany([
    [0,'Oats with banana & almonds','Breakfast','1 bowl',350,12,58,8],[0,'Grilled chicken breast with rice','Lunch','1 plate',620,45,70,14],
    [0,'Greek yogurt with berries','Snack','1 cup',160,15,18,3],[0,'Protein shake','Snack','1 scoop',180,24,6,3],
    [1,'Egg white omelette','Breakfast','3 eggs',210,22,4,10],[1,'Salmon with vegetables','Dinner','1 fillet',540,40,20,30]
  ].map(([d,name,mealType,quantity,calories,protein,carbs,fat])=>({user,name,mealType,quantity,calories,protein,carbs,fat,date:ago(d)})));
  await Progress.insertMany(progress.map(([d,weight,chest,waist,hips,runTime,lift])=>({user,weight,chest,waist,hips,runTime,lift,date:ago(d)})));
  await Reminder.insertMany([['Morning workout','Workout','06:30'],['Drink water','Water','11:00'],['Post-workout meal','Meal','13:30'],['Evening walk','Goal','19:00']].map(([title,type,time])=>({user,title,type,time})));
  await Water.create({user,date:today,glasses:5});
  await Notification.insertMany([{user,text:'Welcome to FitTrack! 🎉'},{user,text:'You hit your weekly workout goal 🔥'}]);
  console.log('✔ Demo account ready: demo@fittrack.com / demo123');
}
// run directly:  npm run seed   |   npm run reseed
if(process.argv[1]?.endsWith('seed.js')){
  await connectDB();
  await seed({reset:process.argv.includes('--reset')});
  await mongoose.disconnect();
  process.exit(0);
}
