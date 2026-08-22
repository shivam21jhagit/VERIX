import api from "./api";
export const createDidChallenge=(data)=>api.post('/did/challenge',data);
export const verifyDidChallenge=(data)=>api.post('/did/verify',data);
export const getDidDocument=(address,chainId)=>api.get(`/did/document/${address}?chainId=${chainId}`);
