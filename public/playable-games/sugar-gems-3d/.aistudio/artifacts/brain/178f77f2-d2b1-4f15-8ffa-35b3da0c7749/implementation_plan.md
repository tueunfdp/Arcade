# SUGAR GEMS 3D : PUZZLE SUCRÉ — Plan d'Implémentation

Un jeu de Match-3 en 3D WebGL complet, fluide et 100 % autonome dans un unique fichier HTML5 (`index.html`), combinant des gemmes sucrées composites en Three.js, une campagne de 50 niveaux sur carte sinueuse, des pièces spéciales spectaculaires, une synthèse audio Web Audio API et des hooks de monétisation AdSense H5 prêts à l'emploi.

## User Review & Critical Decisions

> [!IMPORTANT] Toutes les préférences clés ont été confirmées lors de la phase de clarification et sont intégrées ci-dessous.

- **Ambiance visuelle confirmée** : Ciel pastel doux (dégradé céleste aquarelle) avec nuages 3D brillants dérivant lentement, éclairage studio PBR chaleureux et particules sucrées flottantes.
- **Accueil et progression confirmés** : Écran titre 3D animé au lancement, suivi d'une carte sinueuse interactive des 50 niveaux (système de 1 à 3 étoiles, objectifs variés et obstacles progressifs).
- **Architecture confirmée** : Jeu 100 % autonome dans un seul fichier `index.html` utilisant un `<script type="importmap">` vers `three@0.172.0` sur jsDelivr, sans aucun asset externe ni dépendance serveur.

---

## 1. Vue d'Ensemble & Concept

- **Ce que fait l'application** : Offre une expérience complète de puzzle Match-3 en 3D temps réel à 60 FPS jouable sur PC (souris/clavier) et Mobile (tactile portrait/paysage) directement depuis `index.html`.
- **Public cible** : Joueurs casual et amateurs de puzzles Match-3 recherchant un game feel immédiat, des retours visuels/sonores gratifiants et une progression longue durée (3h+ de jeu).
- **Valeur clé** : Zéro temps de chargement d'assets (géométries, matériaux, textures canvas et sons générés procéduralement), contrôles hybrides glisser/double-clic ultra réactifs et sauvegarde locale persistante.

---

## 2. Expérience Utilisateur & Design Visuel

### Parcours Utilisateur
1. **Écran Titre 3D Animé** : La scène 3D tourne déjà en arrière-plan (plateau flottant dans le ciel pastel, nuages doux et gemmes en rotation lente). Un verrouillage typographique sucré centré présente le titre *SUGAR GEMS 3D : PUZZLE SUCRÉ*, un bouton principal **JOUER** (ou touche `Entrée`/`Espace`) et une ligne d'astuce discrète (`Glisser ou cliquer-cliquer pour échanger · Échap Pause`).
2. **Carte Sinueuse des 50 Niveaux** : Chemin SVG sinueux traversant 50 nœuds numérotés avec aperçu des étoiles obtenues (0 à 3), palier actuel mis en valeur, solde d'étoiles totales, et accès rapide au stock de Boosters (avec bouton pub récompensée pour gagner un Marteau gratuit).
3. **Écran de Jeu (HUD Non-Occlusif)** :
   - **Bandeau Supérieur Compact** : Numéro de niveau, barre de score + progression vers les 3 étoiles (`tabular-nums`), compteur de coups restants et icônes d'objectifs restants (couleurs à collecter, glaces, caisses). Boutons discrets Pause et Mute.
   - **Zone Centrale (≥ 85 % libre)** : Le plateau 3D 8×8 incliné à ~20° avec micro-parallaxe au survol, parfaitement cadré en portrait comme en paysage.
   - **Dock Inférieur des Boosters** : 3 boutons ergonomiques (**Marteau**, **Mélange**, **+5 Coups**) affichant leur stock avec indicateur d'activation clair (sans `backdrop-filter` sur le canvas WebGL pour garantir la fluidité).
4. **Écrans de Fin & Continuité** :
   - *Victoire* : Animation d'étoiles gagnées, score final, appel au hook `onLevelComplete(level, stars)`, boutons **Niveau Suivant** et **Carte**.
   - *Plus de coups !* : Appel au hook `onOutOfMoves(level)` avec proposition **"Continuer : +5 Coups [Pub Récompensée]"**, utilisation d'un booster +5 Coups en stock, ou **Réessayer**.

