import { ethers } from 'ethers';

export const IDENTITY_ABI = [
  'function registerIdentity(bytes32 h)',
  'function getIdentity(address user) view returns (bytes32,uint256,bool,bool)',
  'function checkIdentity(address user,bytes32 h) view returns (bool)',
  'event IdentityRegistered(address indexed user,bytes32 indexed identityHash,uint256 timestamp)'
];

export function getContractConfig(){
  return {
    address: import.meta.env.VITE_IDENTITY_REGISTRY_ADDRESS || '',
    chainId: Number(import.meta.env.VITE_CHAIN_ID || 11155111),
    chainName: import.meta.env.VITE_CHAIN_NAME || 'Sepolia'
  };
}

export async function connectWallet(){
  if(!window.ethereum) throw new Error('MetaMask or a compatible wallet is required.');
  const provider = new ethers.BrowserProvider(window.ethereum);
  await provider.send('eth_requestAccounts', []);
  const signer = await provider.getSigner();
  const network = await provider.getNetwork();
  return { provider, signer, address: await signer.getAddress(), chainId: Number(network.chainId) };
}

export async function ensureNetwork(targetChainId){
  const provider = new ethers.BrowserProvider(window.ethereum);
  const network = await provider.getNetwork();
  if(Number(network.chainId) === targetChainId) return;
  throw new Error(`Wrong network. Switch your wallet to chain ID ${targetChainId}.`);
}

export function makeIdentityHash(user){
  const canonical = [user?.id, user?.email?.toLowerCase(), user?.handle].filter(Boolean).join('|');
  return ethers.keccak256(ethers.toUtf8Bytes(canonical));
}

export async function registerIdentity(user){
  const cfg = getContractConfig();
  if(!cfg.address) throw new Error('Identity Registry contract address is not configured.');
  const { signer, address, chainId } = await connectWallet();
  if(chainId !== cfg.chainId) throw new Error(`Wrong network. Expected ${cfg.chainName} (${cfg.chainId}).`);
  const contract = new ethers.Contract(cfg.address, IDENTITY_ABI, signer);
  const identityHash = makeIdentityHash(user);
  const tx = await contract.registerIdentity(identityHash);
  const receipt = await tx.wait();
  return { address, identityHash, txHash: receipt.hash || tx.hash, blockNumber: receipt.blockNumber };
}

export async function readIdentity(address){
  const cfg = getContractConfig();
  if(!cfg.address) throw new Error('Identity Registry contract address is not configured.');
  const provider = new ethers.JsonRpcProvider(import.meta.env.VITE_RPC_URL || undefined);
  const contract = new ethers.Contract(cfg.address, IDENTITY_ABI, provider);
  const data = await contract.getIdentity(address);
  return { identityHash:data[0], registeredAt:Number(data[1]), isVerified:data[2], active:data[3] };
}
