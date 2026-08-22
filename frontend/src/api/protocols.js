import api from './api';
export const createOffer=credentialId=>api.post('/protocols/oid4vci/offers',{credentialId});
export const createPresentationRequest=payload=>api.post('/protocols/oid4vp/requests',payload);
export const getPresentationRequest=id=>api.get(`/protocols/oid4vp/requests/${id}`);
export const getStatus=credentialId=>api.get(`/protocols/status/${credentialId}`);
