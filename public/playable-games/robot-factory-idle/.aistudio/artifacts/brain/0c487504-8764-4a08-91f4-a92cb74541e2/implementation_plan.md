# ROBOT FACTORY IDLE : DE L’ATELIER À L’IA

Un jeu Idle Clicker 3D WebGL complet et évolutif en un seul fichier autonome (`index.html`), propulsé par Three.js et inspiré d’*Universal Paperclips*, offrant plus de 3 heures de progression à travers 4 époques technologiques animées.

## User Review & Critical Decisions

> [!IMPORTANT]
> Les choix structurants confirmés lors de l’entretien de cadrage sont verrouillés ci-dessous et guident toute la conception du jeu.

- **Confirmed Decision 1 — Disposition d’interface (Dock inférieur repliable)** : Toutes les commandes d’achat, d’algorithmes, de succès, de prestige et de boosts sont regroupées dans un dock inférieur repliable laissant au moins 85 % de la scène 3D dégagée, avec mode Cinéma/Zen (`H`).
- **Confirmed Decision 2 — Équilibrage de progression (Courbe 3h+)** : Progression exponentielle (`base × 1.15^n`) fidèle à *Universal Paperclips*, articulée autour des Puces et du Calcul IA (FLOPS), des 4 époques, des Drones Dorés et du reboot Singularité V2.0.
- **Confirmed Decision 3 — Direction visuelle (PBR réaliste et coloré évolutif)** : Éclairage 3-points avec réflexions environnementales procédurales (`RoomEnvironment`), textures Canvas haute netteté (`SRGBColorSpace` + filtrage anisotrope) et modèles 3D composites multi-pièces évoluant du bois chaleureux au néon cyan et au réseau planétaire.
- **Architecture Mono-Fichier & Intégration Espace de Travail** : Le jeu complet (moteur Three.js via `importmap` jsDelivr, audio procédural Web Audio, logique Idle, données JSON et interface HUD réactive) résidera dans `index.html` sans aucune dépendance externe (.glb/.png/.mp3), tout en restant compatible avec le serveur de prévisualisation et le build de production.

---

## 1. Overview & Core Concept

- **What It Does** : Le joueur débute dans un garage en bois en soudant manuellement sa première puce électronique. Chaque clic génère des Puces et des gerbes d’étincelles 3D. Il investit ensuite dans 7 types d’assistants (du Fer à Souder jusqu’à la Grille Orbitale Quantique), débloque le Calcul IA (FLOPS) pour activer des algorithmes d’optimisation, intercepte des Drones Dorés traversant l’espace 3D, traverse 4 époques visuelles complètes et déclenche enfin la *Singularité (Reboot V2.0)* pour obtenir des bonus permanents.
- **Target Audience / Persona** : Joueurs francophones amateurs de jeux incrémentaux/stratégiques (*Universal Paperclips*, *Cookie Clicker*, *Factorio*) sur PC et mobile recherchant une gratification visuelle immédiate en 3D temps réel et une boucle de progression profonde sur plusieurs heures.
- **Key Value** : Transformer un gameplay numérique abstrait en un véritable diorama industriel vivant où chaque palier d’achat modifie concrètement l’architecture 3D, les animations mécaniques et l’ambiance sonore.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Écran Titre (Live World Pan)** : Au chargement, la caméra orbite doucement autour de l’établi en bois du Garage éclairé par sa lampe articulée. Un verrouillage typographique SVG épuré flotte sur la zone libre supérieure avec le bouton principal `DÉMARRER` (`Entrée` / `Espace` / clic) et une ligne d’indices concise (`Clic : Souder · Glisser : Orbite · Molette : Zoom · H : Masquer HUD`).
2. **Modal de Gains Hors-Ligne (Au retour)** : Si `localStorage` indique une absence supérieure à 60 secondes, une fenêtre modale affiche le temps écoulé et les Puces produites passivement, avec `[Récupérer]` et `[Doubler x2 (Pub)]` (hook `onAdDoubleOffline()`).
3. **Boucle Principale de Jeu (HUD Périmétrique + Dock Inférieur)** :
   - **Bandeau supérieur compact (sans occlusion)** : Compteur de Puces (`tabular-nums`), production `/s`, Calcul IA (`FLOPS`), badge d’Époque active avec barre de progression vers l’époque suivante, indicateur d’Overclocking actif, bouton Mute audio et raccourci `H` pour replier l’interface.
   - **Cible 3D Interactive Centrale** : Le joueur clique/touche directement l’objet central de l’époque (Puce sur établi, Station d’assemblage du tapis, Cœur IA Holographique, Planète Cybernétique) pour souder/calculer, déclencher étincelles 3D, son procédural et texte flottant `+X 💾`. Une tolérance de mouvement `< 8px` entre `pointerdown` et `pointerup` distingue proprement le clic de la rotation `OrbitControls`.
   - **Dock Inférieur Repliable à Onglets** :
     - *Production* : Sélecteur `x1` / `x10` / `Max` et liste des 7 assistants avec coût, quantité, production et verrouillage progressif.
     - *Algorithmes IA* : Arbre d’améliorations inspirées d’*Universal Paperclips* payables en Puces ou en FLOPS.
     - *Boosts & Drone* : Boutons discrets `Overclocking x2 (3 min)` et `Appeler un Drone Doré` reliés aux hooks AdSense.
     - *Succès (24+)* : Grille de progression (+2 % global permanent chacun) avec toasts animés au déblocage.
     - *Singularité V2.0* : Réinitialisation Prestige contre Cœurs Quantiques (+25 %/cœur) et Arbre de Singularité permanent.
     - *Système* : Sauvegarde auto 5s, Export/Import JSON, Réinitialisation et bouton de transition d’époque.
