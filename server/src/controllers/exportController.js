import {Workout,Meal,Progress} from '../models/index.js';
import asyncHandler from '../utils/asyncHandler.js';
import httpError from '../utils/httpError.js';

const models={workouts:Workout,meals:Meal,progress:Progress};
const skip=['_id','__v','user','createdAt','updatedAt'];
const esc=v=>`"${String(v??'').replace(/"/g,'""')}"`;

// GET /api/export/:type   (workouts | meals | progress) → CSV download
export const exportCsv=asyncHandler(async(req,res)=>{
  const Model=models[req.params.type];
  if(!Model)throw httpError(400,'Unknown export type (use workouts, meals or progress)');
  const cols=Object.keys(Model.schema.paths).filter(k=>!skip.includes(k));
  const rows=await Model.find({user:req.uid}).sort({date:-1}).lean();
  res.type('text/csv').send([cols.join(','),...rows.map(r=>cols.map(c=>esc(r[c])).join(','))].join('\n'));
});
