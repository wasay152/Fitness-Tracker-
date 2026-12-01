import {useEffect,useState} from 'react';
import {useNavigate} from 'react-router-dom';
import api from '../api';
import {useAuth} from '../auth';

export default function Topbar({title,onMenu}){
  const {logout}=useAuth();const nav=useNavigate();
  const [notes,setNotes]=useState([]);const [show,setShow]=useState(false);
  const load=()=>api.get('/notifications').then(r=>setNotes(r.data)).catch(()=>{});
  useEffect(()=>{load();const t=setInterval(load,30000);return()=>clearInterval(t)},[]);
  const unread=notes.filter(n=>!n.read).length;
  const toggle=()=>{setShow(!show);if(!show&&unread)api.put('/notifications/read').then(load)};
  return <header className="topbar">
    <button className="burger" onClick={onMenu}>☰</button>
    <div className="crumb2">Member Area <span>›</span> <b>{title}</b></div>
    <div className="top-actions">
      <div className="bellwrap"><button className="bell" onClick={toggle}>🔔{unread>0&&<b className="badge">{unread}</b>}</button>
        {show&&<div className="dropdown">{notes.length?notes.map(n=><p key={n._id}>{n.text}</p>):<p>No notifications yet</p>}</div>}</div>
      <button className="btn ghost sm" onClick={()=>{logout();nav('/login')}}>Logout</button>
    </div>
  </header>;
}