### Identité Visuelle & Thème
- **Palette Pastel & Sucrée** : Fond dégradé ciel lavande/pêche/azur doux (`#ffeef8` -> `#dff4ff`), plateau crème nacré et bordures dorées/rose bonbon, contrastant fortement avec les 6 gemmes saturées pour une lisibilité instantanée.
- **Éclairage & Matériaux PBR** : Environnement studio généré par `RoomEnvironment` + `PMREMGenerator`, lumière directionnelle chaude avec ombres douces, `HemisphereLight` ciel/sol fraîche, brouillard assorti à l'horizon et matériaux `MeshPhysicalMaterial` / `MeshStandardMaterial` à faible rugosité avec reflets brillants (`clearcoat`).
- **Les 6 Gemmes 3D Composites** :
  1. **Rubis Fraise** (Rouge vif `#ff2e54`) : Diamant octaédrique taillé avec couronne dorée supérieure.
  2. **Citron Étoile** (Jaune or `#ffd21f`) : Prisme étoilé extrudé biseauté avec cœur brillant.
  3. **Menthe Cube** (Vert menthe `#22e58b`) : Cube arrondi biseauté cerclé d'un ruban de sucre givré.
  4. **Myrtille Sphère** (Bleu saphir `#2d7dff`) : Sphère nacrée entourée d'un anneau orbital incliné.
  5. **Raisin Donut** (Violet `#a84dff`) : Tore glacé avec collier de perles sucrées.
  6. **Orange Cristal** (Orange `#ff7b1c`) : Dodécaèdre facetté avec noyau cristallin contrasté.

