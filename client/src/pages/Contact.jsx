import {useState} from 'react';
import api from '../api';
import PageHero from '../components/PageHero';

export default function Contact(){
  const [f,setF]=useState({name:'',email:'',subject:'',message:''});const [msg,setMsg]=useState('');const [err,setErr]=useState('');
  const set=k=>e=>setF({...f,[k]:e.target.value});
  const send=async e=>{e.preventDefault();setErr('');try{await api.post('/contact',f);setMsg('Thanks! Your message has been sent. We will reply soon.');setF({name:'',email:'',subject:'',message:''})}catch(x){setErr(x.response?.data?.message||'Could not send message')}};
  return <><PageHero title="Contact Us" sub="Questions about memberships, programs or training? We’d love to hear from you." img="photo-1540497077202-7c8a3999166f"/>
    <section className="sec"><div className="wrap two">
      <div><span className="eyebrow">Get in touch</span><h2>Visit or message us</h2>
        {[['📍','Address','FitTrack Studio, Main Boulevard'],['📞','Phone','+92 300 0000000'],['✉️','Email','support@fittrack.app'],['🕒','Hours','Mon–Sat 6AM–10PM · Sun 8AM–6PM']].map(([i,t,d])=><div className="info" key={t}><span>{i}</span><div><b>{t}</b><p className="muted">{d}</p></div></div>)}</div>
      <form className="card" onSubmit={send}><h3 style={{marginTop:0}}>Send us a message</h3>{msg&&<p className="ok">{msg}</p>}{err&&<p className="error">{err}</p>}
        <div className="field"><label>Name</label><input required value={f.name} onChange={set('name')}/></div>
        <div className="field"><label>Email</label><input type="email" required value={f.email} onChange={set('email')}/></div>
        <div className="field"><label>Subject</label><input value={f.subject} onChange={set('subject')}/></div>
        <div className="field"><label>Message</label><textarea rows={4} required value={f.message} onChange={set('message')}/></div>
        <button className="btn">Send message</button></form></div></section></>;
}
