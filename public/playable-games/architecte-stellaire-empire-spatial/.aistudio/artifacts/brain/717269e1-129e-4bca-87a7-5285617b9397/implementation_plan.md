# ARCHITECTE STELLAIRE : EMPIRE SPATIAL

Plan d'architecture pour un jeu spatial 3D Idle Clicker complet en fichier unique (`index.html`), propulsé par Three.js procédural et conçu pour offrir plus de 3 heures de progression stratégique, de la collecte manuelle sur la planète jusqu'à l'achèvement de la Sphère de Dyson et l'exploration de nouvelles galaxies via le Trou de Ver.

## Décisions Validées par l'Utilisateur

> [!IMPORTANT]
> Les choix ci-dessous ont été confirmés lors de l'étape de clarification et gouvernent l'ensemble de la réalisation.

- **Direction Visuelle** : Cockpit Noir & Cyan Stellaire (fond spatial profond `#03060C`, panneaux translucides sombres à bordures fines cyan/ardoise, accents cyan électrique `#06B6D4` et ambre solaire `#F59E0B`).
- **Équilibrage & Durée** : Campagne 3h+ équilibrée (coûts exponentiels `base * 1.15^n`, paliers graduels de la Sphère de Dyson et économie à double ressource Énergie Solaire / Crédits).
- **Ergonomie Responsive** : Panneau latéral fixe à droite sur ordinateur (laissant la scène 3D dégagée à gauche/centre) et tiroir inférieur repliable sur mobile pour préserver la manipulation tactile de la planète.
- **Audio Procédural** : Effets sonores Web Audio API activés automatiquement dès la première interaction utilisateur, accompagnés d'un bouton Muet accessible en permanence.

---

## 1. Vue d'Ensemble & Boucle de Jeu

- **Ce que fait l'application** : Le joueur incarne un architecte orbital chargé de transformer une planète naissante en un empire galactique autonome. Chaque investissement modifie concrètement la scène 3D en temps réel : les lumières nocturnes de la planète s'illuminent, des flottes de vaisseaux et stations s'animent en orbite, et l'étoile centrale se couvre progressivement d'une Sphère de Dyson.
- **Public cible** : Joueurs d'Idle/Incremental Games sur navigateur (PC et smartphone) recherchant une satisfaction visuelle 3D immédiate sans temps de chargement externe.
- **Proposition de valeur** : Zéro ressource externe (100 % géométries et textures procédurales), fluidité 60 FPS, rétention longue durée (gains hors-ligne, 24+ succès permanents, arbre de Matière Noire, comètes interactives et intégration prête pour Google AdSense H5).

---

## 2. Expérience Utilisateur & Design Visuel

### Parcours Utilisateur Clé

