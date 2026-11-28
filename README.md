# FileToolbox

### **Utilisable hors ligne après le premier chargement. Gratuit, sans serveur, sans tiers, sans traceur.**

### **Convertis tes fichiers. Pas ta vie privée.**

FileToolbox est une application web installable (PWA) qui permet de convertir, compresser et nettoyer tes fichiers directement sur ton appareil.

Aucun abonnement, aucun compte, aucune limite imposée par un service distant. Tout le traitement se fait dans ton navigateur, grâce à WebAssembly.

Compatible avec **iPhone et Windows**, FileToolbox reste utilisable sans connexion Internet après son premier chargement.

## Fonctionnalités

| Type | Fonctionnalités |
|---|---|
| **Images** | Conversion JPEG, PNG, WebP et GIF animé, compression et redimensionnement |
| **PDF** | Compression des images, fusion de documents et extraction de pages |
| **Audio** | Conversion MP3, M4A, AAC, OGG, OPUS, FLAC, WAV et AIFF, avec choix du débit |
| **Vidéo** | Conversion MP4 (H.264 / H.265), MOV, MKV, WebM, AVI et GIF animé, avec choix de la qualité et de la résolution |

Pour chaque type de fichier :

- Suppression des métadonnées (GPS, date, appareil, logiciel)
- Option de conservation du format original
- Conservation du débit original pour l'audio
- Estimation du poids final avant le traitement
- Mode nuit automatique ou manuel

## Confidentialité

**Tes fichiers restent sur ton appareil. Ils ne sont jamais envoyés ailleurs.**

FileToolbox a été conçu pour fonctionner sans serveur de traitement et sans service tiers.

- Traitement local dans le navigateur grâce à WebAssembly
- Aucun fichier envoyé sur Internet
- Aucun compte nécessaire
- Aucun traceur ni outil d'analyse d'audience
- Aucune requête vers un service externe pour traiter tes fichiers
- Aucun stockage des fichiers traités

Tes documents, photos, vidéos et fichiers audio restent sous ton contrôle.

Seuls les fichiers nécessaires au fonctionnement hors ligne de l'application et ton choix de thème sont conservés localement.

Pas de collecte de données. Pas de transfert caché. Pas de compte à créer.

## Gratuit et indépendant

FileToolbox est **gratuit et sans abonnement**.

Pas de version premium, pas de crédits à acheter, pas de paiement pour débloquer les fonctionnalités.

Le traitement s'effectue directement sur ton appareil : pas besoin de louer un serveur ou de dépendre d'une plateforme de conversion en ligne.

Tu utilises l'outil, tu traites tes fichiers, c'est tout.

## Fonctionnement hors ligne

Après le premier chargement, l'application met en cache ses fichiers pour rester accessible sans connexion Internet.

Le moteur de traitement audio et vidéo (environ 32 Mo) doit être téléchargé lors de sa première utilisation.

Une fois les ressources nécessaires disponibles, tu peux continuer à utiliser FileToolbox sans réseau.

## Limites connues

- **Vidéo sur iPhone :** le traitement peut être lent et provoquer des plantages avec les fichiers volumineux, notamment au-delà d'environ 500 Mo. Il est recommandé de garder l'écran allumé.
- **H.265 et WebM :** les conversions peuvent être particulièrement longues. Un ordinateur est préférable.
- **Compression PDF :** seules les images JPEG intégrées sont recompressées. Les PDF protégés par mot de passe ne sont pas pris en charge.
- **Métadonnées des images :** leur conservation est possible uniquement lors d'une conversion JPEG vers JPEG.
- **Estimation du poids :** généralement fiable pour les images, PDF et audio. Pour la vidéo, l'estimation reste approximative et peut varier d'environ 40 %.

## Technologies

- [ffmpeg.wasm](https://github.com/ffmpegwasm/ffmpeg.wasm) — traitement audio et vidéo dans le navigateur.
- [pdf-lib](https://github.com/Hopding/pdf-lib) — manipulation des fichiers PDF.
- Canvas — traitement des images.
- Service Worker — fonctionnement hors ligne.
- Web Share API — partage des fichiers.
- Wake Lock API — maintien de l'écran actif pendant certains traitements.

## Crédits et licences

- [ffmpeg.wasm](https://github.com/ffmpegwasm/ffmpeg.wasm) — `@ffmpeg/ffmpeg` 0.12.10 et `@ffmpeg/core` 0.12.6.
- [pdf-lib](https://github.com/Hopding/pdf-lib) 1.17.1 — licence MIT.

Le moteur FFmpeg embarqué comprend des composants distribués sous licence GPL. Toute redistribution doit respecter les licences applicables et les obligations associées.
