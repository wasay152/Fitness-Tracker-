import {useState} from 'react';
import useGet from '../hooks/useGet';
import PageHero from '../components/PageHero';
import ProgramCard from '../components/ProgramCard';

export default function Programs(){
  const cats=['All','Fat Loss','Muscle Gain','Strength','Cardio','Flexibility'];const [c,setC]=useState('All');
  const list=useGet('/public/programs'+(c!=='All'?'?category='+encodeURIComponent(c):''));
  return <><PageHero title="Programs" sub="Pick a structured plan that matches your goal and fitness level." img="photo-1571019613454-1cb2f99b2d8b"/>
    <section className="sec"><div className="wrap"><div className="chips">{cats.map(x=><button key={x} className={'chip'+(x===c?' on':'')} onClick={()=>setC(x)}>{x}</button>)}</div>
      <div className="grid3">{list.map(p=><ProgramCard key={p._id} p={p}/>)}</div>{!list.length&&<p className="muted">No programs found.</p>}</div></section></>;
}
