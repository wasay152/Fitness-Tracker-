import {useState} from 'react';
import api,{toAvatar} from '../../api';
import {useAuth} from '../../auth';

export default function Profile(){
  const {user,setUser}=useAuth();
  const [f,setF]=useState({...user,password:''});const [msg,setMsg]=useState('');
  const set=k=>e=>setF({...f,[k]:e.target.type==='checkbox'?e.target.checked:e.target.value});
  const save=async e=>{e.preventDefault();setMsg('');
    const body={...f};if(!body.password)delete body.password;
    try{const {data}=await api.put('/me',body);setUser(data);setF({...data,password:''});setMsg('✔ Saved')}
    catch(x){setMsg(x.response?.data?.message||'Error')}};
  const metric=f.units==='metric';
  return <form onSubmit={save}>
    <div className="heading"><div><h1>Profile & Settings</h1><p>Manage your personal information and preferences.</p></div><button className="btn">Save Changes</button></div>
    {msg&&<p className="muted">{msg}</p>}
    <div className="card">
      <div className="profiletop"><div className="bigavatar">{f.avatar?<img src={f.avatar} alt=""/>:f.name?.[0]}</div>
        <div><b style={{font:'600 17px Outfit'}}>{f.name}</b><p className="muted">{f.email}</p>
          <input type="file" accept="image/*" onChange={async e=>e.target.files[0]&&setF({...f,avatar:await toAvatar(e.target.files[0])})}/></div></div>
      <div className="formgrid">
        <div className="field"><label>Full name</label><input required value={f.name} onChange={set('name')}/></div>
        <div className="field"><label>Email</label><input value={f.email} disabled/></div>
        <div className="field"><label>Weight ({metric?'kg':'lb'})</label><input type="number" step="any" value={f.weight??''} onChange={set('weight')}/></div>
        <div className="field"><label>Height ({metric?'cm':'in'})</label><input type="number" step="any" value={f.height??''} onChange={set('height')}/></div>
        <div className="field"><label>Fitness goal</label><select value={f.goal} onChange={set('goal')}><option>Stay fit & healthy</option><option>Lose weight</option><option>Build muscle</option></select></div>
        <div className="field"><label>Measurement units</label><select value={f.units} onChange={set('units')}><option value="metric">Metric (kg, cm)</option><option value="imperial">Imperial (lb, in)</option></select></div>
        <div className="field"><label>Theme</label><select value={f.theme} onChange={set('theme')}><option value="light">Light</option><option value="dark">Dark</option></select></div>
        <div className="field"><label>Notifications</label><label><input type="checkbox" checked={!!f.notifications} onChange={set('notifications')}/> Enable alerts & reminders</label></div>
        <div className="field"><label>New password (optional)</label><input type="password" minLength={6} value={f.password} onChange={set('password')}/></div>
      </div>
    </div></form>;
}
