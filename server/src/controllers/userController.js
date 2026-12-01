import {User,Workout,Meal,Progress,Reminder,Feedback,Water,Notification} from '../models/index.js';
import asyncHandler from '../utils/asyncHandler.js';
import httpError from '../utils/httpError.js';

// GET /api/me
export const getMe=asyncHandler(async(req,res)=>res.json(await User.findById(req.uid)));

// PUT /api/me  (profile + settings)
export const updateMe=asyncHandler(async(req,res)=>{
  const user=await User.findById(req.uid);
  ['name','avatar','weight','height','goal','units','theme','notifications'].forEach(k=>{if(k in req.body)user[k]=req.body[k]});
  if(req.body.password){
    if(req.body.password.length<6)throw httpError(400,'Password must be at least 6 characters');
    user.password=req.body.password;
  }
  await user.save();
  res.json(user);
});

// DELETE /api/me  (delete account and all its data)
export const deleteMe=asyncHandler(async(req,res)=>{
  await Promise.all([Workout,Meal,Progress,Reminder,Feedback,Water,Notification].map(M=>M.deleteMany({user:req.uid})));
  await User.findByIdAndDelete(req.uid);
  res.json({ok:true});
});
