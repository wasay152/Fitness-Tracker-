import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {BarChart,Bar,XAxis,YAxis,Tooltip,Legend,ResponsiveContainer} from 'recharts';
import api from '../../api';
import {useAuth} from '../../auth';

const quick=[['🏋️','Log a workout','/workouts'],['🥗','Add a meal','/nutrition'],['💧','Drink water','/water'],['📈','Update progress','/progress']];

export default function Dashboard(){
  const {user}=useAuth();const [s,setS]=useState(null);const [rem,setRem]=useState([]);
  useEffect(()=>{api.get('/dashboard').then(r=>setS(r.data));api.get('/reminders').then(r=>setRem(r.data.filter(x=>x.active).sort((a,b)=>a.time.localeCompare(b.time))))},[]);
  if(!s)return <p>Loading…</p>;
  const stat=(i,c,l,v,f)=><div className="card"><div className={'stat-icon '+c}>{i}</div><div className="stat-label">{l}</div><div className="stat-value">{v}</div><div className="stat-foot">{f}</div></div>;
  return <>
    <div className="heading"><div><h1>Welcome back, {user.name.split(' ')[0]}! 💪</h1><p>Your goal: <b>{user.goal}</b>. Here's today's overview.</p></div><Link className="btn" to="/workouts">＋ Log Workout</Link></div>
    <div className="stats">
      {stat('🏋️','lav','Workouts this week',s.weekWorkouts,'last 7 days')}
      {stat('🔥','pink','Calories burned today',s.caloriesBurned,'kcal')}
      {stat('💧','mint','Water intake',`${s.water} / 8`,'glasses today')}
      {stat('⚖️','peach','BMI',s.bmi??'—',s.weight?`Weight: ${s.weight} kg`:'Add height & weight in Profile')}
    </div>
    <div className="quick">{quick.map(([i,l,h])=><Link key={l} to={h} className="qcard"><span>{i}</span>{l}</Link>)}</div>
    <div className="grid2">
      <div className="card"><div className="card-head"><h3>Weekly Activity</h3><small>last 7 days</small></div>
        <div className="chart"><ResponsiveContainer><BarChart data={s.chart}><XAxis dataKey="day" fontSize={11} stroke="#9aa3b2"/><YAxis fontSize={11} stroke="#9aa3b2"/><Tooltip/><Legend/>
          <Bar dataKey="calories" name="Calories burned" fill="#ff6a1a" radius={[6,6,0,0]}/><Bar dataKey="minutes" name="Minutes" fill="#ffb02e" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></div></div>
      <div className="card"><div className="card-head"><h3>Today's Nutrition</h3><Link className="btn ghost sm" to="/nutrition">View log</Link></div>
        <div className="stat-value">{s.caloriesEaten} <small className="muted">/ 2,200 kcal</small></div>
        <div className="progress"><i style={{width:Math.min(100,s.caloriesEaten/22)+'%'}}/></div>
        {s.todayMeals.slice(0,4).map(m=><div className="meal" key={m._id}><div className="mealpic">🍽️</div><div><b>{m.name}</b><small>{m.mealType}</small></div><strong>{m.calories} kcal</strong></div>)}
        {!s.todayMeals.length&&<p className="muted">No meals logged today.</p>}</div>
    </div>
    <div className="grid-equal">
      <div className="card"><div className="card-head"><h3>Recent Workouts</h3><Link className="btn ghost sm" to="/workouts">View all</Link></div>
        <div className="rows">{s.recentWorkouts.map(w=><div className="rowitem" key={w._id}><div className="rowicon">🏋️</div><div className="rowinfo"><b>{w.name}</b><span>{w.category} · {new Date(w.date).toLocaleDateString()} · {w.duration||0} min</span></div><div className="rowval">{w.calories} kcal</div></div>)}
          {!s.recentWorkouts.length&&<p className="muted">No workouts yet — log your first one!</p>}</div></div>
      <div className="card"><div className="card-head"><h3>Reminders</h3><Link className="btn ghost sm" to="/reminders">Manage</Link></div>
        <div className="rows">{rem.map(r=><div className="rowitem" key={r._id}><div className="rowicon">⏰</div><div className="rowinfo"><b>{r.title}</b><span>{r.type}</span></div><div className="rowval">{r.time}</div></div>)}
          {!rem.length&&<p className="muted">No active reminders.</p>}</div></div>
    </div>
  </>;
}
