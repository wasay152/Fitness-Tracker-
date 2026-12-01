import PageHero from '../components/PageHero';

export default function About(){return <>
  <PageHero title="About Us" sub="We help everyday people build strong, healthy and sustainable fitness habits." img="photo-1540497077202-7c8a3999166f"/>
  <section className="sec"><div className="wrap two"><div><span className="eyebrow">Our Story</span><h2>More than just a gym</h2>
    <p className="muted">FitTrack started with a simple idea: people stay consistent when they can see their progress. We combined professional coaching, structured programs and an easy tracking app so every member knows exactly what to train, what to eat and how far they have come.</p>
    <p className="muted">Whether you want to lose weight, build muscle, run your first 5K or simply feel healthier, our certified trainers and tools support you at every step.</p></div>
    <div className="grid2s">{[['2,500+','Members trained'],['15+','Programs'],['20','Expert trainers'],['8','Years of experience']].map(([n,l])=><div className="fcard" key={l}><h3 className="big">{n}</h3><p>{l}</p></div>)}</div></div></section>
  <section className="sec alt"><div className="wrap"><div className="sechead"><span className="eyebrow">Our Values</span><h2>What we stand for</h2></div>
    <div className="grid4">{[['💪','Consistency','Small daily actions beat occasional extreme effort.'],['🎯','Goal-driven','Every plan is built around a measurable goal.'],['🛡️','Safe training','Proper form and recovery come first.'],['🤝','Community','We celebrate every member’s progress.']].map(([i,t,d])=><div className="fcard" key={t}><div className="ficon">{i}</div><h3>{t}</h3><p>{d}</p></div>)}</div></div></section></>}