4. **Événements 3D & Transitions** :
   - *Drone Doré* : Traverse la scène toutes les 45–90s avec alerte sonore ; un clic direct octroie soit un jackpot de Puces, soit un *Overclocking x3* (20s) accélérant visuellement tous les robots et tapis roulants.
   - *Changement d’Époque* : Flash lumineux doux, transition fluide de l’éclairage, du brouillard atmosphérique et glissement amorti de la caméra (`THREE.MathUtils.damp`) vers le nouveau décor 3D.

### Visual Identity & Theme

- **Aesthetic Direction** : Diorama industriel PBR évolutif, tactile et lisible, mêlant réalisme des matériaux (métal brossé, bois veiné, verre optique, bandes de sécurité) et lisibilité ludique à contraste élevé.
- **Color Palette & Evolution** :
  - *Époque 1 — Garage en Bois* : Ambiance chaude ambrée (`#2b1e16` fond, chêne doré `#a66e38`, étincelles `#ff8c24`, lampe tungstène `#ffd28a`).
  - *Époque 2 — Usine Industrielle* : Acier brossé (`#475569`), béton atelier (`#334155`), rayures sécurité jaune/noir (`#facc15` / `#18181b`), éclairage halogène froid.
  - *Époque 3 — Labo Futuriste & Data Centers* : Sol noir/blanc haute brillance (`#0f172a` / `#e2e8f0`), néons cyan (`#06b6d4`) et bleu électrique (`#3b82f6`), hologramme translucide.
  - *Époque 4 — Réseau Planétaire* : Espace profond (`#040714`), planète cybernétique bleu nuit, villes autonomes or/cyan (`#38bdf8` / `#fbbf24`), faisceaux laser de données.
  - *Surfaces HUD* : Panneaux translucides sombres (`rgba(11, 15, 25, 0.88)`) sans `backdrop-filter` au-dessus du canvas WebGL pour garantir des performances constantes sur tout matériel.
