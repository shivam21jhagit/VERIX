import api from './api';

export const walletApi = {
  profile: () => api.get('/profile'),
  createChallenge: (address) => api.post('/did/challenge', { address }),
  verifyChallenge: (payload) => api.post('/did/verify', payload),
};
