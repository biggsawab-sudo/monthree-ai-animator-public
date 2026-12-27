# Monthree Android App — Capacitor preparation

Monthree's current Next.js app includes server-side API routes for video generation. It cannot be bundled as a fully offline static app without first moving those routes to a hosted backend. The current Android plan is a Capacitor native shell that loads the secure HTTPS deployment while reusing the web app.

## Setup after deployment

1. Install Node.js LTS and Android Studio on a computer.
2. Run `npm install`.
3. Set `MONTHREE_APP_URL` to the real HTTPS deployment URL (do not use a guessed URL).
4. Run `npx cap add android` once to generate the native Android project.
5. Run `npm run cap:sync` and `npm run cap:android`.
6. In Android Studio, test on a device/emulator, then build a signed APK/AAB for distribution.

The Android project generation and device build have not yet been run in this repository. Video generation, login, saved projects and API access still require the deployed backend and network connection. Keep FAL_KEY and all other API secrets on the server, never in the Android bundle.

## Next production steps

- Deploy Next.js to a stable HTTPS domain.
- Configure `MONTHREE_APP_URL` and initialize the Capacitor Android project.
- Add authentication and durable user/project storage.
- Replace the paid generation API with a self-hosted open model when GPU hosting is available.
- Add app-store privacy policy, permissions review and signed release builds.