- **Typography & Hierarchy** : Typographie technique nette sans-serif pour les libellés et chasse fixe (`tabular-nums`) pour tous les compteurs, prix et débits `/s` afin d’éviter tout saut visuel.
- **Interactive Feedback & Motion** : Zéro point clignotant (`pulse`) dans l’interface ; micro-animations sobres sur les boutons d’achat, flash de soudure 3D, rebond mécanique de l’objet central au clic, et glissement fluide du tiroir inférieur.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1 — Modèles 3D Composites Procéduraux & Plafonnement Visuel**
  - *Chosen Approach* : Chaque élément clé (Puce, Bras robotisés articulés à 4 segments, Tapis roulants avec rouleaux et pièces mobiles, Usines modulaires, Racks Data Center à LEDs instanciées, Villes autonomes, Satellites, Drone Doré) est assemblé en `THREE.Group` de 3 à 10 géométries distinctes avec variations de `roughness` et `metalness`, tout en plafonnant le nombre d’entités animées simultanément par type d’assistant (ex. max 8 bras, 4 tapis, 12 racks, 24 villes) alors que les compteurs économiques évoluent sans limite.
  - *Why* : Maintenir 60 FPS stables sur PC et mobile même lorsque le joueur possède des centaines d’assistants.
  - *Alternatives Considered* : Instancier des centaines de bras articulés complets — écarté pour éviter l’encombrement visuel de la scène et la surcharge CPU des matrices d’articulation.

- **Decision 2 — Architecture Mono-Fichier Autonome dans `index.html` + Compatibilité Build**
  - *Chosen Approach* : Intégrer l’ensemble du code HTML/CSS/JS (avec `<script type="importmap">` pointant sur `three@0.172.0` sur jsDelivr) directement dans `index.html`, tout en gardant la configuration existante intacte pour que le serveur Vite et `npm run build` / `npm run lint` fonctionnent sans erreur.
  - *Why* : Respecte strictement l’exigence d’un jeu complet distribuable en un seul fichier `index.html` sans modèle externe ni image externe, tout en passant la validation de l’environnement.
  - *Alternatives Considered* : Découper le jeu en multiples composants React — écarté car le prompt exige explicitement un livrable autonome en un seul fichier `index.html` avec `importmap`.

- **Decision 3 — Garde WebGL Logiciel (`isSoftwareGl`) & Zéro Allocation dans la Boucle**
  - *Chosen Approach* : Détecter les moteurs logiciels (SwiftShader, llvmpipe) au démarrage pour ajuster pixel ratio, ombres et cadence (`afterDraw(tick)`), pré-allouer les vecteurs/quaternions de calcul et réutiliser un pool fixe de particules d’étincelles.
  - *Why* : Garantit une fluidité parfaite sur GPU dédié et un rendu fiable sans blocage du thread principal dans les environnements sans accélération matérielle.

- **Decision 4 — Équilibrage Mathématique Multi-Heures & Hooks AdSense Propres**
  - *Chosen Approach* : Courbe de coûts `base * 1.15^n` calibrée sur 4 paliers d’époques (Garage → Usine → Labo IA → Réseau Planétaire → Singularité) avec multiplicateurs synergiques (Algorithmes × Succès `+2%` × Cœurs Quantiques `+25%` × Overclocking) et fonctions hooks isolées (`onAdRewardBoost()`, `onAdDoubleOffline()`, `onPrestige()`).
  - *Why* : Offrir une courbe de progression gratifiante sur 3h+ avec un vrai mur stratégique au milieu de partie résolu par le Calcul IA (FLOPS) et le prestige.

---

## 4. Technical Architecture & Data Strategy

### Architecture & Component Diagram

