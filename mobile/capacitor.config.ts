import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'com.verix.network',
  appName: 'VERIX',
  webDir: '../frontend/dist',
  server: { androidScheme: 'https' }
};
export default config;
