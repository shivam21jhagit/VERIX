import api from './api';
export const getWalletPrivacyCredentials=()=>api.get('/privacy/credentials');
export const createPresentation=(payload)=>api.post('/privacy/presentations',payload);
export const getPresentation=(id)=>api.get(`/privacy/presentations/${id}`);
export const revokeConsent=(id)=>api.post(`/privacy/consent/${id}/revoke`);
