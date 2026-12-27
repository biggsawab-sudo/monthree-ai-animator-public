# Monthree AI Animator 🎬

Studio web privé/public de création d'animations IA 2D/3D, de personnages et de scènes, avec storyboard et vidéos verticales ou horizontales.

## Installer comme application

Monthree est configuré comme une Progressive Web App (PWA). Après déploiement du site en HTTPS :
- Sur Android, ouvrir le site dans Chrome, puis choisir **Installer l'application** ou **Ajouter à l'écran d'accueil** dans le menu du navigateur.
- Sur ordinateur, utiliser l'icône d'installation affichée par le navigateur si disponible.
- Sur iPhone, ouvrir dans Safari puis choisir **Partager → Sur l'écran d'accueil**.

La PWA utilise `public/manifest.webmanifest`, son icône `public/monthree-icon.svg` et un service worker `public/sw.js`. Le cache hors ligne est une base de navigation légère : les pages de génération et les fonctions serveur nécessitent une connexion Internet.

## Fonctionnalités du studio
- Prompt texte et image de référence pour préparer des scènes animées
- Bibliothèque prévue de personnages et décors avec continuité visuelle
- Storyboard multi-scènes, dialogues et réglages caméra
- Prévisualisation et export MP4 à construire au fil des étapes

## Moteur IA
Le backend Next.js contient une intégration fal.ai Wan 2.7 :
- `POST /api/generate` soumet une génération vidéo (texte ou image)
- `GET /api/generate/{requestId}` suit l'état du job et récupère le résultat
- La clé API est gérée côté serveur via `FAL_KEY`

Les générations fal.ai sont facturées à l'usage et peuvent nécessiter un budget GPU. Ne jamais publier de clé API ni de variable `NEXT_PUBLIC_FAL_KEY`.

## Démarrer en local
```bash
npm install
cp .env.example .env.local
# Renseigner FAL_KEY dans .env.local si l'API fal.ai est utilisée
npm run dev
```
Puis ouvrir http://localhost:3000.

## Sécurité et coûts
Avant une mise en production publique, prévoir authentification, quotas/crédits, historique persistant, stockage durable des vidéos, limites d'abus et éventuellement paiements. Le moteur open source auto-hébergé sera une étape distincte pour réduire la dépendance aux API facturées.

## Stack
Next.js App Router, React, TypeScript, fal.ai Queue API (Wan 2.7).
