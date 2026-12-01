import {useState} from 'react';
import {Link,Navigate,useNavigate} from 'react-router-dom';
import api,{toAvatar} from '../api';
import {useAuth} from '../auth';

export default function AuthForm({register}){
  const {user,login,ready}=useAuth();const nav=useNavigate();
  const [f,setF]=useState({name:'',email:'',password:'',avatar:''});const [err,setErr]=useState('');
  if(ready&&user)return <Navigate to="/dashboard" replace/>;
  const set=k=>e=>setF({...f,[k]:e.target.value});
  const submit=async e=>{e.preventDefault();setErr('');
    try{const {data}=await api.post('/auth/'+(register?'register':'login'),f);login(data);nav('/dashboard')}
    catch(x){setErr(x.response?.data?.message||'Cannot reach server — is the backend running?')}};
  return <div className="authsplit">
    <div className="authart"><Link to="/" className="logo">FIT<span>TRACK</span></Link>
      <h2>{register?'Start your transformation today.':'Welcome back, champ.'}</h2><p>Track workouts, log meals, watch your progress — everything for your fitness journey in one place.</p>
      <ul><li>🏋️ Workout & program tracking</li><li>🥗 Calories & macros</li><li>📈 Progress charts</li></ul></div>
    <form className="authform" onSubmit={submit}>
      <h1>{register?'Create your account':'Member Login'}</h1>
      {err&&<p className="error">{err}</p>}
      {register&&<div className="field"><label>Full name</label><input required value={f.name} onChange={set('name')}/></div>}
      <div className="field"><label>Email</label><input type="email" required value={f.email} onChange={set('email')}/></div>
      <div className="field"><label>Password</label><input type="password" required minLength={6} value={f.password} onChange={set('password')}/></div>
      {register&&<div className="field"><label>Profile picture (optional)</label><input type="file" accept="image/*" onChange={async e=>e.target.files[0]&&setF({...f,avatar:await toAvatar(e.target.files[0])})}/></div>}
      <button className="btn" style={{width:'100%'}}>{register?'Create account':'Login'}</button>
      {!register&&<button type="button" className="btn ghost" style={{width:'100%'}} onClick={()=>setF({...f,email:'demo@fittrack.com',password:'demo123'})}>Fill demo account</button>}
      <p className="muted" style={{textAlign:'center'}}>{register?<>Already a member? <Link to="/login">Login</Link></>:<>New here? <Link to="/register">Join now</Link></>} · <Link to="/">Home</Link></p>
    </form></div>;
}
