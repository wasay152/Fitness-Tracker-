// 404 for unknown API routes
export const notFound=(req,res)=>res.status(404).json({message:`Route not found: ${req.method} ${req.originalUrl}`});

// Central error handler — every error becomes { message } JSON
export const errorHandler=(err,req,res,next)=>{ // eslint-disable-line no-unused-vars
  let status=err.status||500,message=err.message||'Server error';
  if(err.name==='ValidationError'){status=400;message=Object.values(err.errors).map(e=>e.message).join(', ')}
  else if(err.name==='CastError'){status=400;message=`Invalid value for ${err.path}`}
  else if(err.code===11000){status=409;message='Already exists: '+Object.keys(err.keyValue||{}).join(', ')}
  else if(err.type==='entity.parse.failed'){status=400;message='Invalid JSON body'}
  if(status>=500)console.error(err);
  res.status(status).json({message});
};
