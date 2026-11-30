# TURBO PARKOUR 3D : ULTIMATE RACE — Mouvements Logiques & Articulation Complète

Amélioration du système d'animation procédurale des coureurs 3D (joueur et rivaux IA) afin de remplacer les membres rigides et les changements d'état instantanés par un squelette complet (bassin, torse, coudes, genoux, chevilles) animé de façon biomécanique avec transitions continues par amortissement exponentiel.

## User Review & Critical Decisions

> [!IMPORTANT] Les choix suivants ont été confirmés lors de l'étape de clarification et guident l'architecture cinématique ci-dessous.

- **Décision Confirmée 1 — Hiérarchie Squelettique Complète** : Ajout de pivots distincts pour le bassin, la taille/torse, les épaules, les coudes, les hanches, les genoux et les chevilles sur les 6 skins 3D.
- **Décision Confirmée 2 — Comportements Logiques en Course** : Intégration de la flexion dynamique des genoux et coudes en course, d'une posture de freinage penchée en arrière lors de la décélération, et d'une réception amortie (compression des genoux, du bassin et des bras) à l'atterrissage.
- **Décision Confirmée 3 — Enchaînements Continus** : Interpolation exponentielle (`THREE.MathUtils.damp`) appliquée à chaque articulation entre attente, course, freinage, saut/dash, salto, atterrissage, chute ragdoll et danses de victoire.

## 1. Overview & Core Concept

- **Ce que cela apporte** : Des personnages crédibles, lisibles et vivants sur la piste 3D : lorsque le coureur court, ses genoux montent à l'avant, ses tibias se plient en phase de poussée et de rappel, et ses coudes restent fléchis à ~90° en opposition avec les jambes ; lorsqu'il relâche la commande pour s'arrêter pile devant un piège, il se penche en arrière en écartant les bras ; lorsqu'il retombe d'un saut ou d'un trampoline, ses jambes et son bassin fléchissent pour absorber l'impact avant de reprendre la foulée.
- **Public cible** : Joueurs sur PC et mobile souhaitant un ressenti parkour fluide, réactif et visuellement satisfaisant dès la première seconde.
- **Valeur clé** : Lisibilité immédiate de l'état physique du coureur (accélération, freinage d'urgence, impulsion, réception) sans alourdir le HUD ni impacter la fréquence à 60 FPS.

## 2. User Experience & Visual Design

- **Parcours cinématique du coureur** :
  - *Départ / Attente* : Respiration souple du torse, légère garde athlétique (genoux déverrouillés, coudes relâchés), micro-balancement naturel.
  - *Accélération & Course* : Bascule du torse vers l'avant proportionnelle à la vitesse, oscillation verticale et roulis du bassin, flexion asymétrique du genou (genou levé en phase avant, talon ramené sous la hanche en phase arrière) et flexion dynamique des coudes.
  - *Freinage d'urgence (relâchement de commande)* : Détection automatique de la décélération (`wantsRun === false && speed > 0.8`) déclenchant une posture inclinée vers l'arrière, genoux fléchis en appui, bras écartés pour l'équilibre et bouffée de poussière aux pieds.
  - *Saut / Dash & Atterrissage* : Extension à l'impulsion, jambe avant repliée et bras opposés en l'air, suivie à la touche du sol (`prevY > 0 && y === 0`) d'une compression à ressort (`landingCompression`) sur le bassin, les genoux, les chevilles et le torse pendant ~0.22s.
  - *Trampoline, Chute & Podium* : Salto groupé en l'air, éjection articulée si touché par un piège, puis enchaînement fluide vers la danse de victoire sélectionnée.
- **Identité Visuelle & Cohérence PBR** :
  - Conservation intégrale des 6 skins 3D (Coureur Classique, Cyber-Robot, Ninja, Chevalier, Astronaute, Roi Doré) avec rotules/articulations discrètes respectant les matériaux PBR (`roughness` / `metalness`) existants.
- **Fluidité & Micro-Mouvements** :
  - Amortissement exponentiel indépendant du framerate (`1 - Math.exp(-lambda * dt)`) sur toutes les rotations articulaires cibles, éliminant tout saut brusque de posture.

## 3. Key Product Decisions & Trade-Offs

- **Décision 1 — Cinématique Procédurale par Targets + Damping vs `AnimationMixer` à Clips** :
  - *Approche choisie* : Pose cible calculée par état (`computeTargetPose`) puis lissée vers l'état courant des articulations via `THREE.MathUtils.damp` sans aucune allocation par frame.
  - *Pourquoi* : Permet de combiner dynamiquement la vitesse réelle, la décélération de freinage, l'impulsion verticale `vy` et la compression d'atterrissage en temps réel tout en gardant un poids de code minimal et zéro garbage collection.
  - *Alternatives écartées* : Des clips keyframés rigides qui se mélangent mal avec une vitesse continue ou des freinages instantanés.
