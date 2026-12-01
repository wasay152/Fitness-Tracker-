import {Link} from 'react-router-dom';
import {links} from './Navbar';

export default function Footer(){
  return <footer className="sitefoot">
    <div><Link to="/" className="logo">FIT<span>TRACK</span></Link><p className="muted">Train smarter. Eat better. Track everything. Your complete gym & fitness companion.</p></div>
    <div><h4>Explore</h4>{links.slice(1).map(([to,l])=><p key={to}><Link to={to}>{l}</Link></p>)}</div>
    <div><h4>Member Area</h4><p><Link to="/login">Login</Link></p><p><Link to="/register">Create account</Link></p><p><Link to="/dashboard">Dashboard</Link></p></div>
    <div><h4>Gym Hours</h4><p className="muted">Mon – Sat: 6:00 AM – 10:00 PM</p><p className="muted">Sunday: 8:00 AM – 6:00 PM</p><p className="muted">support@fittrack.app</p></div>
    <div className="copy">© {new Date().getFullYear()} FitTrack. All rights reserved.</div>
  </footer>;
}
