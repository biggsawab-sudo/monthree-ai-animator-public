# Monthree AI Animator 🎬

Studio web privé/public de création d’animations IA 2D/3D, personnages, décors, storyboard multi-scènes, génération vidéo, organisation et assemblage.

## Outils
- Génération vidéo IA via fal.ai (clé serveur `FAL_KEY` requise).
- File multi-plans et suivi des jobs.
- Organisateur de clips et export storyboard/EDL.
- **Assemblage MP4 réel** sur l'appareil via FFmpeg WebAssembly : page `/mp4-studio`, clips locaux, réencodage H.264 720p/30fps, téléchargement final. Cette première version n'inclut pas l'audio des clips.
- PWA et préparation Android avec Capacitor.
- Compte Supabase et sauvegarde/restauration cloud manuelle (configuration requise).
- Page abonnements / Checkout Stripe en préparation de configuration.

## Développement
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copier `.env.example` vers `.env.local` et remplir uniquement les secrets des fournisseurs réellement connectés. Ne jamais commiter les clés.

Voir `docs/MP4-ASSEMBLY.md`, `docs/SUPABASE-CLOUD-SAVE.md`, `docs/DEPLOYMENT.md` et `docs/ANDROID.md`.

Le moteur de génération, le paiement, la sauvegarde cloud et la publication nécessitent les comptes/clefs fournisseurs correspondants. Les builds GitHub valident le code mais ne signifient pas qu'un site ou APK a été publié.