- **Décision 2 — Articulations Visibles Modulaires sur les 6 Skins** :
  - *Approche choisie* : Subdivision de chaque bras (`upperArm` -> `elbowPivot` -> `forearm` + `glove`) et de chaque jambe (`thigh` -> `kneePivot` -> `shin` -> `anklePivot` -> `shoe`) plus un `torsoPivot` distinct du `pelvisPivot`.
  - *Pourquoi* : Préserve la compatibilité visuelle de tous les accessoires (cape, katana, jetpack, couronne, casque) qui restent ancrés sur le `torsoPivot` ou la tête, tout en débloquant de vraies flexions anatomiques.

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Diagramme d'Architecture Cinématique** :

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    BOUCLE DE SIMULATION (60 FPS)                        │
├─────────────────────────────────────────────────────────────────────────┤
│  État Physique du Coureur (s, speed, wantsRun, y, vy, prevY, dash, ...) │
│         │                                                               │
│         ├──► Détecteur d'Événements Biomécaniques                       │
│         │     • brakingIntensity (wantsRun == false & speed > 0.8)      │
│         │     • landingTrigger (prevY > 0.1 & y == 0 -> impactVel)      │
│         │     • groundTilt (inclinaison locale selon la pente de courbe)│
│         ▼                                                               │
│  Calculateur de Posture Cible (Objet pré-alloué `targetPose`, 0 GC)     │
│   ┌──────────────┬──────────────┬──────────────┬──────────────────────┐ │
│   │ Attente/Idle │ Course/Cycle │ Freinage     │ Saut / Atterrissage  │ │
│   └──────┬───────┴──────┬───────┴──────┬───────┴──────────┬───────────┘ │
│          └──────────────┴──────┬───────┴──────────────────┘             │
│                                ▼                                        │
│  Mélangeur par Amortissement Exponentiel (`THREE.MathUtils.damp`)       │
│                                │                                        │
│                                ▼                                        │
│  Hiérarchie Squelettique 3D (`createRunnerModel`)                       │
│   └── group (ancré au sol)                                              │
│        └── pelvisPivot (hauteur, roulis, rebond d'atterrissage)         │
│             ├── torsoPivot (inclinaison avant/arrière, torsion épaules) │
│             │    ├── headGroup (contre-équilibrage du regard)           │
│             │    ├── leftShoulder ─► elbowPivot ─► forearm + glove      │
│             │    └── rightShoulder ─► elbowPivot ─► forearm + glove     │
│             ├── leftHip ─► kneePivot ─► shin ─► anklePivot ─► shoe      │
│             └── rightHip ─► kneePivot ─► shin ─► anklePivot ─► shoe     │
└─────────────────────────────────────────────────────────────────────────┘
```

- **Modèle de Données & État par Coureur** :
  - Ajout dans l'entité coureur des champs d'état cinématique : `prevY`, `landingTimer`, `landingStrength`, `brakingFactor`, et d'un état `animState` persistant stockant les angles courants de chaque articulation (`pelvisY`, `pelvisPitch`, `pelvisRoll`, `torsoPitch`, `torsoYaw`, `headPitch`, `headYaw`, `lShoulderX/Z`, `lElbowX`, `rShoulderX/Z`, `rElbowX`, `lHipX`, `lKneeX`, `lAnkleX`, `rHipX`, `rKneeX`, `rAnkleX`).
- **Correspondance des Interactions & Contrôles** :
  - Maintenir Clic / Espace : `wantsRun = true` → bascule douce du torse en avant, cadence de foulée indexée sur `speed`, flexion alternée des genoux (`0` à `1.35 rad`) et coudes (`-0.8` à `-1.65 rad`).
  - Relâcher Clic / Espace en pleine vitesse : `wantsRun = false` et `speed > 0.8` → `brakingFactor` monte rapidement pour incliner le torse en arrière (`-0.28 rad`), plier les genoux en appui défensif, ouvrir les bras et émettre quelques particules de freinage au sol.
  - Saut / Dash ou Trampoline : impulsion verticale → posture aérienne étirée (ou salto groupé), suivie au contact du sol d'une onde de compression amortie (`landingStrength` proportionnel à la vitesse d'impact `vy`) sur le bassin, les genoux et les bras.
  - Joueur & 3 Rivaux IA : Le même système s'applique à tous les coureurs, rendant les freinages et sauts des IA tout aussi lisibles sur la piste.
