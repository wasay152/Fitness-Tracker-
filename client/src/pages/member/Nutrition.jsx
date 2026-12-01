import {Tooltip,ResponsiveContainer,PieChart,Pie,Cell} from 'recharts';
import Resource from '../../components/Resource';
import {COLORS} from '../../utils';

const Nutrition=()=><Resource title="Nutrition Log" sub="Log your daily meals and track calories & macros" path="meals" exportType="meals" day
  filter={{name:'mealType',options:['Breakfast','Lunch','Dinner','Snack']}}
  fields={[{name:'name',label:'Food item',required:1,suggest:['Oats with banana','Boiled eggs','Grilled chicken breast','Brown rice','Greek yogurt','Protein shake','Salmon','Mixed vegetables','Banana','Almonds']},{name:'mealType',label:'Meal type',options:['Breakfast','Lunch','Dinner','Snack']},{name:'quantity',label:'Quantity (e.g. 1 bowl)'},{name:'calories',label:'Calories (kcal)',type:'number',required:1},{name:'protein',label:'Protein (g)',type:'number'},{name:'carbs',label:'Carbs (g)',type:'number'},{name:'fat',label:'Fat (g)',type:'number'},{name:'date',label:'Date',type:'date'}]}
  cols={[['name','Food'],['mealType','Meal'],['quantity','Quantity'],['calories','Kcal'],['protein','Protein'],['carbs','Carbs'],['fat','Fat']]}
  extra={items=>{
    const s=k=>items.reduce((a,i)=>a+(+i[k]||0),0);
    const m=[{n:'Protein',v:s('protein')},{n:'Carbs',v:s('carbs')},{n:'Fat',v:s('fat')}];
    return <div className="grid-equal" style={{marginBottom:18}}>
      <div className="card"><div className="card-head"><h3>Calories (selected day)</h3></div><div className="stat-value">{s('calories')} <small className="muted">/ 2,200 kcal</small></div>
        <div className="progress"><i style={{width:Math.min(100,s('calories')/22)+'%'}}/></div></div>
      <div className="card"><div className="card-head"><h3>Macronutrients (g)</h3></div>
        <div style={{height:170}}><ResponsiveContainer><PieChart><Pie data={m} dataKey="v" nameKey="n" label>{m.map((_,i)=><Cell key={i} fill={COLORS[i]}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer></div></div>
    </div>}}/>;

export default Nutrition;
