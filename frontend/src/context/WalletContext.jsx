import {createContext,useContext,useEffect,useState} from 'react';
import {connectWallet,registerIdentity,getContractConfig} from '../web3/identity';
import api from '../api/api';

const WalletContext=createContext(null);
export function WalletProvider({children}){
 const [address,setAddress]=useState(null); const [chainId,setChainId]=useState(null); const [busy,setBusy]=useState(false); const [error,setError]=useState('');
 const connect=async()=>{setError('');try{const w=await connectWallet();setAddress(w.address);setChainId(w.chainId);return w}catch(e){setError(e.message);throw e}};
 const register=async(user)=>{setBusy(true);setError('');try{const w=await registerIdentity(user);setAddress(w.address);setChainId(getContractConfig().chainId);await api.patch('/profile/wallet',{walletAddress:w.address,identityHash:w.identityHash,identityTxHash:w.txHash,isVerifiedOnChain:false});return w}catch(e){setError(e.message);throw e}finally{setBusy(false)}};
 useEffect(()=>{if(!window.ethereum)return;const changed=(accounts)=>setAddress(accounts?.[0]||null);const chain=()=>window.ethereum.request({method:'eth_chainId'}).then(x=>setChainId(parseInt(x,16)));window.ethereum.on?.('accountsChanged',changed);window.ethereum.on?.('chainChanged',chain);return()=>{window.ethereum.removeListener?.('accountsChanged',changed);window.ethereum.removeListener?.('chainChanged',chain)}} ,[]);
 return <WalletContext.Provider value={{address,chainId,busy,error,connect,register}}>{children}</WalletContext.Provider>
}
export const useWallet=()=>useContext(WalletContext);
