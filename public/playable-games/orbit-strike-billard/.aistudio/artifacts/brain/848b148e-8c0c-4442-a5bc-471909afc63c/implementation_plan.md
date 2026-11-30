# ORBIT STRIKE : BILLARD CIRCULAIRE

Plan d'architecture, de design et de physique 2D de précision pour créer un jeu complet de billard circulaire inspiré des mécaniques de *Glide*, livré en un seul fichier autonome `index.html`, sans asset externe ni dépendance lourde, entièrement en français.

---

### User Review & Critical Decisions

> [!IMPORTANT] Les trois choix de conception confirmés lors de la phase de clarification guident directement l'ergonomie et le rendu du jeu.

- **Direction visuelle confirmée** : Salon nocturne feutré et finitions métalliques (tapis profond, rebords brossés, éclairage directionnel subtil et contraste élevé des palets).
- **Assistance de visée confirmée** : Flèche de direction, cercle fantôme au point d'impact et aperçu du premier rebond courbe sur la bande circulaire.
- **Règle de placement (« Striker en main ») confirmée** : Placement libre du Striker dans la zone centrale autorisée à la casse et après une faute adverse (avec détection anti-chevauchement des palets présents).

---

### 1. Overview & Core Concept

- **Ce que fait l'application** : Un jeu d'adresse et de billard circulaire sur table ronde à 6 poches avec rebonds courbes réalistes, jouable en **Solo contre IA (3 niveaux)** ou à **2 Joueurs sur le même écran**, doté d'une progression sur **12 villes**, d'une **boutique de cosmétiques** et d'un **audio synthétisé Web Audio API**.
- **Public cible** : Joueurs occasionnels et tactiques sur ordinateur (souris) et mobile/tablette (tactile portrait ou paysage).
- **Valeur clé** : Une glisse fluide à 60 FPS garantie par une physique maison à 8 sous-étapes par image, une visée « lance-pierre » intuitive avec aperçu de rebond courbe, et une boucle de rétention complète (XP, villes, pièces, skins et traînées) dans un unique fichier prêt pour le déploiement web et AdSense H5.

---

### 2. User Experience & Visual Design

- **Parcours utilisateur clés** :
  1. **Écran Titre (Game Shell)** : Table ronde animée en arrière-plan feutré nocturne, logotype vectoriel SVG épuré, sélection rapide du mode (**Solo vs IA** avec choix `Débutant` / `Tactique` / `Maître`, ou **2 Joueurs Local**), accès direct à l'**Arène (Villes)** et à la **Boutique**, et bouton principal **Jouer**.
  2. **Phase de Casse & « Striker en main »** : Le joueur glisse le Striker dans le cercle central autorisé, puis tire vers l'arrière en « lance-pierre » pour doser puissance et angle (relâcher près du Striker annule le tir).
  3. **Tour par Tour & Attribution des Couleurs** : Le premier palet coloré empoché verrouille les camps (Cyan vs Corail/Or). Les coups réussis prolongent le tour ; une faute (empocher le Striker ou coup invalide) cède le « Striker en main » à l'adversaire.
  4. **Poche Annoncée & Finale « Éclipse »** : Une fois ses 7 palets rentrés, le joueur doit sélectionner l'une des 6 poches (indicateur clignotant ciblé) avant de tenter le Palet Noir central. Victoire si empoché dans la poche annoncée ; défaite immédiate si empoché prématurément, dans la mauvaise poche ou avec le Striker.
  5. **Fin de Match & Progression** : Bilan du match (XP, niveau, pièces gagnées), bouton **Doubler les Pièces (+100%) [Pub]** câblé au hook AdSense, et bouton **Rejouer** instantané.

- **Identité Visuelle & Thème** :
  - *Direction esthétique* : Salon nocturne feutré et finitions métalliques brossées (inspiré des tables de précision contemporaines).
  - *Palette 60-30-10* :
    - **60 % Surface dominante** : Fond nocturne (`#090D16`) et tapis feutré thématique de la ville active (vert émeraude sombre `#0E3B2E`, bleu nuit `#0F2744`, bordeaux `#3A1522`, etc.) avec motif géométrique discret tracé sur Canvas.
    - **30 % Structures & Palets** : Rebord circulaire épais métallisé (`#1E293B` à `#475569` avec reflets spéculaires), HUD minimaliste non intrusif, cartes de boutique sobres.
    - **10 % Accents & États** : Palets Joueur 1 (`#22D3EE` Cyan), Palets Joueur 2 (`#FB7185` / `#F59E0B` Corail-Or), Palet Noir Éclipse (`#0F172A` avec anneau nacré) et surbrillance de poche annoncée.
  - *Typographie & Hiérarchie* : Paires système géométriques épurées à zéro dépendance externe, titres équilibrés, chiffres en `font-variant-numeric: tabular-nums` pour les compteurs, niveaux, pièces et statistiques.
  - *Discipline HUD* : ≥ 85 % du canvas dégagé en partie ; compteurs de palets restants et indicateur de tour placés en périphérie sans `backdrop-filter` sur le canvas actif ; bouton **Son / Muet** et **Pause / Règles** accessibles en un geste.

- **Retours interactifs & Audio** :
  - Animations d'interface en `transform`/`opacity` sous 200 ms.
  - Audio Web Audio API 100 % procédural : claquement sec proportionnel à la vélocité d'impact entre palets, résonance sourde sur la bande courbe, « plop » hydraulique de mise en poche, carillon d'annonce de poche et fanfare de victoire.

---

### 3. Key Product Decisions & Trade-Offs

