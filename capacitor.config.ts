import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.monthree.ai.animator',
  appName: 'Monthree AI Animator',
  webDir: 'public',
  server: process.env.MONTHREE_APP_URL
    ? { url: process.env.MONTHREE_APP_URL, cleartext: false }
    : undefined,
  android: { allowMixedContent: false },
};
export default config;
