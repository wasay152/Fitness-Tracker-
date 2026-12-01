import {useState} from 'react';
import {Link,NavLink} from 'react-router-dom';
import {useAuth} from '../auth';

export const links=[['/','Home'],['/about','About'],['/programs','Programs'],['/trainers','Trainers'],['/pricing','Pricing'],['/contact','Contact']];

export default function Navbar(){
  const {user}=useAuth();const [open,setOpen]=useState(false);
  return <header className="sitenav">
    <Link to="/" className="logo">FIT<span>TRACK</span></Link>
    <button className="burger" onClick={()=>setOpen(!open)} aria-label="menu">☰</button>
    <nav className={'sitelinks'+(open?' open':'')} onClick={()=>setOpen(false)}>
      {links.map(([to,l])=><NavLink key={to} to={to} end={to==='/'} className={({isActive})=>isActive?'on':''}>{l}</NavLink>)}
      <span className="navcta">{user
        ?<Link className="btn" to="/dashboard">My Dashboard</Link>
        :<><Link className="btn ghost" to="/login">Login</Link><Link className="btn" to="/register">Join Now</Link></>}</span>
    </nav>
  </header>;
}
