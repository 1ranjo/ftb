# FileToolbox

**Utilisable hors ligne après le premier chargement.  
100 % gratuit. 0 fichier collecté ou stocké. 0 compte. 0 traceur. 0 pub.**

FileToolbox est une application web installable (PWA) permettant de convertir, compresser et nettoyer des fichiers directement dans le navigateur.

Sans abonnement, sans compte, sans collecte de données. Tous les traitements sont effectués localement, grâce à WebAssembly.

Compatible avec **iPhone et Windows**, avec possibilité d'utilisation hors ligne après le premier chargement.

## Utilisation

[**Accéder à FileToolbox**](https://1ranjo.github.io/ftb/)

Ouvrir l'application et lancer le traitement des fichiers. C’est tout. 

## Fonctionnalités

| Type | Fonctionnalités |
|---|---|
| **Images** | Conversion JPEG, PNG, WebP et GIF animé, compression et redimensionnement. Rotation, recadrage centré (1:1, 4:3, 16:9…) et dimensions exactes. Lecture des fichiers HEIC, y compris sur Windows |
| **PDF** | Compression des images, fusion de documents et extraction de pages. Gestion des pages avec aperçu (réorganisation, rotation, suppression), filigrane, numéros de page et signature dessinée |
| **Audio** | Conversion MP3, M4A, AAC, OGG, OPUS, FLAC, WAV et AIFF, avec choix du débit. Coupe du début et de la fin avec curseur |
| **Vidéo** | Conversion MP4 (H.264 / H.265), MOV, MKV, WebM, AVI et GIF animé, avec choix de la qualité et de la résolution. Coupe du début et de la fin avec curseur |
| **OCR** | Extraction du texte d'images et de PDF scannés (français et anglais), en texte brut ou en PDF recherchable |

Pour chaque type de fichier :

- Suppression des métadonnées (GPS, date, appareil, logiciel)
- Conservation du format original
- Conservation du débit original pour l'audio
- Estimation du poids final avant traitement
- Taille cible en Ko ou Mo, avec réglage automatique de la qualité ou du débit
- Inspecteur de métadonnées : affichage des données trouvées (GPS, date, appareil…) dès l'ajout d'un fichier, avec les données sensibles signalées
- Progression avec temps restant estimé, et annulation possible d'un traitement en cours
- Enregistrement groupé des résultats (ZIP sur ordinateur, partage groupé sur iPhone)
- Avertissement avant le traitement d'un fichier volumineux

Interface :

- Français et anglais (détection automatique, bouton FR / EN)
- Mode nuit automatique ou manuel

## Confidentialité

**Aucun fichier envoyé. Aucun serveur de traitement. Aucune collecte de données.**

FileToolbox privilégie le traitement local et la confidentialité.

- Traitement directement dans le navigateur grâce à WebAssembly
- Aucun transfert de fichier vers un serveur
- Aucun compte nécessaire
- Aucun traceur ni outil d'analyse d'audience
- Aucune requête vers un service externe pour le traitement des fichiers
- Aucun stockage des fichiers traités

Conservation locale limitée aux ressources nécessaires au fonctionnement hors ligne et au choix du thème et de la langue.

**Confidentialité par conception. Aucun intermédiaire. Aucun fichier exposé à un service tiers.**

## Gratuité et indépendance

**Gratuit, sans abonnement et sans fonctionnalités payantes.**

- Aucun paiement
- Aucun crédit à acheter
- Aucun compte premium
- Aucun service distant nécessaire au traitement

Traitement directement sur l'appareil, sans dépendance à une plateforme de conversion en ligne.

## Fonctionnement hors ligne

Mise en cache des ressources de l'application grâce à un Service Worker.

Après le premier chargement, possibilité d'utiliser FileToolbox sans connexion Internet.

Téléchargement initial du moteur audio et vidéo (environ 32 Mo) nécessaire avant la première conversion de ces formats.

Téléchargement initial du moteur OCR et des langues (environ 8 Mo) nécessaire avant la première extraction de texte.

## Limites connues

- **Vidéo sur iPhone :** traitement lent et risque de plantage avec les fichiers volumineux, notamment au-delà d'environ 300 Mo. Maintien de l'écran allumé recommandé.
- **H.265 et WebM :** conversions particulièrement longues. Utilisation sur ordinateur préférable.
- **Compression PDF :** recompression limitée aux images JPEG intégrées. PDF protégés par mot de passe non pris en charge.
- **Métadonnées des images :** conservation possible uniquement lors d'une conversion JPEG vers JPEG. Inspecteur limité aux JPEG pour les images.
- **Estimation du poids :** généralement fiable pour les images, PDF et audio. Estimation vidéo approximative, avec une variation possible d'environ 40 %.
- **Recadrage :** centré sur un ratio, sans recadrage manuel.
- **Signature dessinée :** sans valeur de signature électronique certifiée.
- **OCR :** résultat dépendant de la netteté et de l'éclairage du document.

## Technologies

- [ffmpeg.wasm](https://github.com/ffmpegwasm/ffmpeg.wasm) — traitement audio et vidéo dans le navigateur.
- [pdf-lib](https://github.com/Hopding/pdf-lib) — manipulation des fichiers PDF.
- [pdf.js](https://github.com/mozilla/pdf.js) — aperçu des pages PDF et lecture des PDF scannés pour l'OCR.
- [Tesseract.js](https://github.com/naptha/tesseract.js) — reconnaissance de texte (OCR) dans le navigateur.
- [heic2any](https://github.com/alexcorvi/heic2any) — lecture des images HEIC lorsque le navigateur ne les prend pas en charge.
- Canvas — traitement des images.
- Service Worker — fonctionnement hors ligne.
- Web Share API — partage des fichiers.
- Wake Lock API — maintien de l'écran actif pendant certains traitements.

## Crédits et licences

Libre d'utilisation, de modification et de partage, sauf pour fournir un produit ou service
concurrent de FileToolbox ([PolyForm Shield 1.0.0](https://polyformproject.org/licenses/shield/1.0.0)).
Pour tout autre cas, ouvre une issue pour me contacter.
Les composants tiers (ffmpeg.wasm sous GPL, pdf-lib et heic2any sous MIT, pdf.js et Tesseract.js sous Apache 2.0) gardent leur propre licence.

- [ffmpeg.wasm](https://github.com/ffmpegwasm/ffmpeg.wasm) — `@ffmpeg/ffmpeg` 0.12.10 et `@ffmpeg/core` 0.12.6.
- [pdf-lib](https://github.com/Hopding/pdf-lib) 1.17.1 — licence MIT.
- [pdf.js](https://github.com/mozilla/pdf.js) 3.11.174 — licence Apache 2.0.
- [Tesseract.js](https://github.com/naptha/tesseract.js) 5.1.1 et `tesseract.js-core` 5.1.1 — licence Apache 2.0. Données de langue Tesseract (français, anglais).
- [heic2any](https://github.com/alexcorvi/heic2any) 0.0.4 — licence MIT. Embarque libheif, distribuée sous licence LGPL.

Le moteur FFmpeg embarqué comprend des composants distribués sous licence GPL. Respect des licences applicables et des obligations de redistribution nécessaire.
