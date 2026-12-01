import Resource from '../../components/Resource';
import Trend from '../../components/Trend';
import {dt} from '../../utils';

const Progress=()=><Resource title="Progress" sub="Record weight, body measurements and performance" path="progress" exportType="progress"
  fields={[{name:'weight',label:'Weight (kg)',type:'number'},{name:'chest',label:'Chest (cm)',type:'number'},{name:'waist',label:'Waist (cm)',type:'number'},{name:'hips',label:'Hips (cm)',type:'number'},{name:'runTime',label:'5K run time (min)',type:'number'},{name:'lift',label:'Best bench press (kg)',type:'number'},{name:'date',label:'Date',type:'date'}]}
  cols={[['date','Date',i=>dt(i.date)],['weight','Weight (kg)'],['chest','Chest (cm)'],['waist','Waist (cm)'],['hips','Hips (cm)'],['runTime','5K run (min)'],['lift','Bench (kg)']]}
  extra={items=>{
    // items are newest first
    const has=k=>items.filter(i=>i[k]!=null&&i[k]!=='');
    const change=(k,u)=>{const a=has(k);if(a.length<2)return '—';const d=+(a[0][k]-a[a.length-1][k]).toFixed(1);return (d>0?'+':'')+d+' '+u};
    const cards=[['⚖️','Current weight',has('weight')[0]?has('weight')[0].weight+' kg':'—'],['📉','Weight change',change('weight','kg')],['📏','Waist change',change('waist','cm')],['🏆','Best bench press',Math.max(0,...items.map(i=>+i.lift||0))+' kg']];
    return <>
      <div className="stats">{cards.map(([i,l,v])=><div className="card" key={l}><div className="stat-icon">{i}</div><div className="stat-label">{l}</div><div className="stat-value">{v}</div></div>)}</div>
      <Trend items={items} keys={['weight','waist','lift']} title="Progress over time (weight · waist · bench press)"/>
    </>}}/>;

export default Progress;
