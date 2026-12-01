import {useEffect,useState} from 'react';
import api from '../api';
const today=()=>new Date().toLocaleDateString('en-CA');

/* Reusable list + search + filter + add/edit/delete + CSV export page */
export default function Resource({title,sub,path,fields,cols,filter,day,exportType,extra}){
  const [items,setItems]=useState([]);const [q,setQ]=useState('');const [f,setF]=useState('');
  const [d,setD]=useState(day?today():'');const [form,setForm]=useState(null);const [err,setErr]=useState('');
  const load=()=>api.get('/'+path,{params:{q:q||undefined,...(filter&&f?{[filter.name]:f}:{}),...(d?{from:d,to:d}:{})}}).then(r=>setItems(r.data));
  useEffect(()=>{load()},[q,f,d]);
  const blank=()=>Object.fromEntries(fields.map(x=>[x.name,x.type==='date'?today():x.type==='checkbox'?true:x.options?x.options[0]:'']));
  const edit=it=>setForm({_id:it._id,...Object.fromEntries(fields.map(x=>[x.name,x.type==='date'?(it[x.name]||'').slice(0,10):x.type==='checkbox'?!!it[x.name]:it[x.name]??'']))});
  const set=n=>e=>setForm({...form,[n]:e.target.type==='checkbox'?e.target.checked:e.target.value});
  const save=async e=>{
    e.preventDefault();setErr('');
    const body=Object.fromEntries(fields.map(x=>[x.name,x.type==='date'&&form[x.name]?form[x.name]+'T12:00:00':form[x.name]]));
    try{form._id?await api.put(`/${path}/${form._id}`,body):await api.post('/'+path,body);setForm(null);load()}
    catch(x){setErr(x.response?.data?.message||'Something went wrong')}
  };
  const del=async id=>{if(confirm('Delete this entry?')){await api.delete(`/${path}/${id}`);load()}};
  const exp=async()=>{const r=await api.get('/export/'+exportType,{responseType:'blob'});const a=document.createElement('a');a.href=URL.createObjectURL(r.data);a.download=exportType+'.csv';a.click()};
  return <>
    <div className="heading"><div><h1>{title}</h1><p>{sub}</p></div>
      <div className="btnrow">{exportType&&<><button className="btn ghost" onClick={exp}>⇩ CSV</button><button className="btn ghost" onClick={()=>window.print()}>🖨 PDF</button></>}
      <button className="btn" onClick={()=>{setErr('');setForm(blank())}}>＋ Add</button></div></div>
    {extra&&extra(items)}
    <div className="card">
      <div className="toolbar">
        <input placeholder="⌕ Search..." value={q} onChange={e=>setQ(e.target.value)}/>
        {filter&&<select value={f} onChange={e=>setF(e.target.value)}><option value="">All {filter.name}s</option>{filter.options.map(o=><option key={o}>{o}</option>)}</select>}
        {day&&<input type="date" value={d} onChange={e=>setD(e.target.value)} title="Filter by day (clear for all)"/>}
      </div>
      <div className="tablewrap"><table className="table"><thead><tr>{cols.map(c=><th key={c[1]}>{c[1].toUpperCase()}</th>)}<th></th></tr></thead>
        <tbody>{items.map(it=><tr key={it._id}>{cols.map(c=><td key={c[1]}>{c[2]?c[2](it):it[c[0]]}</td>)}
          <td className="acts"><button className="link" onClick={()=>edit(it)}>Edit</button><button className="link red" onClick={()=>del(it._id)}>Delete</button></td></tr>)}
          {!items.length&&<tr><td colSpan={cols.length+1} className="muted">No entries found.</td></tr>}</tbody></table></div>
    </div>
    {form&&<div className="modal show"><form className="modalbox" onSubmit={save}>
      <div className="modalhead"><h2>{form._id?'Edit':'Add'} {title}</h2><button type="button" className="close" onClick={()=>setForm(null)}>✕</button></div>
      {err&&<p className="error">{err}</p>}
      <div className="formgrid">{fields.map(x=><div className={'field'+(x.type==='textarea'?' full':'')} key={x.name}><label>{x.label}</label>
        {x.options?<select value={form[x.name]} onChange={set(x.name)}>{x.options.map(o=><option key={o}>{o}</option>)}</select>
        :x.type==='textarea'?<textarea rows={3} required={x.required} value={form[x.name]} onChange={set(x.name)}/>
        :x.type==='checkbox'?<input type="checkbox" checked={!!form[x.name]} onChange={set(x.name)}/>
        :<><input type={x.type||'text'} step="any" list={x.suggest?x.name+'-l':undefined} required={x.required} value={form[x.name]} onChange={set(x.name)}/>{x.suggest&&<datalist id={x.name+'-l'}>{x.suggest.map(o=><option key={o} value={o}/>)}</datalist>}</>}</div>)}</div>
      <div className="modal-actions"><button type="button" className="btn ghost" onClick={()=>setForm(null)}>Cancel</button><button className="btn">Save</button></div>
    </form></div>}
  </>;
}
