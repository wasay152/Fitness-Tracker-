import {useEffect,useState} from 'react';
import api from '../api';
// Loads data from the API:  const plans = useGet('/public/plans');
export default function useGet(url,init=[]){
  const [d,setD]=useState(init);
  useEffect(()=>{api.get(url).then(r=>setD(r.data)).catch(()=>{})},[url]);
  return d;
}
