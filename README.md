# Monthree AI Animator 🎬

Studio web privé/public de création d'animations IA 2D/3D, de personnages et de scènes, avec storyboard et vidéos verticales ou horizontales.

## Installer comme application

Monthree est configuré comme une Progressive Web App (PWA). Après déploiement du site en HTTPS :
- Android : ouvrir le site dans Chrome puis choisir **Installer l'application** ou **Ajouter à l'écran d'accueil**.
- Ordinateur : utiliser l'icône d'installation du navigateur si disponible.
- iPhone : ouvrir dans Safari puis **Partager → Sur l'écran d'accueil**.

La PWA fournit un shell et une navigation hors ligne limitée. Les pages de génération et les fonctions serveur nécessitent Internet.

## Fonctionnalités du studio
- Prompts vidéo à partir de texte ou image
- Bibliothèque de personnages et décors avec continuité visuelle
- Storyboard multi-scènes, dialogues, durée et cadrage
- Prévisualisation et suivi de génération
- Génération via fal.ai Wan 2.7

## Moteur vidéo

Le backend Next.js contient une intégration fal.ai Wan 2.7 :
- `POST /api/generate` soumet une génération vidéo (texte ou image)
- `GET /api/generate/{requestId}` suit le job et récupère le résultat
- La clé est gardée côté serveur dans `FAL_KEY`

Les générations fal.ai sont facturées à l'usage et peuvent nécessiter un budget. Ne publiez jamais de clé API.

## Sauvegarde cloud — base prête

Le studio utilise actuellement le stockage local du navigateur. Une migration Supabase sécurisée et son guide de configuration sont disponibles :
- SQL : `supabase/migrations/20261227220000_studio_data.sql`
- Guide : `docs/SUPABASE-CLOUD-SAVE.md`

La page `/account` permet désormais l'inscription/connexion et la sauvegarde/restauration cloud manuelle. La migration prépare les données par compte avec Row Level Security (RLS). La synchronisation automatique reste à intégrer.

## Démarrer en local

```bash
npm install
cp .env.example .env.local
# Ajouter FAL_KEY dans .env.local si fal.ai est utilisé
npm run dev
```

Puis ouvrir http://localhost:3000.

## Documentation
- [Moteur IA](docs/AI-ENGINE.md)
- [Déploiement](docs/DEPLOYMENT.md)
- [Application Android](docs/ANDROID-APP.md)
- [Sauvegarde cloud Supabase](docs/SUPABASE-CLOUD-SAVE.md)
