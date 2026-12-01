import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import fs from 'fs';
import {fileURLToPath} from 'url';
import routes from './routes/index.js';
import {notFound,errorHandler} from './middleware/errorMiddleware.js';

const app=express();

// ---- global middleware ----
app.use(helmet({contentSecurityPolicy:false,crossOriginResourcePolicy:false}));
app.use(cors({origin:(process.env.CLIENT_URL||'http://localhost:5173').split(',')}));
app.use(express.json({limit:'2mb'}));
if(process.env.NODE_ENV!=='production'){
  app.use((req,res,next)=>{const t=Date.now();res.on('finish',()=>console.log(`${req.method} ${req.originalUrl} → ${res.statusCode} (${Date.now()-t}ms)`));next()});
}

// ---- API ----
app.get('/api',(_,res)=>res.json({name:'FitTrack API',status:'running',docs:'see server/API.md'}));
app.use('/api',routes);
app.use('/api',notFound);

// ---- production: serve the built React app (npm run build) ----
const dist=path.join(path.dirname(fileURLToPath(import.meta.url)),'../../client/dist');
if(fs.existsSync(dist)){
  app.use(express.static(dist));
  app.get('*',(_,res)=>res.sendFile(path.join(dist,'index.html')));
}

app.use(errorHandler);
export default app;
