import {Link} from 'react-router-dom';
import {bg} from '../utils';

const PageHero=({title,sub,img='photo-1534438327276-14e5300c3a48'})=>
  <section className="phero" style={bg(img)}><div className="wrap"><h1>{title}</h1><p>{sub}</p><div className="crumb"><Link to="/">Home</Link> / {title}</div></div></section>;

export default PageHero;
