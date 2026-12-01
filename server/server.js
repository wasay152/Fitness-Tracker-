import 'dotenv/config';
import app from './src/app.js';
import connectDB from './src/config/db.js';
import {seed} from './src/seed/seed.js';

const PORT=process.env.PORT||5000;

try{
  await connectDB();
  await seed();                       // adds programs/trainers/plans + demo account if missing
  app.listen(PORT,()=>console.log(`✔ API running → http://localhost:${PORT}/api`));
}catch(e){
  console.error('✖ Could not start server:',e.message);
  console.error('  → Is MongoDB running? Open MongoDB Compass and connect to the MONGO_URI in server/.env');
  process.exit(1);
}
