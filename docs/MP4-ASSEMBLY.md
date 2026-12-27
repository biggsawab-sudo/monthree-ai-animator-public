# Assemblage MP4 Monthree

La page `/mp4-studio` assemble des clips vidéo locaux en un fichier MP4 réellement encodé par FFmpeg WebAssembly.

- Import multiple et ordre du fichier conservé.
- Conversion de chaque séquence vers une sortie homogène 1280×720, 30 fps, H.264.
- Export téléchargeable `monthree-final.mp4`.
- Traitement local dans le navigateur, aucun upload vers Monthree.
- Limite de confort annoncée : 600 Mo total, selon la mémoire de l'appareil.
- La première version ne conserve pas l'audio d'origine (concaténation vidéo uniquement).
- Le cœur FFmpeg est chargé depuis jsDelivr; une connexion internet est requise au premier chargement.
- Pour les montages longs/lourds et les exports avec son, prévoir un service FFmpeg serveur (Docker, stockage temporaire, file de jobs et quotas) plutôt qu'une fonction serverless Vercel.

## Dépannage
Si le moteur échoue sur un mobile ou un gros fichier, réduire la taille/quantité des clips ou effectuer le montage sur un ordinateur. Les vidéos téléchargées depuis une API peuvent être importées localement depuis l'appareil.
