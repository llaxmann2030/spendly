import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.spendly.expenses',
  appName: 'Spendly',
  webDir: 'dist',
  android: {
    allowMixedContent: false,
    backgroundColor: '#F4F6F9',
  },
};

export default config;
