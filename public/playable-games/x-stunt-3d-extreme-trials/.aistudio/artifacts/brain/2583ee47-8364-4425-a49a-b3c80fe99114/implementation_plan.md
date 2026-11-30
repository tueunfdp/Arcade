# X-STUNT 3D : EXTREME TRIALS — Plan d'Implémentation

Ce document présente l'architecture technique, le design 3D et les boucles de gameplay de **X-STUNT 3D : EXTREME TRIALS**, un jeu de moto cascadeur 2.5D nerveux et complet développé dans un fichier unique `index.html` sans dépendances locales externes ni assets tiers.

## User Review & Critical Decisions

> [!IMPORTANT]
> Les choix structurants ci-dessous intègrent vos réponses de la phase de clarification et serviront de référence directe pour l'implémentation.

- **Direction Visuelle 3D (Confirmée)** : Style réaliste tout-terrain avec éclairage contrasté (matériaux PBR `MeshStandardMaterial` / `MeshPhysicalMaterial`, textures procédurales de roche, métal, bois et pneus générées sur Canvas, environnement IBL `RoomEnvironment`, lumière directionnelle clé avec ombres douces et brouillard atmosphérique adapté à chaque biome).
- **Gestion des Crashs & Checkpoints (Confirmée)** : Menu de crash interactif à l'impact offrant trois choix explicites : *Reprendre au Checkpoint*, *Bouclier / Respawn Sans Pénalité [Pub]*, ou *Recommencer le Niveau*.
- **Intégration AdSense H5 (Confirmée)** : Hooks vides et documentés (`onLevelComplete`, `onCrash`, `showRewardedAd`) couplés en mode test à un aperçu publicitaire simulé de 3 secondes avant l'attribution des récompenses (*Bouclier* et *Pièces x2*).
- **Contraintes Techniques & Packaging** : Code 100 % autonome dans `index.html` utilisant `<script type="importmap">` pour Three.js (`0.172.0`) et import ESM pour Matter.js (`0.20.0`), tout en restant directement compatible avec le serveur de prévisualisation et le build du projet.

---

## 1. Overview & Core Concept

- **Ce que fait le jeu** : Un jeu de trial extrême et de cascades en 2.5D où le joueur pilote une moto tout-terrain à travers 15 pistes piégées réparties dans 3 biomes 3D, enchaîne les Backflips/Frontflips et Wheelies pour gagner du temps, du Nitro et des pièces, puis améliore son parc de 4 motos dans le Garage.
- **Public cible** : Joueurs sur ordinateur (clavier AZERTY & QWERTY) et mobile/tablette (contrôles multi-touch simultanés).
- **Proposition de valeur** : Une physique 2D à double sous-pas ultra réactive (120 Hz) synchronisée avec un rendu 3D PBR immersif, une caméra dynamique à compensation de vitesse/altitude, un audio synthétique temps réel et une boucle de progression complète (étoiles, chronos au centième, garage et améliorations).

---

## 2. User Experience & Visual Design

### Parcours Utilisateur Clés

