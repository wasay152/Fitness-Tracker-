import {Contact} from '../models/index.js';
import asyncHandler from '../utils/asyncHandler.js';
import httpError from '../utils/httpError.js';

// POST /api/contact
export const sendMessage=asyncHandler(async(req,res)=>{
  const {name,email,subject,message}=req.body;
  if(!name||!email||!message)throw httpError(400,'Name, email and message are required');
  await Contact.create({name,email,subject,message});
  res.status(201).json({ok:true});
});
