import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema=new mongoose.Schema({
  name:{type:String,required:[true,'Name is required'],trim:true},
  email:{type:String,required:[true,'Email is required'],unique:true,lowercase:true,trim:true,match:[/^\S+@\S+\.\S+$/,'Enter a valid email']},
  password:{type:String,required:[true,'Password is required'],minlength:[6,'Password must be at least 6 characters']},
  avatar:String,
  weight:{type:Number,min:0},
  height:{type:Number,min:0},
  goal:{type:String,default:'Stay fit & healthy'},
  units:{type:String,enum:['metric','imperial'],default:'metric'},
  theme:{type:String,enum:['dark','light'],default:'dark'},
  notifications:{type:Boolean,default:true}
},{timestamps:true});

// hash password automatically whenever it changes
userSchema.pre('save',async function(){
  if(this.isModified('password'))this.password=await bcrypt.hash(this.password,10);
});
userSchema.methods.matchPassword=function(plain){return bcrypt.compare(plain,this.password)};
// never send the password hash to the client
userSchema.methods.toJSON=function(){const o=this.toObject();delete o.password;delete o.__v;return o};

export default mongoose.model('User',userSchema);
