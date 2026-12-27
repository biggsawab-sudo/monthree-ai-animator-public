import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.monthree.ai.animator',
  appName: 'Monthree AI Animator',
  // Monthree uses Next.js server routes for video generation. Once deployed,
  // set MONTHREE_APP_URL to the HTTPS deployment URL and use it as server.url
  // for the hosted-web app wrapper. Do not bundle API secrets into the app.
  server: process.env.MONTHREE_APP_URL
    ? { url: process.env.MONTHREE_APP_URL, cleartext: false }
    : undefined,
  android: {
    allowMixedContent: false,
  },
};

export default config;
