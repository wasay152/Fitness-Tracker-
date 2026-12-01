import Resource from '../../components/Resource';
import Trend from '../../components/Trend';
import {dt,CATS} from '../../utils';

const Workouts=()=><Resource title="Workouts" sub="Create, edit, search and analyse your workout routines" path="workouts" exportType="workouts"
  filter={{name:'category',options:CATS}}
  fields={[{name:'name',label:'Exercise / Routine',required:1,suggest:['Bench Press','Back Squats','Deadlift','Shoulder Press','Pull-ups','Treadmill Run','HIIT Circuit','Cycling','Yoga Flow','Plank','Lunges','Bicep Curls']},{name:'category',label:'Category',options:CATS},{name:'tags',label:'Tags (comma separated)'},{name:'sets',label:'Sets',type:'number'},{name:'reps',label:'Reps',type:'number'},{name:'weight',label:'Weight (kg)',type:'number'},{name:'duration',label:'Duration (min)',type:'number'},{name:'calories',label:'Calories burned',type:'number'},{name:'date',label:'Date',type:'date'},{name:'notes',label:'Notes',type:'textarea'}]}
  cols={[['name','Workout'],['category','Category'],['tags','Tags'],['sets','Sets × Reps',i=>i.sets?`${i.sets} × ${i.reps||'-'}`:''],['weight','Weight'],['duration','Min'],['calories','Kcal'],['date','Date',i=>dt(i.date)]]}
  extra={items=><Trend items={items} keys={['calories','duration','weight']} title="Workout analytics (calories · duration · weight lifted)"/>}/>;

export default Workouts;
