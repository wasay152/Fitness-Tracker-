import Resource from '../../components/Resource';

const Reminders=()=><Resource title="Reminders & Alerts" sub="Get browser alerts for workouts, meals and goals" path="reminders"
  fields={[{name:'title',label:'Title',required:1},{name:'type',label:'Type',options:['Workout','Meal','Goal','Water']},{name:'time',label:'Time',type:'time',required:1},{name:'active',label:'Active',type:'checkbox'}]}
  cols={[['title','Title'],['type','Type'],['time','Time'],['active','Active',i=>i.active?'✔':'✘']]}/>;

export default Reminders;
