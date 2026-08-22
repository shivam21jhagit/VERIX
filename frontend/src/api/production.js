import api from './api';
export const getProductionStatus=()=>api.get('/production/status');
export const getPassport=()=>api.get('/production/passport');