1. **Écran Titre Cinématique** : Le moteur 3D tourne dès l'ouverture avec une caméra panoramique qui orbite doucement autour de la moto sélectionnée exposée sur une rampe tout-terrain éclairée. L'interface affiche un titre vectoriel SVG personnalisé, le bouton principal **JOUER** (`Entrée` / `Espace`), l'accès au **GARAGE**, la sélection rapide des **15 NIVEAUX**, le bouton **Muet Audio** et une ligne d'aide discrète.
2. **Sélection de Niveau & Campagne (3 Biomes × 5 Niveaux)** : Grille claire affichant chaque biome, les étoiles obtenues (1 à 3), le meilleur chrono et le déblocage progressif (avec le niveau 1 jouable immédiatement).
3. **Gameplay & HUD Haute Lisibilité (>85 % du champ libre)** :
   - **Haut gauche** : Niveau actif, compteur de Flips, pièces récoltées en course et statut du Bouclier.
   - **Haut centre** : Chrono précis au centième (`00.00s`), jauge de progression du niveau (départ → drapeau d'arrivée) et indicateurs d'étoiles cibles.
   - **Haut droite** : Jauge de Nitro segmentée, bouton Pause (`Échap`), Recommencer (`R`) et Audio.
   - **Centre libre** : Textes flottants éphémères (`"BACKFLIP -0.5s !"`, `"WHEELIE +PIÈCES"`) lors des figures.
   - **Bas (Mobile / Tactile)** : Boutons multi-touch basés sur `PointerEvents` (`pointerId`) — à gauche `⟲ Backflip` / `⟳ Frontflip`, à droite `Frein`, `Gaz` et `🔥 Nitro`.
4. **Menu de Crash** : En cas d'impact de la tête du pilote ou de piège mortel, la moto et le pilote se disloquent en pièces physiques 3D avec explosion de particules et secousse de caméra. Après 0.8s d'animation d'impact, la modale propose *Reprendre au Checkpoint*, *Bouclier / Respawn Sans Pénalité [Pub]* (aperçu pub 3s) ou *Recommencer*.
5. **Écran de Victoire & Garage** : Attribution de 1 à 3 étoiles selon le chrono net (après bonus `-0.5s` par flip), récapitulatif des pièces gagnées, option *Doubler les Pièces [Pub]* (aperçu pub 3s déclenchant le hook), *Niveau Suivant* et accès direct au *Garage* pour acheter les 3 autres motos ou monter les 4 caractéristiques sur 5 paliers.

### Identité Visuelle & Matériaux

- **Direction** : Réaliste tout-terrain à fort contraste — textures procédurales Canvas (`SRGBColorSpace` + filtrage anisotrope maximal) pour le grain de roche volcanique, les planches de bois usées, le béton industriel, l'acier brossé, les bandes de danger jaune/noir et les sculptures de pneus.
- **Éclairage par Biome** :
  - *Canyon Volcanique (Niv. 1–5)* : Lumière solaire rasante ambrée, hémisphère chaud/ocres, brouillard poussiéreux rouge-brun, lueur de lave en contrebas et reliefs rocheux en parallaxe 3D.
  - *Métropole Cyber-Néon (Niv. 6–10)* : Ciel nocturne bleu nuit, projecteurs froids contrastés par des arêtes émissives cyan/magenta et gratte-ciels métalliques en profondeur.
  - *Complexe Industriel (Niv. 11–15)* : Lumière de chantier crue, charpentes métalliques sombres, projecteurs volumétriques et tapis roulants/pistons mécaniques.
- **Typographie & Ergonomie HUD** : Titres sportifs condensés et chiffres en `tabular-nums` sur panneaux sombres semi-opaques sans `backdrop-filter` sur le canvas WebGL (garantissant la fluidité même en rendu logiciel).

---

## 3. Key Product Decisions & Trade-Offs

- **Simulation Physique Découplée (Matter.js 120 Hz → Three.js 60 Hz)** :
  - *Approche retenue* : Exécuter `Engine.update(engine, 1000 / 120)` deux fois par frame via un pas fixe borné (`dt <= 0.05s`), puis projeter chaque corps 2D vers 3D (`x * SCALE`, `-y * SCALE`, `-angle`).
  - *Pourquoi* : Les suspensions à ressorts, les loopings à grande vitesse et le capteur crânien traversent ou rebondissent de façon erratique à 60 Hz ; le sous-échantillonnage à 120 Hz garantit une stabilité mécanique irréprochable dans les rampes courbes.
- **Assistance Centripète Contrôlée dans les Loopings 360°** :
  - *Approche retenue* : Les loopings sont générés par une chaîne dense de segments tangents à faible friction, doublée d'une force centripète légère appliquée uniquement lorsque la moto dépasse une vitesse seuil dans la zone du looping.
  - *Pourquoi* : Pure gravité + friction Matter.js décrochent trop facilement sur les transitions polyédriques ; cette assistance rend les loopings 360° nerveux, lisibles et fiables sans sacrifier le contrôle du joueur.
- **Audio & Textures 100 % Procéduraux** :
  - *Approche retenue* : Synthèse Web Audio API (oscillateurs modulés pour le régime moteur, bruit filtré pour le Nitro et les explosions, enveloppes percussives pour flips/checkpoints/fanfare) et génération de textures sur `<canvas>` hors écran à l'initialisation.
  - *Pourquoi* : Zéro risque d'erreur réseau 404, chargement instantané en fichier unique `index.html` et réactivité immédiate au régime moteur.
- **Garde WebGL Logiciel (`isSoftwareGl`)** :
  - *Approche retenue* : Détection du renderer GPU au démarrage uniquement pour ajuster pixelRatio, antialiasing, ombres portées et cadence `afterDraw`, sans jamais altérer la géométrie, la physique ou l'interface.
  - *Pourquoi* : Préserve exactement le même rendu artistique et la même jouabilité sur GPU matériel comme sur navigateur sans accélération matérielle.

---

## 4. Technical Architecture & Data Strategy

```
┌─────────────────────────────────────────────────────────────────────────┐
│                          index.html (Standalone)                        │
├───────────────────────────────────┬─────────────────────────────────────┤
│        COUCHE INTERFACE & ÉTATS   │       COUCHE SIMULATION & 3D        │
│                                   │                                     │
│  ┌─────────────────────────────┐  │  ┌───────────────────────────────┐  │
│  │  Store Progression & Save   │  │  │  Boucle Temps Réel (rAF)      │  │
│  │  (localStorage + 4 Motos    │  │  │  • Accumulateur fixe 2×120Hz  │  │
│  │   + 4 Upgrades × 5 Paliers) │  │  │  • Input Clavier & MultiTouch │  │
│  └──────────────┬──────────────┘  │  └──────────────┬────────────────┘  │
│                 │                 │                 ▼                   │
│  ┌──────────────▼──────────────┐  │  ┌───────────────────────────────┐  │
│  │  Écrans & Modales Français  │  │  │  Moteur Physique (Matter.js)  │  │
│  │  • Titre & Sélection Biome  │  │  │  • Châssis + 2 Roues + Ressort│  │
│  │  • HUD Course & Contrôles   │  │  │  • Capteur Tête + Pièges      │  │
│  │  • Modale Crash / Victoire  │  │  │  • Force Centripète Looping   │  │
│  │  • Garage & Aperçu Pub 3s   │  │  └──────────────┬────────────────┘  │
│  └──────────────┬──────────────┘  │                 │ Sync (X, -Y, -θ)  │
│                 │                 │                 ▼                   │
│  ┌──────────────▼──────────────┐  │  ┌───────────────────────────────┐  │
│  │  Hooks AdSense H5 & Audio   │  │  │  Moteur Rendu (Three.js PBR)  │  │
│  │  • onLevelComplete / Crash  │  │  │  • RoomEnvironment + Ombres   │  │
│  │  • Web Audio Synth Engine   │  │  │  • Motos 3D + Pilote Articulé │  │
│  └─────────────────────────────┘  │  │  • Parallaxe 3D & Particules  │  │
│                                   │  └───────────────────────────────┘  │
└───────────────────────────────────┴─────────────────────────────────────┘
```

### Modèle de Données & Persistance (`localStorage`)

- **Profil Joueur** : `coins` (solde), `selectedBikeId` (`dirt`, `sport`, `trial`, `cyber`), `unlockedBikes` (liste), `upgrades` (`engine`, `airControl`, `suspension`, `nitro` de niveau `0` à `5`), `muted` (booléen).
- **Campagne (15 Niveaux)** : Pour chaque niveau `1..15` : `unlocked`, `stars` (`0..3`), `bestTime` (en secondes avec précision au centième).
- **Définition Compacte des 15 Niveaux** : Générateur structuré décrivant par niveau le biome (`volcanic`, `cyber`, `industrial`), les temps cibles (1/2/3 étoiles) et une séquence de modules de piste typés (`flat`, `ramp`, `gap`, `loop`, `bridge`, `tnt`, `saw`, `spikeWheel`, `platform`, `piston`, `turbo`, `fan`, `checkpoint`, `finish`).

### Mapping des Interactions & Transitions d'État

- **Entrées Clavier & Tactile Multi-Touch** : Maintien d'un registre `inputState` (`throttle`, `brake`, `leanBack`, `leanForward`, `nitro`) alimenté simultanément par `keydown`/`keyup` (AZERTY + QWERTY) et par une `Map<pointerId, action>` sur les boutons tactiles, avec remise à zéro automatique sur `window.blur`.
- **Détection des Figures & Bonus** :
  - Suivi de l'angle cumulé du châssis pendant les phases sans contact au sol (`airborne`) : tout franchissement de `±2π` radians valide un **Backflip** ou **Frontflip**, retire `0.50s` au chrono affiché/net, recharge `+30 %` de jauge Nitro, déclenche le tintement audio et affiche le texte flottant.
  - Suivi du contact exclusif de la roue arrière au sol (`wheelie`) : incrémente une jauge de combo et crédite des pièces bonus en continu.
- **Cycle de Vie d'un Crash & Récompenses** :
  - Collision du capteur tête ou contact piège létal → arrêt du chrono, déclenchement des fragments physiques 3D du pilote et des roues + explosion de particules + onde de choc caméra → appel à `onCrash(level)` → affichage du Menu de Crash après un bref délai.
  - Clic sur *Bouclier / Respawn Sans Pénalité [Pub]* → lancement de la modale de prévisualisation AdSense H5 (3 secondes) → exécution du callback récompensé permettant de reprendre au dernier checkpoint sans pénalité de temps ou avec bouclier actif pour la section suivante.
  - Passage de la ligne d'arrivée → arrêt du chrono, calcul des étoiles et pièces, sauvegarde `localStorage`, appel à `onLevelComplete(level, stars, time)`, affichage de l'écran Victoire avec option *Doubler les Pièces [Pub]*.
