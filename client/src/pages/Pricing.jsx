import {Link} from 'react-router-dom';
import useGet from '../hooks/useGet';
import PageHero from '../components/PageHero';

export default function Pricing(){const plans=useGet('/public/plans');return <>
  <PageHero title="Membership Plans" sub="Simple monthly pricing. Cancel anytime." img="photo-1517836357463-d25dfeac3438"/>
  <section className="sec"><div className="wrap"><div className="grid3">{plans.map(p=><div className={'plan'+(p.popular?' pop':'')} key={p._id}>{p.popular&&<span className="ribbon">MOST POPULAR</span>}
    <h3>{p.name}</h3><p className="muted">{p.tagline}</p><div className="price">Rs {p.price.toLocaleString()}<small>/month</small></div>
    <ul>{p.features.map(f=><li key={f}>✔ {f}</li>)}</ul><Link className={'btn'+(p.popular?'':' ghost')} to="/register">Choose {p.name}</Link></div>)}</div></div></section>
  <section className="sec alt"><div className="wrap narrow"><div className="sechead"><h2>Frequently asked questions</h2></div>
    {[['Can I cancel anytime?','Yes. Memberships are monthly and you can cancel whenever you like.'],['Do I need gym experience?','Not at all. Beginner programs teach you proper form from day one.'],['Can I track my own workouts?','Yes — every plan includes the workout, nutrition, water and progress trackers.']].map(([q,a])=><details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section></>}
