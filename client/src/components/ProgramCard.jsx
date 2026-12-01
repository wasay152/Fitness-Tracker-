import {Link} from 'react-router-dom';

const ProgramCard=({p})=><div className="pcard">
  <div className="pimg" style={{backgroundImage:`linear-gradient(180deg,transparent 45%,#000b),url(${p.image})`}}><span className="tag">{p.category}</span></div>
  <div className="pbody"><h3>{p.name}</h3><p>{p.description}</p>
    <div className="meta"><span>📶 {p.level}</span><span>🗓 {p.weeks} weeks</span><span>⚡ {p.perWeek}×/week</span></div>
    <Link className="more" to="/register">Start this program →</Link></div></div>;

export default ProgramCard;
