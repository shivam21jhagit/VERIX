import {useState} from 'react';
import {ShieldCheck,WalletCards,Link as LinkIcon,Copy,CheckCircle2,KeyRound,FileJson} from 'lucide-react';
import {useAuth} from '../context/AuthContext';
import {useWallet} from '../context/WalletContext';
import {createDidChallenge,verifyDidChallenge,getDidDocument} from '../api/did';
import {ethers} from 'ethers';
export default function Identity(){
 const {user}=useAuth(); const {address,busy,error,connect,register}=useWallet(); const [msg,setMsg]=useState('');
 const doConnect=async()=>{setMsg('Connecting wallet…');try{const w=await connect();setMsg(`Wallet connected: ${w.address.slice(0,8)}…${w.address.slice(-6)}`)}catch(e){setMsg(e.message)}};
 const doRegister=async()=>{setMsg('Registering identity on-chain…');try{const r=await register(user);setMsg(`Identity anchored. Transaction ${r.txHash.slice(0,10)}…`)}catch(e){setMsg(e.message)}};
 const doVerifyDid=async()=>{try{if(!address)await connect();const provider=new ethers.BrowserProvider(window.ethereum);const signer=await provider.getSigner();const net=await provider.getNetwork();const ch=await createDidChallenge({address:await signer.getAddress(),chainId:Number(net.chainId)});setMsg('Sign the DID authentication challenge in your wallet…');const sig=await signer.signMessage(ch.data.message);const r=await verifyDidChallenge({challengeId:ch.data.challengeId,signature:sig,chainId:Number(net.chainId)});setMsg(`DID verified: ${r.data.did}`)}catch(e){setMsg(e.response?.data?.message||e.message)}};
 const viewDid=async()=>{try{const a=address||user?.walletAddress;if(!a)return setMsg('Connect a wallet first.');const r=await getDidDocument(a,Number(import.meta.env.VITE_CHAIN_ID||11155111));const blob=new Blob([JSON.stringify(r.data,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const w=window.open(url,'_blank');if(!w)setMsg('Popup blocked. Allow popups to view the DID document.')}catch(e){setMsg(e.message)}};
 const copy=()=>navigator.clipboard?.writeText(address||user?.walletAddress||'');
 return <div className="page"><div className="eyebrow">Trust wallet</div><h1>Your digital identity</h1><p className="subtitle">Own your identity, connect a wallet and anchor a privacy-safe identity hash on the VERIX registry.</p>
 <div className="card"><div className="row"><div><h2><ShieldCheck/> Identity status</h2><p className="muted">{user?.isVerifiedOnChain?'Your identity is anchored on-chain.':'Your identity is not yet anchored on-chain.'}</p></div><span className={user?.isVerifiedOnChain?'status good':'status'}>{user?.isVerifiedOnChain?'● Verified':'○ Pending'}</span></div>
 <div className="identity"><div><small>VERIX DID</small><code>did:verix:{user?.handle}</code></div><div><small>Wallet</small><code>{address||user?.walletAddress||'Not connected'}</code></div></div>
 <div className="actions" style={{marginTop:16}}><button className="primary" onClick={doConnect}><WalletCards/> {address?'Wallet connected':'Connect wallet'}</button>{address&&<button className="secondary" onClick={doRegister} disabled={busy}><LinkIcon/> {busy?'Registering…':'Register on blockchain'}</button>}{(address||user?.walletAddress)&&<button className="secondary" onClick={copy}><Copy/> Copy</button>}<button className="secondary" onClick={doVerifyDid}><KeyRound/> Prove wallet ownership</button><button className="secondary" onClick={viewDid}><FileJson/> DID document</button></div>
 {msg&&<div className="notice"><CheckCircle2/>{msg}</div>}{error&&<div className="error">{error}</div>}</div>
 <div className="feature-grid"><div><b>Non-custodial direction</b><small>VERIX never needs your private key to anchor an identity.</small></div><div><b>Privacy-first</b><small>Only a cryptographic identity hash is anchored, not raw personal data.</small></div><div><b>Portable</b><small>The wallet layer is designed to grow into credentials, presentations and ZK proofs.</small></div></div>
 </div>
}
