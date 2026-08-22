import {useState} from 'react';
import {Link2,ShieldCheck,Copy,RefreshCw,ArrowRight,Code2} from 'lucide-react';
import {createPresentationRequest} from '../api/protocols';
export default function Interoperability(){
 const [purpose,setPurpose]=useState('Verify education credential');const [fields,setFields]=useState('degree,institution');const [req,setReq]=useState(null);const [busy,setBusy]=useState(false);
 const make=async()=>{setBusy(true);try{const r=await createPresentationRequest({purpose,fields:fields.split(',').map(x=>x.trim()).filter(Boolean),credentialType:'EducationCredential'});setReq(r.data)}finally{setBusy(false)}};
 const copy=()=>req?.request_uri&&navigator.clipboard?.writeText(req.request_uri);
 return <div className="page"><div className="heroRow"><div><div className="eyebrow">INTEROPERABILITY</div><h1>Open credential protocols</h1><p className="muted">Build requests that can evolve from VERIX-native flows toward OpenID4VCI / OpenID4VP ecosystems.</p></div><div className="iconBox"><Link2/></div></div>
 <div className="grid2"><section className="card"><div className="sectionTitle"><ShieldCheck/> Verifier request</div><label>Purpose</label><input value={purpose} onChange={e=>setPurpose(e.target.value)}/><label>Claims to request</label><input value={fields} onChange={e=>setFields(e.target.value)}/><button className="primary" disabled={busy} onClick={make}>{busy?'Creating…':'Create presentation request'} <ArrowRight/></button></section>
 <section className="card"><div className="sectionTitle"><Code2/> Protocol profile</div><div className="kv"><span>VC data model</span><b>2.0</b></div><div className="kv"><span>Issuance</span><b>OpenID4VCI-ready</b></div><div className="kv"><span>Presentation</span><b>OpenID4VP-ready</b></div><div className="kv"><span>Proof</span><b>Nonce-bound</b></div><div className="notice">Cryptographic proof suites remain explicitly separated from the protocol transport layer.</div></section></div>
 {req&&<section className="card result"><div className="sectionTitle"><RefreshCw/> Request created</div><div className="mono">{req.requestId}</div><div className="kv"><span>Expires</span><b>{new Date(req.expiresAt).toLocaleString()}</b></div><div className="shareRow"><input readOnly value={req.request_uri}/><button onClick={copy}><Copy/></button></div></section>}
 </div>
}
