import {Water} from '../models/index.js';
import asyncHandler from '../utils/asyncHandler.js';
import {dayKey} from '../utils/helpers.js';

// GET /api/water?date=YYYY-MM-DD   (default: today)
export const getWater=asyncHandler(async(req,res)=>{
  const date=req.query.date||dayKey(new Date());
  const w=await Water.findOne({user:req.uid,date});
  res.json({date,glasses:w?.glasses||0});
});

// PUT /api/water   body: { glasses, date? }
export const setWater=asyncHandler(async(req,res)=>{
  const date=req.body.date||dayKey(new Date());
  const glasses=Math.max(0,Math.min(20,Number(req.body.glasses)||0));
  res.json(await Water.findOneAndUpdate({user:req.uid,date},{glasses},{upsert:true,new:true,setDefaultsOnInsert:true}));
});
