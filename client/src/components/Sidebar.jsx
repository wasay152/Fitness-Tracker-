import {Link,NavLink} from 'react-router-dom';
import {useAuth} from '../auth';

const groups=[
  ['Overview',[['/dashboard','▦','Dashboard']]],
  ['Training',[['/workouts','🏋️','Workouts'],['/reminders','⏰','Reminders']]],
  ['Nutrition',[['/nutrition','🥗','Meals'],['/water','💧','Water Tracker']]],
  ['Progress',[['/progress','📈','Progress Tracker']]],
  ['Account',[['/profile','⚙️','Profile & Settings'],['/support','💬','Support']]]
];

export default function Sidebar({open}){
  const {user}=useAuth();
  return <aside className={'sidebar'+(open?' open':'')}>
    <Link to="/" className="logo">FIT<span>TRACK</span></Link>
    <div className="member"><div className="avatar">{user.avatar?<img src={user.avatar} alt=""/>:user.name[0]}</div><div><b>{user.name}</b><small>Member · {user.goal}</small></div></div>
    {groups.map(([g,items])=><div key={g}><div className="navtitle">{g}</div>
      <nav className="nav">{items.map(([to,i,l])=><NavLink key={to} to={to} className={({isActive})=>isActive?'active':''}><span className="ico">{i}</span>{l}</NavLink>)}</nav></div>)}
    <Link className="backsite" to="/">← Back to website</Link>
  </aside>;
}
