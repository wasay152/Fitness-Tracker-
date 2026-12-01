// Simple in-memory rate limiter:  limit(30, 10*60*1000) = 30 requests per 10 min per IP+route
const hits=new Map();
export default (max,ms)=>(req,res,next)=>{
  const k=req.ip+req.originalUrl,now=Date.now(),a=(hits.get(k)||[]).filter(t=>now-t<ms);
  if(a.length>=max)return res.status(429).json({message:'Too many attempts. Please try again in a few minutes.'});
  a.push(now);hits.set(k,a);next();
};
