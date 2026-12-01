import {useEffect,useState} from 'react';
import {Navigate,Outlet,useLocation} from 'react-router-dom';
import api from '../api';
import {useAuth} from '../auth';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

const titles={'/dashboard':'Dashboard','/workouts':'Workouts','/nutrition':'Nutrition','/water':'Water Tracker','/progress':'Progress Tracker','/reminders':'Reminders','/support':'Support','/profile':'Profile & Settings'};

// Layout for logged-in pages: Sidebar + Topbar + page. Redirects to /login if not signed in.
export default function MemberLayout(){
  const {user,ready}=useAuth();
  if(!ready)return <p style={{padding:40}}>Loading…</p>;
  if(!user)return <Navigate to="/login" replace/>;
  return <Frame/>;
}
function Frame(){
  const {user}=useAuth();const {pathname}=useLocation();const [open,setOpen]=useState(false);
  useEffect(()=>{setOpen(false);window.scrollTo(0,0)},[pathname]);
  useEffect(()=>{ // browser alerts for reminders
    if(!user.notifications||!('Notification' in window))return;
    if(Notification.permission==='default')Notification.requestPermission();
    const t=setInterval(async()=>{
      const hm=new Date().toTimeString().slice(0,5);const {data}=await api.get('/reminders');
      data.filter(r=>r.active&&r.time===hm).forEach(r=>Notification.permission==='granted'&&new Notification('FitTrack: '+r.title));
    },60000);
    return()=>clearInterval(t);
  },[user.notifications]);
  return <div className="app"><Sidebar open={open}/><div className="main"><Topbar title={titles[pathname]||''} onMenu={()=>setOpen(!open)}/><div className="content"><Outlet/></div></div></div>;
}