1. **Démarrage & Accueil** : Chargement instantané du système solaire 3D. Si une sauvegarde existe avec une absence > 60 secondes, une modale de **Gains Hors-Ligne** calcule la production cumulée avec choix `[Récupérer]` ou `[Doubler x2 (Pub)]`.
2. **Phase 1 — Collecte Manuelle** : Un clic/tap court (< 8 px de déplacement) sur la planète déclenche une pulsation 3D, un anneau d'onde de choc expansif, un texte flottant 2D (`+X ⚡`) et un son cristallin. Les améliorations de clic décuplent l'extraction.
3. **Phase 2 — Flotte Orbitale 3D** : Achat d'assistants (`x1`, `x10`, `Max`) qui apparaissent physiquement dans le système (plafonnés à 15 modèles composites par type pour garantir 60 FPS) : Satellites Solaires, Mineurs d'Astéroïdes (avec tirs laser intermittents), Cargos Commerciaux (navettes planète-station), Stations Orbitales et Vaisseaux-Mères.
4. **Phase 3 — La Sphère de Dyson** : Onglet dédié permettant de financer les 6 paliers majeurs (`0% → 10% → 25% → 50% → 75% → 100%`), ajoutant anneaux orbitaux géants et panneaux collecteurs dorés/cyan autour du Soleil jusqu'à l'encerclement complet.
5. **Événement Comète Dorée** : Toutes les 45 à 90 secondes, une comète brillante traverse le champ stellaire. Cliquer dessus octroie un afflux massif de Crédits ou active l'Hyperpropulsion x3 (20s).
6. **Prestige — Trou de Ver & Arbre Galactique** : À 100 % de Dyson (ou seuil atteint), le joueur ouvre un Vortex 3D, régénère une nouvelle galaxie (couleur stellaire et biome planétaire aléatoires), gagne de la **Matière Noire** et débloque nœuds de bonus et **3 Vaisseaux Exclusifs de Prestige** visibles en 3D (*Sonde Von Neumann*, *Moissonneur d'Étoiles*, *Croiseur Quantique*).

### Identité Visuelle & Ergonomie

- **Palette Cockpit Noir & Cyan Stellaire** :
  - Fond abyssal : `#03060C` (60 % espace profond 3D).
  - Surfaces structurelles : `rgba(7, 13, 25, 0.84)` avec flou d'arrière-plan sur GPU matériel (désactivé automatiquement sous WebGL logiciel pour éviter tout ralentissement) et bordures fines `rgba(56, 189, 248, 0.18)`.
  - Accents : Cyan Stellaire `#06B6D4` (actions principales, énergie, technologie) et Ambre Solaire `#F59E0B` (Crédits, Sphère de Dyson, Comètes), Violet Astral `#A855F7` réservé à la Matière Noire / Prestige.
- **Typographie & Hiérarchie** :
  - Titres et compteurs principaux : `Orbitron` / `Chakra Petch` avec `font-variant-numeric: tabular-nums` pour éviter tout tremblement des chiffres qui défilent.
  - Corps de texte et descriptions : `Plus Jakarta Sans`, contrastes WCAG AA, contrôles sur une seule ligne (`whitespace-nowrap`), aucun badge décoratif ni point clignotant.
- **Disposition PC vs Mobile** :
  - **PC** : Barre supérieure compacte (ressources, production/sec, caméra rapide, audio, paramètres), vue 3D occupant toute la gauche/centre, panneau de gestion à onglets ancré à droite (`380px–420px`).
  - **Mobile** : Barre supérieure condensée en haut + barre de navigation inférieure repliable (`Tiroir bas`) permettant de basculer entre la vue 3D pure et les onglets de gestion sans masquer le Soleil ni la Planète.

---

## 3. Choix Produit & Compromis Techniques

- **Rendu 3D Pur & Sans Post-Processing Lourd** :
  - *Choix* : Éclairage optimisé (PointLight solaire + HemisphereLight froid + `RoomEnvironment` PMREM pour les reflets métalliques des vaisseaux et de la Dyson), matériaux `MeshStandardMaterial` avec émissivité calibrée et sprites de halo additif générés par Canvas.
  - *Pourquoi* : Évite le coût GPU des passes `EffectComposer`/Bloom sur smartphone tout en offrant un rendu incandescent et métallique riche à 60 FPS constants.
  - *Garde-fou WebGL logiciel* : Détection du moteur logiciel (`isSoftwareGl`) pour ajuster uniquement le `pixelRatio`, l'antialiasing et le rythme de boucle (`afterDraw`) sans altérer le contenu ni le gameplay.
- **Modèles 3D Composites & Instancing** :
  - *Choix* : Ceinture de 240 astéroïdes rendue en 1 seul appel via `THREE.InstancedMesh` ; champ de 2 000 étoiles en `THREE.Points` ; chaque type de vaisseau/station assemblé en `THREE.Group` multi-composants (3 à 8 pièces) plafonné à 15 instances visibles.
  - *Pourquoi* : Préserve la lisibilité orbitale et la fluidité CPU/GPU même lorsque l'empire possède des centaines d'unités.
- **Architecture Mono-Fichier (`index.html`) Modulaire** :
  - *Choix* : Utilisation d'un `<script type="importmap">` jsDelivr unique (`three@0.172.0`) et découpage interne rigoureux en modules logiques (Données JSON compactes, Moteur Audio, Générateur de Textures Canvas, Scène & Flotte Three.js, Simulateur Économique & Prestige, Contrôleur UI).
  - *Pourquoi* : Respecte à la lettre la contrainte d'un fichier unique portable tout en conservant une maintenabilité propre et zéro `// TODO`.

---

## 4. Architecture Technique & Modèle de Données

### Schéma d'Architecture du Fichier Unique

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           index.html (Mono-fichier)                     │
├───────────────────────────────────┬─────────────────────────────────────┤
│         COUCHES LOGIQUES          │           COUCHES VISUELLES         │
│                                   │                                     │
│  ┌─────────────────────────────┐  │  ┌───────────────────────────────┐  │
│  │  Données JSON Compactes     │  │  │  Scène Three.js (WebGL)       │  │
│  │  • Améliorations Clic       │  │  │  • Soleil + Halo + Dyson 3D   │  │
│  │  • Assistants & Prestige    │  │  │  • Planète (Canvas + Nuages   │  │
│  │  • Paliers Dyson (0→100%)   │  │  │    + Lumières nocturnes)      │  │
│  │  • Arbre Matière Noire      │  │  │  • Étoiles & Astéroïdes       │  │
│  │  • 24+ Succès (+2% chacun)  │  │  │  • Flottes Orbites + Lasers   │  │
│  └──────────────┬──────────────┘  │  │  • Comète Dorée + Trou de Ver │  │
│                 ▼                 │  └──────────────▲────────────────┘  │
│  ┌─────────────────────────────┐  │                 │                   │
│  │  Moteur Économique & Save   │◄─┼─────────────────┘ Raycaster (<8px)  │
│  │  • Boucle deltaTime         │  │                                     │
│  │  • Multiplicateurs globaux  │  │  ┌───────────────────────────────┐  │
│  │  • Hooks AdSense H5         │  │  │  HUD HTML/CSS Responsive      │  │
│  │  • LocalStorage (5s + Off)  │  │  │  • Barre Ressources & Caméra  │  │
│  │  • Export / Import / Reset  │  │  │  • Panneau Droit (PC) /       │  │
│  └──────────────┬──────────────┘  │  │    Tiroir Bas (Mobile)        │  │
│                 ▼                 │  │  • Onglets: Empire, Flotte,   │  │
│  ┌─────────────────────────────┐  │  │    Dyson, Prestige, Succès    │  │
│  │  Synthétiseur Web Audio API │  │  │  • Toasts & Modales Hors-Ligne│  │
│  │  • Clic, Achat, Laser,      │  │  └───────────────────────────────┘  │
│  │    Comète, Trou de Ver      │  │                                     │
│  └─────────────────────────────┘  │                                     │
└───────────────────────────────────┴─────────────────────────────────────┘
```

### Modèle d'État & Interactions Clés

- **Ressources principales** : `energy` (Énergie Solaire produite par clics, satellites et Dyson), `credits` (Crédits produits par clics, mineurs, cargos, stations et vaisseaux-mères), `darkMatter` (Matière Noire persistante après prestige), `galaxiesCount`, `dysonStage` (0 à 5 correspondant à `0% → 10% → 25% → 50% → 75% → 100%`).
- **Multiplicateur global unifié** : Calculé dynamiquement à partir de `darkMatter` (+25 % par unité, améliorable via l'arbre), du bonus cumulatif des succès débloqués (`+2%` chacun), des nœuds de l'arbre de Matière Noire et des boosts actifs (*Hyperpropulsion x2 / x3*).
- **Flux interactifs câblés** :
  - *Raycaster intelligent* : Enregistrement de `(x, y)` sur `pointerdown`, déclenchement du raycast planète/comète sur `pointerup` uniquement si la distance parcourue est `< 8px` (évite tout faux clic lors de la rotation OrbitControls).
  - *Achats groupés (`x1`, `x10`, `Max`)* : Calcul géométrique exact du coût total et du nombre maximal achetable (`base * 1.15^n`) avec mise à jour immédiate des modèles 3D orbitaux et des lumières de la planète.
  - *Caméra fluide* : Presets *Planète*, *Soleil & Dyson*, *Système Complet* et *Rotation Auto* interpolés via `THREE.MathUtils.damp` et annulés proprement dès que l'utilisateur reprend la main sur `OrbitControls`.
  - *Hooks AdSense H5* : Fonctions isolées et documentées (`onAdRewardBoost()`, `onAdDoubleOffline()`, `onPrestige()`) déclenchant directement la récompense ou prêtes à recevoir les callbacks SDK `adBreak`.
