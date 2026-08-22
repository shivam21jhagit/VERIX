import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {Eye,ShieldCheck,LockKeyhole,Share2,CheckCircle2} from 'lucide-react';
import {getWalletPrivacyCredentials,createPresentation} from '../api/privacy';

const preferred=['degree','field','graduationYear','institution','title','name'];
export default function Privacy(){
 const [credentials,setCredentials]=useState([]),[selected,setSelected]=useState(null),[fields,setFields]=useState([]),[purpose,setPurpose]=useState('Employment verification'),[result,setResult]=useState(null),[loading,setLoading]=useState(true);
 useEffect(()=>{getWalletPrivacyCredentials().then(r=>setCredentials(r.data.credentials||[])).finally(()=>setLoading(false))},[]);
 const subject=selected?.credentialJson?.credentialSubject||{};
 const available=Object.keys(subject).filter(k=>k!=='id');
 useEffect(()=>{if(selected)setFields(available.filter(k=>preferred.includes(k)).slice(0,3))},[selected]);
 const toggle=f=>setFields(x=>x.includes(f)?x.filter(v=>v!==f):[...x,f]);
 async function generate(){if(!selected||!fields.length)return;const r=await createPresentation({credentialId:selected.credentialId,purpose,fields});setResult(r.data)}
 return <div className="page"><div className="hero"><div><div className="eyebrow">Privacy center</div><h1>Share only what matters.</h1><p>Create a time-limited presentation with selected credential fields.</p></div><Link className="secondary" to="/credentials"><Eye/> Wallet</Link></div>
  <div className="feature-grid" style={{marginBottom:18}}><div><ShieldCheck/><b>Selective disclosure</b><small>Choose exactly which credential claims the verifier receives.</small></div><div><LockKeyhole/><b>Short-lived proof</b><small>Presentations expire automatically to reduce unnecessary reuse.</small></div><div><Share2/><b>Consent aware</b><small>Every presentation records purpose and disclosed fields.</small></div></div>
  {loading?<div className="card">Loading credentials…</div>:<div className="grid2"><div className="card"><h2>Choose a credential</h2><div className="credential-list" style={{marginTop:14}}>{credentials.length?credentials.map(c=><button key={c.credentialId} className="secondary row" onClick={()=>{setSelected(c);setResult(null)}}><span><b>{c.title}</b><br/><span className="muted">{c.type} · {c.status}</span></span><span>{selected?.credentialId===c.credentialId?'Selected':'Select'}</span></button>):<div className="empty">No credentials yet.</div>}</div></div>
  <div className="card"><h2>Build presentation</h2>{selected?<><p className="muted">{selected.title}</p><label className="form" style={{marginTop:14}}><span>Purpose</span><input value={purpose} onChange={e=>setPurpose(e.target.value)}/></label><div style={{marginTop:16}}><b>Claims to disclose</b><div className="credential-list" style={{marginTop:10}}>{available.map(f=><label key={f} className="secondary" style={{justifyContent:'space-between'}}><span>{f}</span><input type="checkbox" checked={fields.includes(f)} onChange={()=>toggle(f)}/></label>)}</div></div><button className="primary full" onClick={generate} disabled={!fields.length}><Share2/> Generate private presentation</button></>:<div className="empty"><Eye/>Select a credential first.</div>}
  {result&&<div className="notice" style={{marginTop:14}}><CheckCircle2/><span><b>Presentation created.</b><br/>ID: {result.presentationId}<br/>Expires: {new Date(result.expiresAt).toLocaleString()}</span></div>}
  </div></div>}
  <div className="notice" style={{marginTop:18}}><LockKeyhole/><span><b>Important:</b> this version implements selective disclosure at the presentation layer. It does <u>not</u> claim a zero-knowledge proof yet. The next cryptography milestone should use a reviewed ZK circuit rather than a simulated proof.</span></div>
 </div>
}
