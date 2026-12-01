import asyncHandler from './asyncHandler.js';
import httpError from './httpError.js';

const clean=({_id,createdAt,updatedAt,__v,user,...rest})=>rest;

// Generic user-scoped CRUD controller: list (search/filter/date range), getOne, create, update, remove
export const createCrud=(Model,{search=[],onCreate}={})=>({
  list:asyncHandler(async(req,res)=>{
    const {q,from,to,...rest}=req.query;const filter={user:req.uid};
    if(q&&search.length){const rx=new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i');filter.$or=search.map(k=>({[k]:rx}))}
    Object.keys(rest).forEach(k=>{if(k!=='user'&&Model.schema.path(k))filter[k]=rest[k]});
    if(from||to)filter.date={...(from&&{$gte:new Date(from+'T00:00:00')}),...(to&&{$lte:new Date(to+'T23:59:59.999')})};
    res.json(await Model.find(filter).sort({date:-1,createdAt:-1}));
  }),
  getOne:asyncHandler(async(req,res)=>{
    const doc=await Model.findOne({_id:req.params.id,user:req.uid});
    if(!doc)throw httpError(404,'Not found');res.json(doc);
  }),
  create:asyncHandler(async(req,res)=>{
    const doc=await Model.create({...clean(req.body),user:req.uid});
    if(onCreate)await onCreate(doc);
    res.status(201).json(doc);
  }),
  update:asyncHandler(async(req,res)=>{
    const doc=await Model.findOneAndUpdate({_id:req.params.id,user:req.uid},clean(req.body),{new:true,runValidators:true});
    if(!doc)throw httpError(404,'Not found');res.json(doc);
  }),
  remove:asyncHandler(async(req,res)=>{
    const doc=await Model.findOneAndDelete({_id:req.params.id,user:req.uid});
    if(!doc)throw httpError(404,'Not found');res.json({ok:true});
  })
});
