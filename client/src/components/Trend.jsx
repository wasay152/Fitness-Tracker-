import {LineChart,Line,XAxis,YAxis,Tooltip,ResponsiveContainer} from 'recharts';
import {dt,COLORS} from '../utils';

const Trend=({items,keys,title})=>{
  const data=[...items].reverse().map(i=>({date:dt(i.date),...Object.fromEntries(keys.map(k=>[k,i[k]]))}));
  return <div className="card" style={{marginBottom:18}}><div className="card-head"><h3>{title}</h3></div>
    <div style={{height:220}}><ResponsiveContainer><LineChart data={data}><XAxis dataKey="date" fontSize={11}/><YAxis fontSize={11}/><Tooltip/>
      {keys.map((k,i)=><Line key={k} dataKey={k} stroke={COLORS[i]} strokeWidth={3} connectNulls/>)}</LineChart></ResponsiveContainer></div></div>;
};

export default Trend;
