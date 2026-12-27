# Monthree AI Animator 🎬

Studio web de création d’animations IA 2D/3D, personnages, décors, storyboard multi-scènes, génération vidéo, organisation et assemblage.

## Fonctionnalités
- Génération vidéo IA via fal.ai (clé serveur `FAL_KEY` requise).
- File multi-plans et suivi des jobs.
- Organisateur de clips et export storyboard/EDL.
- **Assemblage MP4 réel** sur l'appareil via FFmpeg WebAssembly : clips locaux, réencodage H.264 720p/30fps, téléchargement final. Première version sans piste audio.
- PWA et préparation Android avec Capacitor.
- Compte Supabase et sauvegarde/restauration cloud manuelle (configuration requise).
- **Abonnements Stripe** : plans, Checkout de paiement récurrent, webhook signé et stockage des statuts dans Supabase (configuration externe et enforcement de quotas encore requis).

## Développement
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copier `.env.example` vers `.env.local` et renseigner les secrets des fournisseurs. Ne jamais commiter les clés.
Voir `docs/MP4-ASSEMBLY.md`, `docs/STRIPE-BILLING.md`, `docs/SUPABASE-CLOUD-SAVE.md`, `docs/DEPLOYMENT.md` et `docs/ANDROID.md`.

Le moteur IA, paiement, cloud et publication nécessitent les comptes/clefs correspondants. Les builds CI valident le code, pas l'activation des services ni la publication d'un APK.
