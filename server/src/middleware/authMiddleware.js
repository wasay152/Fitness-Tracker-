import User from '../models/User.js';
import asyncHandler from '../utils/asyncHandler.js';
import httpError from '../utils/httpError.js';
import {verifyToken} from '../utils/token.js';

// protect: requires  Authorization: Bearer <token>  and sets req.uid
export const protect=asyncHandler(async(req,res,next)=>{
  const h=req.headers.authorization||'';
  if(!h.startsWith('Bearer '))throw httpError(401,'Not authorized, token missing');
  let id;
  try{id=verifyToken(h.slice(7)).id}catch{throw httpError(401,'Not authorized, token invalid or expired')}
  const user=await User.findById(id).select('_id');
  if(!user)throw httpError(401,'User no longer exists');
  req.uid=user._id;
  next();
});
