import {Link} from 'react-router-dom';

const TrainerCard=({t})=><div className="tcard"><div className="tavatar">{t.name.split(' ').map(w=>w[0]).join('')}</div>
  <h3>{t.name}</h3><div className="spec">{t.speciality}</div><p>{t.bio}</p>
  <div className="tmeta"><span>🏅 {t.certification}</span><span>🗓 {t.experience} years experience</span><span>⭐ {t.rating} rating</span></div>
  <Link className="more" to="/contact">Book a session →</Link></div>;

export default TrainerCard;
