# Déployer Monthree AI Animator

## 1. Publier le studio web sur Vercel

1. Connectez-vous à [Vercel](https://vercel.com/) avec GitHub.
2. Choisissez **Add New → Project**, puis importez `biggsawab-sudo/monthree-ai-animator-public`.
3. Gardez la racine du projet à la racine du dépôt et laissez Vercel détecter **Next.js**.
4. Dans **Settings → Environment Variables**, ajoutez `FAL_KEY` avec votre clé privée fal.ai. Ne mettez jamais cette clé dans le code client ni dans une variable préfixée `NEXT_PUBLIC_`.
5. Lancez le déploiement. Vercel déploiera ensuite les commits poussés sur la branche configurée.

Le studio utilise des routes API Next.js côté serveur pour soumettre et suivre les rendus. Il doit donc être déployé comme application Next.js, pas exporté comme simple site HTML statique.

## 2. Tester le studio

- Ouvrez l'URL HTTPS Vercel et vérifiez les pages du studio.
- Essayez une génération courte avec un prompt simple.
- En cas d'erreur API, vérifiez que `FAL_KEY` est renseignée dans le bon environnement Vercel et consultez les logs du déploiement.
- Les générations via fal.ai peuvent entraîner des frais selon le modèle et l'usage. Ce déploiement ne rend pas la génération gratuite ou illimitée.

## 3. Installer sur Android comme PWA

1. Ouvrez l'URL HTTPS dans Chrome sur Android.
2. Ouvrez le menu du navigateur et choisissez **Installer l'application** ou **Ajouter à l'écran d'accueil**.
3. Lancez Monthree depuis son icône.

La PWA donne une expérience installée, mais les rendus et les API nécessitent Internet.

## 4. Préparer le wrapper Android Capacitor

Après avoir obtenu une URL de production stable :

1. Dans un environnement avec Node.js et Android Studio, clonez le dépôt et lancez `npm install`.
2. Définissez `MONTHREE_APP_URL` avec l'URL HTTPS du studio dans l'environnement de build.
3. Lancez `npx cap add android` (une seule fois), puis `npm run cap:sync` et `npm run cap:android`.
4. Dans Android Studio, construisez et signez l'APK ou l'AAB.

Le dépôt contient la configuration Capacitor et les instructions, mais le dossier Android natif et l'APK ne sont pas encore générés. Il faut un environnement de build Android pour les créer et les tester.

## 5. Avant une ouverture au public

Prévoir l'authentification, les quotas/abonnements, la persistance des projets et rendus, la protection contre les abus, la gestion des erreurs et un stockage durable des vidéos. Ne jamais exposer les clés du fournisseur dans le navigateur.
