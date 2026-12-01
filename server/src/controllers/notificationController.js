import {Notification} from '../models/index.js';
import asyncHandler from '../utils/asyncHandler.js';

// GET /api/notifications  (latest 15)
export const list=asyncHandler(async(req,res)=>res.json(await Notification.find({user:req.uid}).sort({createdAt:-1}).limit(15)));

// PUT /api/notifications/read
export const markRead=asyncHandler(async(req,res)=>{
  await Notification.updateMany({user:req.uid,read:false},{read:true});
  res.json({ok:true});
});
