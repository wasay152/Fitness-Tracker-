import {Program,Trainer,Plan} from '../models/index.js';
import asyncHandler from '../utils/asyncHandler.js';

// Public website data (no login needed)
export const getPrograms=asyncHandler(async(req,res)=>res.json(await Program.find(req.query.category?{category:req.query.category}:{}).sort({createdAt:1})));
export const getTrainers=asyncHandler(async(req,res)=>res.json(await Trainer.find().sort({createdAt:1})));
export const getPlans=asyncHandler(async(req,res)=>res.json(await Plan.find().sort({price:1})));
