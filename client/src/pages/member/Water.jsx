import {useEffect,useState} from 'react';
import api from '../../api';

export default function Water(){
  const [g,setG]=useState(0);
  useEffect(()=>{api.get('/water').then(r=>setG(r.data.glasses))},[]);
  const set=n=>{n=Math.max(0,Math.min(8,n));setG(n);api.put('/water',{glasses:n})};
  return <>
    <div className="heading"><div><h1>Water Tracker</h1><p>Stay hydrated throughout the day. Goal: 8 glasses.</p></div><button className="btn" onClick={()=>set(g+1)}>＋ Add a glass</button></div>
    <div className="card" style={{textAlign:'center'}}>
      <div className="big">{g} / 8</div><div className="muted">glasses completed today</div>
      <div className="water-glasses" style={{justifyContent:'center'}}>{[...Array(8)].map((_,i)=><button key={i} className={'glass'+(i<g?' filled':'')} onClick={()=>set(i+1===g?i:i+1)} title={'Glass '+(i+1)}/>)}</div>
      <div className="progress"><i style={{width:g*12.5+'%',background:'#45b9f2'}}/></div>
      <p className="muted">{g>=8?'🎉 Goal reached!':`${8-g} more glass${8-g>1?'es':''} to reach your goal.`}</p>
    </div></>;
}
