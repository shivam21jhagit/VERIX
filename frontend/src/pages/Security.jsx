import {useEffect,useState} from "react";
import {ShieldCheck,Download,MonitorSmartphone,Trash2} from "lucide-react";
import {getSessions,revokeSession,registerSession,exportAccount} from "../api/security";

export default function Security(){
 const [sessions,setSessions]=useState([]); const [busy,setBusy]=useState(false); const [message,setMessage]=useState("");
 const load=()=>getSessions().then(r=>setSessions(r.data.sessions||[])).catch(()=>setSessions([]));
 useEffect(()=>{load()},[]);
 const add=async()=>{setBusy(true);setMessage("");try{await registerSession({deviceName:"VERIX Web Session",platform:navigator.userAgent.includes("Android")?"android-web":"web"});await load();setMessage("This device is now registered.")}catch(e){setMessage(e.response?.data?.message||"Could not register device")}finally{setBusy(false)}};
 const revoke=async(id)=>{await revokeSession(id);load();};
 const exportData=async()=>{const r=await exportAccount();const url=URL.createObjectURL(r.data);const a=document.createElement("a");a.href=url;a.download="verix-account-export.json";a.click();URL.revokeObjectURL(url);};
 return <section className="page">
  <div className="page-head"><div><div className="eyebrow">SECURITY</div><h1>Security & data control</h1><p className="muted">Manage trusted sessions and export your account data.</p></div><ShieldCheck size={34}/></div>
  <div className="grid-2">
   <div className="panel"><h2>Trusted devices</h2><p className="muted">Revoke sessions you no longer recognize.</p><button onClick={add} disabled={busy}>{busy?"Registering…":"Register this device"}</button>{message&&<p className="notice">{message}</p>}<div className="stack">{sessions.length===0?<p className="muted">No registered sessions yet.</p>:sessions.map(s=><div className="list-row" key={s._id}><MonitorSmartphone/><div><b>{s.deviceName}</b><div className="muted">{s.platform} · Last seen {new Date(s.lastSeenAt).toLocaleString()}</div></div><button className="ghost" onClick={()=>revoke(s._id)} aria-label="Revoke session"><Trash2 size={17}/></button></div>)}</div></div>
   <div className="panel"><h2>Your data</h2><p className="muted">Download a portable JSON export of your VERIX account metadata.</p><button onClick={exportData}><Download size={18}/> Export my data</button><div className="notice">Credentials and cryptographic secrets should remain protected by the wallet security boundary. This export is account metadata, not a private-key backup.</div></div>
  </div>
 </section>
}
