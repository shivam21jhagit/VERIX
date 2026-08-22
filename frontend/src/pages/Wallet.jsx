import {useEffect,useMemo,useState} from 'react';
import {ShieldCheck,KeyRound,LockKeyhole,RefreshCw,Copy,CheckCircle2,WifiOff,Smartphone} from 'lucide-react';
import {useAuth} from '../context/AuthContext';
import api from '../api/api';

function short(a=''){return a.length>18?`${a.slice(0,8)}…${a.slice(-6)}`:a}

export default function Wallet(){
 const {user}=useAuth();
 const [profile,setProfile]=useState(null),[busy,setBusy]=useState(false),[msg,setMsg]=useState(''),[copied,setCopied]=useState(false),[offline,setOffline]=useState(!navigator.onLine);
 const address=profile?.walletAddress||user?.walletAddress||'';
 useEffect(()=>{api.get('/profile').then(r=>setProfile(r.data)).catch(()=>{}); const on=()=>setOffline(false),off=()=>setOffline(true); addEventListener('online',on);addEventListener('offline',off);return()=>{removeEventListener('online',on);removeEventListener('offline',off)}},[]);
 const identity=useMemo(()=>profile?.did||user?.did||'Not linked yet',[profile,user]);
 const connect=async()=>{setMsg(''); if(!window.ethereum){setMsg('Install MetaMask or another EVM wallet to link this identity.');return} try{setBusy(true);const accounts=await window.ethereum.request({method:'eth_requestAccounts'});const addr=accounts[0];const ch=await api.post('/did/challenge',{address:addr});const signature=await window.ethereum.request({method:'personal_sign',params:[ch.data.message,addr]});await api.post('/did/verify',{challengeId:ch.data.challengeId,address:addr,signature});const r=await api.get('/profile');setProfile(r.data);setMsg('Wallet ownership verified and identity linked.')}catch(e){setMsg(e.response?.data?.message||e.message||'Wallet connection failed')}finally{setBusy(false)}};
 const copy=async()=>{try{await navigator.clipboard.writeText(identity);setCopied(true);setTimeout(()=>setCopied(false),1200)}catch{}}
 return <div className="page"><div className="hero"><div><div className="eyebrow">VERIX Wallet</div><h1>Your identity, on your device.</h1><p>Keep credentials under your control, present only what is needed, and use cryptographic proofs when a verifier asks.</p></div><span className="pill"><Smartphone/> Mobile ready</span></div>
 <div className="grid two"><section className="card wallet-hero"><div className="wallet-mark"><ShieldCheck/></div><div className="eyebrow">VERIX Identity</div><h2>{user?.fullName||'Your identity'}</h2><p className="muted">{identity}</p><div className="row wrap"><span className="status good">● {address?'Wallet linked':'Not linked'}</span>{offline&&<span className="status"><WifiOff/> Offline mode</span>}</div></section>
 <section className="card"><div className="row"><div><div className="eyebrow">Key ownership</div><h2>Non-custodial by design</h2></div><LockKeyhole/></div><p>Your private key stays in the wallet. VERIX only receives the cryptographic proof needed to verify ownership.</p><button className="primary" onClick={connect} disabled={busy}>{busy?<><RefreshCw className="spin"/> Waiting for signature…</>:<><KeyRound/> {address?'Re-verify wallet':'Connect & verify wallet'}</>}</button>{address&&<div className="address-box"><code>{short(address)}</code><button className="icon-btn" onClick={()=>navigator.clipboard?.writeText(address)}><Copy/></button></div>}</section></div>
 <section className="card"><div className="row"><div><div className="eyebrow">Portable identity</div><h2>DID</h2></div><button className="secondary" onClick={copy}>{copied?<><CheckCircle2/> Copied</>:<><Copy/> Copy</>}</button></div><div className="did-box"><code>{identity}</code></div><p className="muted">This identifier is a public reference. Sensitive credentials and private keys should never be written to a public ledger.</p></section>
 {msg&&<div className="notice">{msg}</div>}
 </div>
}