```text
┌───────────────────────────────────────────────────────────────────────────┐
│                         index.html (Single File)                          │
│                                                                           │
│  ┌───────────────────────────┐      ┌──────────────────────────────────┐  │
│  │   Données JSON Compactes  │      │     État & Moteur Idle (60Hz)    │  │
│  │ • 4 Époques (seuils/décors│─────▶│ • Puces, Total, Clics, FLOPS     │  │
│  │ • 7 Assistants (1.15^n)   │      │ • Gains hors-ligne (Date.now())  │  │
│  │ • Algorithmes (Puces/FLOPS│      │ • Boucle delta-time + auto-save  │  │
│  │ • 24+ Succès (+2% chacun) │      │ • Hooks AdSense & Prestige V2.0  │  │
│  │ • Arbre Singularité       │      └────────────────┬─────────────────┘  │
│  └───────────────────────────┘                       │                    │
│                                                      ▼                    │
│  ┌───────────────────────────┐      ┌──────────────────────────────────┐  │
│  │  Synthétiseur Web Audio   │◀─────┤   Contrôleur HUD & Dock Bas      │  │
│  │ • Soudure, Servo, Bips IA │      │ • Écran Titre + Modale Offline   │  │
│  │ • Alerte Drone, Succès    │      │ • Bandeau Haut (85%+ 3D libre)   │  │
│  │ • Toggle Mute persistant  │      │ • Dock Onglets Repliable (H)     │  │
│  └───────────────────────────┘      │ • Textes flottants + Toasts      │  │
│                                     └────────────────┬─────────────────┘  │
│                                                      │                    │
│  ┌───────────────────────────────────────────────────▼─────────────────┐  │
│  │              Moteur 3D Three.js (jsDelivr r172)                     │  │
│  │ • WebGLRenderer + ACESFilmic + RoomEnvironment + Garde SoftwareGL   │  │
│  │ • Textures Canvas Procédurales (Bois, Rayures Usine, PCB, Planète)  │  │
│  │ • 4 Scènes Évolutives + Bras/Tapis/Usines/Racks/Villes/Satellites   │  │
│  │ • OrbitControls amortis + Raycaster (< 8px drag threshold) + Drone  │  │
│  │ • Pool d'étincelles 3D & faisceaux de données                       │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────────────────────┘
```

### Data Model & State

- **État Persistant (`localStorage` toutes les 5s + Export/Import JSON)** :
  - `chips`, `totalChips`, `runChips`, `flops`, `totalFlops`, `manualClicks`, `dronesCaught`, `playTime`
  - `epoch` (`0..3`), `lastSavedAt` (`Date.now()` pour gains hors-ligne)
  - `assistants` (`Record<id, count>` pour les 7 assistants)
  - `algorithms` (`string[]` des algorithmes débloqués)
  - `achievements` (`string[]` des 24+ succès validés)
  - `prestige` : `{ count, quantumCores, tree: string[] }`
  - `boosts` : `{ overclock3xUntil, overclock2xUntil }`
  - `settings` : `{ muted, buyMode: '1' | '10' | 'max', hudCollapsed }`

### Interactive Component & State Mapping

- **Canvas 3D (`Raycaster` + `OrbitControls`)** :
  - `pointerdown` mémorise `(x, y)` ; `pointerup` vérifie `hypot(dx, dy) < 8`. Si oui, raycast sur le groupe Drone Doré puis sur le groupe cible de l’époque active.
  - Clic sur Cible Centrale → ajoute `clickPower`, déclenche flash de soudure, burst du pool d’étincelles 3D, oscillation ressort du modèle central, son Web Audio de soudure et particule texte HTML `+X 💾`.
  - Clic sur Drone Doré → cache le drone, joue la fanfare, applique soit un gain instantané (`max(500, cps * 45)`), soit *Overclocking x3* (20s), incrémente `dronesCaught`.
- **Dock Inférieur & Modales** :
  - Boutons d’achat d’assistants (`x1`, `x10`, `Max`) → recalcul géométrique exact du coût `base * 1.15^n * (1.15^k - 1) / 0.15`, mise à jour de l’état, ajout/mise à l’échelle immédiat des groupes 3D dans la scène, son servo.
  - Onglet Algorithmes → filtre/affiche les améliorations disponibles selon l’époque et le coût (Puces ou FLOPS), applique les multiplicateurs globaux ou spécifiques.
  - Transition d’Époque → bouton lumineux dans le bandeau supérieur dès que le seuil est atteint ; déclenche transition caméra, fondu de lumière/brouillard et bascule de visibilité entre les 4 groupes de décor 3D.
  - Hooks AdSense → `onAdRewardBoost()` active l’Overclocking x2 (180s), `onAdDoubleOffline()` double le montant en attente avant crédit, `onPrestige()` exécute le reboot Singularité V2.0 après confirmation modale.
