# Monthree AI Animator ✨

Studio web privé/public de création d'animations IA 2D/3D, de personnages et de scènes, avec storyboard et vidéos verticales ou horizontales.

## Fonctionnalités du studio
- Prompt texte et image de référence pour préparer des scènes animées
- Bibliothèque prévue de personnages et décors avec continuité visuelle
- Storyboard multi-scènes, dialogues et réglages caméra
- Prévisualisation et export MP4 à construire au fil des étapes

## Premier moteur IA connecté
Le backend Next.js contient maintenant une intégration fal.ai Wan 2.7 :
- `POST /api/generate` soumet une génération vidéo (texte ou image)
- `GET /api/generate/{requestId}` suit l'état du job et récupère le résultat terminé
- Clé API gardée côté serveur via `FAL_KEY`

Voir [docs/AI-ENGINE.md](docs/AI-ENGINE.md) pour les instructions de configuration et les limites actuelles.

## Démarrer en local
```bash
npm install
cp .env.example .env.local
# Renseigner FAL_KEY dans .env.local
npm run dev
```
Puis ouvrir http://localhost:3000.

## Sécurité et coûts
Ne jamais publier de clé API ni utiliser `NEXT_PUBLIC_FAL_KEY`. Les générations fal.ai sont facturées à l'usage et peuvent nécessiter un budget GPU. Avant une mise en production publique, il faut ajouter authentification, quotas/crédits, limitation de débit, historique persistant et stockage durable des vidéos.

## Stack
Next.js App Router, React, TypeScript, fal.ai Queue API (Wan 2.7).
