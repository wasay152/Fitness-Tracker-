import mongoose from 'mongoose';

// Connects to MongoDB (same URI works in MongoDB Compass)
export default async function connectDB(){
  const uri=process.env.MONGO_URI||'mongodb://127.0.0.1:27017/fittrack';
  mongoose.set('strictQuery',true);
  await mongoose.connect(uri,{serverSelectionTimeoutMS:8000});
  console.log(`✔ MongoDB connected → ${mongoose.connection.host}/${mongoose.connection.name}`);
}