### Retours & Animations (Game Feel)
- Échanges interpolés par easing fluide (retour élastique si aucun match n'est formé).
- Gravité progressive avec rebond à l'atterrissage.
- Particules 3D colorées en rafale + rayons laser 3D (Bonbon Rayé / Sphère Arc-en-Ciel) + ondes de choc (Bombe Sucrée).
- Micro-tremblement de caméra proportionnel à la taille des combos.
- Textes flottants 2D dynamiques (`"SUCRÉ !"`, `"COMBO x3 !"`, `"INCROYABLE !"`, `"MÉLANGE !"`).
- Indice automatique après 4 secondes d'inactivité (deux pièces échangeables pulsent doucement).

---

## 3. Décisions Clés & Compromis Techniques

- **Autonomie totale dans `index.html` + Compatibilité Vite**
  - *Approche retenue* : Tout le CSS, le HTML de l'interface française, l'`importmap` jsDelivr (`three@0.172.0`) et le module JavaScript ES6 structuré en classes/sections modulaires vivent dans `index.html`.
  - *Pourquoi* : Répond exactement à l'exigence d'un unique fichier portable ouvrable directement ou servi par le serveur Vite existant (`vite build` conserve `index.html` comme point d'entrée).
- **Contrôles Raycaster Sans `OrbitControls`**
  - *Approche retenue* : Gestionnaire d'événements `pointerdown` / `pointermove` / `pointerup` unifié PC & Tactile sur un plan/maillage proxy par case, supportant le glisser directionnel (seuil en pixels) ET le clic-clic / double tap.
  - *Pourquoi* : Évite tout conflit entre rotation de caméra et glissement des bonbons tout en gardant une légère parallaxe de caméra agréable.
- **Détection Software WebGL (`isSoftwareGl`)**
  - *Approche retenue* : Sondage du renderer WebGL2 au démarrage pour adapter `pixelRatio`, ombres et cadence `afterDraw` sur GPU logiciel (sans modifier les objets, le layout ni la logique).
  - *Pourquoi* : Assure 60 FPS sur matériel GPU et une stabilité parfaite dans les environnements sans accélération matérielle.
- **Persistance Locale (`localStorage`)**
  - *Approche retenue* : Sauvegarde JSON versionnée stockant le niveau max débloqué, les étoiles et meilleurs scores des 50 niveaux, les stocks de boosters et l'état Mute.

---

## 4. Architecture Technique & Stratégie de Données

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         index.html (Autonome)                           │
├─────────────────────────────────┬───────────────────────────────────────┤
│   Moteur 3D & Rendu (Three.js)  │      Interface HUD & Écrans (DOM)     │
│  • Scene (Ciel pastel + Nuages) │  • Écran Titre 3D (Jouer)             │
│  • Caméra 20° responsive + Shake│  • Carte Sinueuse 50 Niveaux (SVG)    │
│  • Studio RoomEnv + 3-Point Rig │  • HUD Jeu (Score, Coups, Objectifs)  │
│  • Plateau 8x8 (Glace, Caisses) │  • Dock Boosters (Marteau/Mél./+5)    │
│  • Fabrique Gemmes & Spéciales  │  • Textes Flottants & Modales Fin     │
│  • Particules 3D & Rayons Laser │  • Hooks AdSense H5 Commentés         │
├─────────────────────────────────┴───────────────────────────────────────┤
│                  Noyau Logique Match-3 & Progression                    │
│  • Machine à États (IDLE -> SWAP -> RESOLVE -> GRAVITY -> REFILL)       │
│  • Détection Matchs (3, 4-Rayé, L/T-Bombe, 5-Arc-en-Ciel) + Combos      │
│  • Détection Impasse & Auto-Mélange / Indice 4s                         │
│  • Générateur Déterministe de 50 Niveaux + Sauvegarde localStorage      │
│  • Synthétiseur Web Audio API (Gliss., Gamme Do-Ré-Mi, Bombes, Fanfare) │
└─────────────────────────────────────────────────────────────────────────┘
```

### Modèle de Données & États
- **Grille 8×8 (`BoardCell[8][8]`)** :
  - `active`: booléen (permet des plateaux avec coins coupés ou trous selon le niveau).
  - `ice`: `0 | 1 | 2` (couches de glace/gelée translucide bleutée sur la dalle).
  - `crate`: `0 | 1 | 2` (caisse/bloc de sucre dur 3D bloquant la case jusqu'à un match adjacent).
  - `gem`: `{ id, type: 0..5, special: 'none' | 'stripedH' | 'stripedV' | 'bomb' | 'rainbow', meshGroup, targetPos, velY }`.
- **Configuration des 50 Niveaux (`LEVELS[50]`)** :
  - Chaque niveau définit : `id (1..50)`, `moves`, `starThresholds [s1, s2, s3]`, `layoutMask` (trous/formes variées), `icePositions`, `cratePositions`, `colorsCount` (5 ou 6), et `goal` (`score` | `collect` par couleurs | `clearIce` | `clearCrates` | mixte).
- **Sauvegarde (`SaveState` dans `localStorage`)** :
  - `unlockedLevel`, `stars: Record<number, number>`, `highScores: Record<number, number>`, `boosters: { hammer: number, shuffle: number, extraMoves: number }`, `muted: boolean`.

### Cartographie des Flux Interactifs
- **Sélection & Échange** : `pointerdown` mémorise la case `(r, c)` et la position écran -> si `pointermove` dépasse le seuil directionnel, déclenche `trySwap(r, c, r+dr, c+dc)`; sinon au `pointerup`, sélectionne `(r, c)` (grossissement + halo) puis un second clic sur une case adjacente déclenche `trySwap`.
- **Mode Marteau** : Cliquer sur le booster Marteau active `activeTool = 'hammer'`; le prochain clic sur une case valide détruit immédiatement le bonbon / brise une couche de glace ou caisse adjacente sans consommer de coup.
- **Résolution en Cascade** : Détecte tous les alignements -> génère les pièces spéciales aux points d'intersection/échange -> déclenche effets en chaîne (ex. un laser qui touche une bombe la fait exploser) -> applique la gravité et génère de nouveaux bonbons par le haut -> incrémente le multiplicateur de combo et la note de la gamme musicale -> vérifie victoire, défaite ou impasse.
- **Hooks AdSense H5** : Fonctions globales documentées `onLevelComplete(level, stars)`, `onOutOfMoves(level)` et `onAdRewardBooster(type)` prêtes à recevoir les appels `adBreak(...)` de Google AdSense H5 Games Ads, avec simulation propre de récompense en l'absence de SDK externe.
