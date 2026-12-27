# Monthree AI Animator 🎬

Studio web privé/public de création d’animations IA 2D/3D, personnages, décors, storyboard multi-scènes et génération de clips.

## Fonctions
- Projets, personnages et décors, avec bibliothèque locale.
- Storyboard multi-plans et prompt de continuité visuelle.
- Génération texte→vidéo et image→vidéo via fal.ai Wan 2.7, avec suivi d’état.
- File de génération multi-plans : soumission successive, suivi automatique, preview et liens de téléchargement par clip (`/batch-render`).
- Pack de production exportable en JSON/TXT.
- PWA installable et configuration de wrapper Android Capacitor.
- Page de compte et préparation à la sauvegarde cloud Supabase.

## Installation
```bash
npm install
cp .env.example .env.local
# Ajouter FAL_KEY côté serveur si la génération fal.ai est utilisée
npm run dev
```
Ouvrir http://localhost:3000.

## Génération vidéo
Le backend utilise fal.ai Wan 2.7. Les appels de génération sont facturés par le fournisseur et requièrent une clé `FAL_KEY` configurée uniquement côté serveur. Il n’existe pas de génération hébergée gratuite et illimitée garantie.

## Multi-plans
Ouvrir `/batch-render`, renseigner chaque prompt, puis lancer la file. Chaque job est soumis et suivi automatiquement, les clips terminés sont accessibles individuellement. Le montage/assemblage final en MP4 unique, la musique et les transitions restent à réaliser dans une prochaine version.

## Sauvegarde cloud
Consulter `docs/SUPABASE-CLOUD-SAVE.md` et appliquer la migration `supabase/migrations/20261227220000_studio_data.sql`. La sauvegarde cloud n’est pas activée tant que les clés Supabase de l’utilisateur ne sont pas configurées.

## Build & déploiement
```bash
npm run build
```
Déploiement possible sur Vercel ou autre hébergeur Next.js. Voir `docs/DEPLOYMENT.md`. Le site n’est pas automatiquement déployé depuis ce dépôt.

## Application Android
La configuration Capacitor est présente; voir `docs/ANDROID-APP.md`. Une APK signée et testée n’est pas encore fournie.
