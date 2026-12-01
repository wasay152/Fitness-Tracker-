import {Link} from 'react-router-dom';
import useGet from '../hooks/useGet';
import ProgramCard from '../components/ProgramCard';
import TrainerCard from '../components/TrainerCard';
import {bg} from '../utils';

export default function Home(){
  const programs=useGet('/public/programs');const trainers=useGet('/public/trainers');
  return <>
    <section className="hero" style={bg('photo-1534438327276-14e5300c3a48','linear-gradient(90deg,#14171cf5 35%,#14171c80)')}><div className="wrap">
      <span className="pill">🔥 #1 Gym & Fitness Tracker</span>
      <h1>BUILD STRENGTH.<br/>BURN FAT.<br/><em>STAY CONSISTENT.</em></h1>
      <p>Join FitTrack — expert-designed workout programs, nutrition tracking and progress charts to help you hit your fitness goals faster.</p>
      <div className="btnrow"><Link className="btn lg" to="/register">Join Now</Link><Link className="btn ghost lg" to="/programs">Explore Programs</Link></div></div></section>
    <section className="strip"><div className="wrap">{[['2,500+','Active Members'],['15+','Workout Programs'],['20','Certified Trainers'],['4.9 ★','Member Rating']].map(([n,l])=><div key={l}><b>{n}</b><span>{l}</span></div>)}</div></section>

    <section className="sec"><div className="wrap"><div className="sechead"><span className="eyebrow">Our Programs</span><h2>Train for your goal</h2><p>Structured plans for fat loss, muscle gain, strength, cardio and flexibility.</p></div>
      <div className="grid3">{programs.slice(0,3).map(p=><ProgramCard key={p._id} p={p}/>)}</div>
      <div style={{textAlign:'center',marginTop:28}}><Link className="btn ghost" to="/programs">View all programs</Link></div></div></section>

    <section className="sec alt"><div className="wrap"><div className="sechead"><span className="eyebrow">Why FitTrack</span><h2>Everything to reach your goal</h2></div>
      <div className="grid4">{[['🏋️','Workout Tracking','Log exercises, sets, reps and weights. See your strength grow week by week.'],['🥗','Nutrition & Macros','Track calories, protein, carbs and fat for every meal.'],['📈','Progress Charts','Weight, measurements and lifts plotted in clear graphs.'],['⏰','Smart Reminders','Never miss a workout, meal or water break.']].map(([i,t,d])=>
        <div className="fcard" key={t}><div className="ficon">{i}</div><h3>{t}</h3><p>{d}</p></div>)}</div></div></section>

    <section className="sec"><div className="wrap"><div className="sechead"><span className="eyebrow">Expert Coaches</span><h2>Meet our trainers</h2></div>
      <div className="grid4">{trainers.map(t=><TrainerCard key={t._id} t={t}/>)}</div></div></section>

    <section className="sec alt"><div className="wrap"><div className="sechead"><span className="eyebrow">Success Stories</span><h2>Real members, real results</h2></div>
      <div className="grid3">{[['Bilal A.','Lost 12 kg in 4 months','The HIIT program and calorie tracking kept me accountable. I never skip leg day now!'],['Hira S.','Gained strength & confidence','Strength Foundations taught me proper form. My squat went from 30 kg to 70 kg.'],['Usman T.','Ran his first 5K','The 5K Runner Plan was perfect. The reminders kept me on schedule every week.']].map(([n,r,q])=>
        <div className="quote" key={n}><p>“{q}”</p><b>{n}</b><small>{r}</small></div>)}</div></div></section>

    <section className="ctaband"><div className="wrap"><h2>Ready to start your fitness journey?</h2><p>Create your free account and log your first workout today.</p><Link className="btn lg white" to="/register">Join FitTrack</Link></div></section>
  </>;
}
