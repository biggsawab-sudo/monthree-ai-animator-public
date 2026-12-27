# Monthree Android app

Monthree uses a Capacitor Android WebView wrapper that loads the hosted Next.js site. This keeps the server-side fal.ai, Supabase and Stripe routes available inside the app. It is not a fully offline native rendering app.

## Build debug APK through GitHub Actions
1. Deploy the Next.js site to HTTPS (see `docs/DEPLOYMENT.md`).
2. In GitHub repository Settings → Secrets and variables → Actions, add secret `MONTHREE_APP_URL` containing the live HTTPS origin, e.g. `https://your-domain.example`.
3. Run workflow **Monthree Android APK** in Actions or push an app change.
4. Download artifact `monthree-ai-animator-debug-apk` from a successful run. It is a debug/test APK, not Play Store signed.

## Local build
Install Node 22, Java 21 and Android SDK. Set `MONTHREE_APP_URL` to the deployed site, then:
```bash
npm install
npx cap add android
npx cap sync android
npx cap open android
```
Build and sign a release in Android Studio after configuring the app signing key. Keep keystore/passwords out of GitHub source.

The app needs network access and an accessible web deployment; the local static public folder is only a bootstrap fallback.
