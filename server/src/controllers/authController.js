import {User} from '../models/index.js';
import asyncHandler from '../utils/asyncHandler.js';
import httpError from '../utils/httpError.js';
import {signToken} from '../utils/token.js';

// POST /api/auth/register
export const register=asyncHandler(async(req,res)=>{
  const {name,email,password,avatar}=req.body;
  if(!name||!email||!password)throw httpError(400,'Name, email and password are required');
  if(password.length<6)throw httpError(400,'Password must be at least 6 characters');
  if(await User.findOne({email:email.toLowerCase()}))throw httpError(409,'Email already registered');
  const user=await User.create({name,email,password,avatar});
  res.status(201).json({token:signToken(user._id),user});
});

// POST /api/auth/login
export const login=asyncHandler(async(req,res)=>{
  const {email='',password=''}=req.body;
  const user=await User.findOne({email:email.toLowerCase()});
  if(!user||!(await user.matchPassword(password)))throw httpError(401,'Invalid email or password');
  res.json({token:signToken(user._id),user});
});
