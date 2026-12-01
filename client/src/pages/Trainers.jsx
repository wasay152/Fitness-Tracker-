import useGet from '../hooks/useGet';
import PageHero from '../components/PageHero';
import TrainerCard from '../components/TrainerCard';

export default function Trainers(){const t=useGet('/public/trainers');return <>
  <PageHero title="Our Trainers" sub="Certified coaches with real experience, ready to guide you." img="photo-1581009146145-b5ef050c2e1e"/>
  <section className="sec"><div className="wrap"><div className="grid4">{t.map(x=><TrainerCard key={x._id} t={x}/>)}</div></div></section></>}
