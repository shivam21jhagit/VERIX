import api from './api';
export const getAnalytics=()=>api.get('/analytics/overview');
export const getOrganization=()=>api.get('/organizations/mine');
export const createOrganization=(data)=>api.post('/organizations',data);
export const getTemplates=()=>api.get('/organizations/templates');
export const createTemplate=(data)=>api.post('/organizations/templates',data);
export const getApiKeys=()=>api.get('/organizations/api-keys');
export const createApiKey=(data)=>api.post('/organizations/api-keys',data);
