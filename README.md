# Monthree AI Animator 🎬

Studio web privé pour concevoir des animations IA 2D/3D, créer des scènes et préparer des vidéos verticales ou horizontales.

## Vision
- Prompt texte et image de référence pour préparer des scènes animées
- Bibliothèque de personnages et décors avec continuité visuelle
- Storyboard multi-scènes, dialogues et réglages de caméra
- Prévisualisation, montage et export MP4
- Connecteurs de génération vidéo open source (ex. Wan) à ajouter côté serveur

## Stack initiale
- Next.js App Router + TypeScript
- React et CSS responsive
- API de génération isolée derrière un service backend (à implémenter)

## Démarrer en local
```bash
npm install
npm run dev
```
Puis ouvrir http://localhost:3000.

## État actuel
Première interface de studio et structure du projet. La génération IA réelle nécessite encore l'intégration d'un modèle et d'un service de calcul GPU. Aucun bouton de cette version ne prétend générer une vidéo sans ce backend.

## Sécurité
Ne jamais committer de clés API, tokens ou secrets. Configurer les variables sensibles dans l'environnement de déploiement.
