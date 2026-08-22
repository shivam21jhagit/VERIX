import {useEffect,useState} from 'react';
import {LockKeyhole,ShieldCheck,Plus,Trash2,Unlock,Save,EyeOff,KeyRound} from 'lucide-react';
import {hasVault,loadVault,saveVault,clearVault} from '../lib/secureVault';

const demo={id:'vc-demo-001',type:'EducationCredential',issuer:'GLA University',degree:'B.Tech Computer Science',status:'ACTIVE'};
export default function SecureVault(){
 const [exists,setExists]=useState(false),[pass,setPass]=useState(''),[confirm,setConfirm]=useState(''),[unlocked,setUnlocked]=useState(false),[items,setItems]=useState([]),[msg,setMsg]=useState('');
 useEffect(()=>{hasVault().then(setExists).catch(()=>{})},[]);
 const create=async()=>{setMsg('');if(pass.length<10||pass!==confirm){setMsg('Passphrases must match and be at least 10 characters.');return}try{await saveVault(pass,[demo]);setExists(true);setUnlocked(true);setItems([demo]);setPass('');setConfirm('');setMsg('Encrypted vault created on this device.')}catch(e){setMsg(e.message)}};
 const unlock=async()=>{setMsg('');try{const data=await loadVault(pass);setItems(data?.credentials||[]);setUnlocked(true);setPass('');setMsg('Vault unlocked.')}catch(e){setMsg(e.message)}};
 const add=async()=>{const item={id:`vc-${Date.now()}`,type:'ProfessionalCredential',issuer:'New issuer',degree:'Verified achievement',status:'ACTIVE'};const next=[...items,item];await saveVault(pass||'temporary',next).catch(()=>{});setItems(next)};
 const wipe=async()=>{if(!confirm('Delete the local encrypted vault?'))return;await clearVault();setExists(false);setUnlocked(false);setItems([]);setMsg('Local vault deleted.');};
 return <div className="page"><div className="hero"><div><div className="eyebrow">Secure Credential Vault</div><h1>Your credentials. Encrypted on your device.</h1><p>VERIX encrypts the vault with AES-GCM using a key derived from your passphrase. On Android, production builds should move key protection into Android Keystore.</p></div><span className="pill"><ShieldCheck/> Privacy first</span></div>
 <section className="card vault-security"><div className="row"><div><div className="eyebrow">Local protection</div><h2>{unlocked?'Vault unlocked':'Vault locked'}</h2></div><LockKeyhole/></div><div className="security-grid"><span>✓ AES-256-GCM encryption</span><span>✓ PBKDF2 key derivation</span><span>✓ IndexedDB storage</span><span>✓ No private key stored here</span></div>
 {!unlocked&&<div className="form-grid"><label>Vault passphrase<input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="At least 10 characters"/></label>{!exists&&<label>Confirm passphrase<input type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} /></label>}<button className="primary" onClick={exists?unlock:create}>{exists?<><Unlock/> Unlock Vault</>:<><KeyRound/> Create Vault</>}</button></div>}
 {unlocked&&<div className="row wrap"><span className="status good">● {items.length} credential{items.length===1?'':'s'} protected</span><button className="secondary" onClick={add}><Plus/> Add demo credential</button><button className="danger" onClick={wipe}><Trash2/> Delete vault</button></div>}
 </section>
 {unlocked&&<section className="card"><div className="row"><div><div className="eyebrow">Protected credentials</div><h2>My vault</h2></div><EyeOff/></div><div className="list">{items.map(item=><div className="list-item" key={item.id}><div><strong>{item.type}</strong><div className="muted">{item.issuer} · {item.degree}</div></div><span className="status good">{item.status}</span></div>)}</div></section>}
 {msg&&<div className="notice">{msg}</div>}
 </div>
}