- **Moteur physique sur mesure à 8 sous-étapes (dans un seul `index.html`)**
  - *Approche choisie* : Intégrateur semi-implicite par frame avec `dt` borné et divisé en 8 sous-étapes exactes, résolution analytique cercle-cercle (conservation de la quantité de mouvement et séparation anti-chevauchement) et réflexion radiale sur la bordure courbe (restitution `0.88`) hors ouvertures de poches, avec coins de poches modélisés par de petits butoirs circulaires.
  - *Pourquoi* : Évite l'effet tunnel à haute vitesse lors de la casse et garantit des rebonds courbes fidèles sans aucune dépendance externe.
  - *Alternative écartée* : Librairies lourdes (Matter.js / Box2D) qui alourdissent le fichier unique et gèrent moins proprement les bandes concaves circulaires.

- **Visée prédictive par lancer de rayon (Ray-cast + 1er rebond courbe)**
  - *Approche choisie* : Calcul analytique du premier point d'impact (soit sur un palet cible avec cercle fantôme, soit sur la bande circulaire avec vecteur réfléchi selon la normale radiale).
  - *Pourquoi* : Rend la géométrie ronde immédiatement lisible tout en préservant la compétence du joueur sur les coups complexes.
  - *Alternative écartée* : Simulation multi-rebonds complète qui rendrait les parties contre l'IA ou à deux trop prévisibles.

- **IA Tactique à 3 paliers avec télégraphie visuelle**
  - *Approche choisie* : Évaluation combinatoire des tirs directs (palet -> poche avec angle de coupe) et des coups par bande si bloqués, pondérée par un bruit angulaire dépendant de la difficulté (`Débutant`, `Tactique`, `Maître`), suivie d'une courte animation de visée avant le lâcher.
  - *Pourquoi* : Donne au joueur le sentiment d'affronter un adversaire lisible et crédible plutôt qu'un tir instantané opaque.

- **Persistance locale & Hooks AdSense H5**
  - *Approche choisie* : Sauvegarde automatique complète dans `localStorage` (XP, niveau, pièces, 12 villes, statistiques V/D, 8 Strikers et 6 traînées équipés) et exposition de fonctions globales commentées `onMatchEnd(winner, mode)` et `onAdDoubleCoins()`.
  - *Pourquoi* : Zéro latence, fonctionne hors-ligne dans un seul `index.html` et prêt pour l'intégration immédiate de Google AdSense H5 Games Ads.

---

### 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Diagramme d'architecture et flux d'état**

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        Application Shell (index.html)                   │
│                                                                         │
│  ┌──────────────┐    ┌───────────────────────────────────────────────┐  │
│  │ Persistance  │◄──►│ État Global & Progression (GameState)         │  │
│  │ localStorage │    │ · Mode, Difficulté, Tour, Camps, PocheAnnoncée│  │
│  └──────────────┘    │ · XP, Niveau, Pièces, Villes (12), Skins (8+6)│  │
│                      └───────────┬───────────────────────┬───────────┘  │
│                                  │                       │              │
│          ┌───────────────────────▼───────┐   ┌───────────▼───────────┐  │
│          │   Moteur Physique & Jeu (2D)  │   │  Vues UI Superposées  │  │
│          │ · 8 Sub-steps / frame (60fps) │   │ · Écran Titre         │  │
│          │ · Bandes courbes + 6 Poches   │   │ · HUD Périphérique    │  │
│          │ · Visée Lance-Pierre & Rebond │   │ · Sélecteur Villes    │  │
│          │ · IA Tactique (3 niveaux)     │   │ · Boutique Cosmétique │  │
│          │ · Rendu Canvas + Traînées     │   │ · Bilan + Hooks Pub   │  │
│          └───────────────┬───────────────┘   └───────────────────────┘  │
│                          │                                              │
│          ┌───────────────▼───────────────┐                              │
│          │  Synthétiseur Web Audio API   │                              │
│          │ · Chocs, Bandes, Poches, Mute │                              │
│          └───────────────────────────────┘                              │
└─────────────────────────────────────────────────────────────────────────┘
```

- **Modèle de données & Entités clés** :
  - **Table & Poches** : Rayon utile `R`, 6 poches espacées de `60°` avec rayon d'absorption et 12 poteaux d'entrée arrondis pour des rebonds réalistes aux lèvres des poches.
  - **Palet (Puck)** : Position `(x, y)`, vélocité `(vx, vy)`, rayon `r`, masse `m`, type (`striker` | `p1` | `p2` | `eclipse`), état (`active` | `sinking`), animation de chute en poche.
  - **Profil Joueur (sauvegardé)** : `xp`, `level`, `coins`, `wins`, `losses`, `unlockedCities`, `selectedCity`, `unlockedStrikers`, `equippedStriker`, `unlockedTrails`, `equippedTrail`, `muted`.
  - **Catalogue Arènes (12 Villes)** : Berlin, Paris, Barcelone, Rome, Marrakech, Dubaï, New York, Séoul, Tokyo, Londres, Rio, Kyoto — chacune avec palette de tapis, motif vectoriel de feutre, teinte métallique de bande et dégradé d'ambiance.

- **Correspondance des interactions et transitions d'état** :
  - **Saisie Souris & Tactile unifiée (`PointerEvents`)** : Gestion de la mise à l'échelle DPR et du recadrage dynamique Portrait/Paysage ; passage fluide entre `PLACE_STRIKER` (glisser dans le cercle central), `AIMING` (tirer en arrière avec seuil d'annulation), `SIMULATING` (boucle physique à 8 sous-étapes), `CALL_POCKET` (sélection obligatoire d'une poche avant le Palet Noir), `AI_THINKING` (calcul + visée animée) et `GAME_OVER` (écran de fin + hook `onMatchEnd` et bouton `onAdDoubleCoins`).
