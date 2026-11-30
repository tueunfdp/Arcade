# TACTICAL CASTLE: GRAND SIEGE — Plan d'Architecture et de Conception

Application de Tower Defense tactique complète en français, autonome dans un unique fichier HTML5/Canvas 2D, conçue pour offrir plus de 3 heures de progression stratégique à travers 5 cartes de campagne, un Mode Infini, un arsenal évolutif et un arbre technologique permanent.

---

## Décisions Confirmées & Cadre du Projet

> [!IMPORTANT]
> Les choix d'architecture et de gameplay ci-dessous ont été validés lors de la phase de clarification et priment sur toute ambiguïté initiale.

- **Format autonome unique** : L'intégralité du jeu (structure HTML, styles CSS, définitions JSON compactes des cartes/unités/technologies, moteur Canvas 2D, audio procédural et persistance) réside directement dans un fichier autonome jouable immédiatement sans dépendances externes bloquantes.
- **Lancement manuel des vagues avec bonus anticipé** : Le joueur déclenche chaque vague manuellement ; anticiper la vague suivante avant la fin du délai de préparation ou pendant la vague active octroie un bonus d'Or immédiat proportionnel à l'avance.
- **Réinitialisation gratuite et illimitée de l'arbre technologique** : Entre les parties (depuis l'écran Campagne / Arbre Technologique), le joueur peut rembourser à tout moment 100 % de ses Points de Recherche (PR) investis pour tester de nouvelles stratégies.
- **Barre d'action basse compacte sur tous les écrans** : L'interface en jeu maximise la surface de la carte tactique avec un bandeau supérieur minimal (ressources, PV Château, vague, vitesse, pause/audio) et une barre inférieure compacte unifiée pour la construction, les pièges et l'inspection de sélection, adaptée souris PC et tactile mobile.

---

## 1. Vue d'Ensemble & Expérience de Jeu

- **Ce que fait l'application** : Un jeu de stratégie Tower Defense pur où le joueur ne clique jamais sur les ennemis ni n'inflige de dégâts directs. Toute la victoire repose sur la lecture du terrain, le déblaiement progressif des rochers, le placement et l'amélioration (Niv. 1 à 5) de 5 types de tours, la pose de 4 pièges routiers tactiques et l'optimisation à long terme d'un arbre technologique permanent à 18 nœuds.
- **Public cible** : Amateurs de stratégie et de Tower Defense tactique sur ordinateur comme sur mobile, recherchant une véritable profondeur de campagne (3 niveaux de difficulté : Recrue, Vétéran, Cauchemar) et une progression persistante multi-sessions.
- **Proposition de valeur** :
  - **Double économie claire** : L'Or sert aux décisions tactiques en partie ; les Points de Recherche (PR) persistent entre les parties pour débloquer des technologies et de nouveaux équipements (Tour Sniper/Tesla, Mine Cryo-EMP, tourelle intégrée du Château).
  - **Continuité totale** : Sauvegarde automatique complète après chaque vague dans `localStorage`, permettant de reprendre exactement au même instant de la partie le lendemain via « Reprendre la partie ».

---

## 2. Expérience Utilisateur & Design Visuel

### Parcours Utilisateur

1. **Écran d'Accueil & Campagne** : Vue tactique sombre affichant le bouton « Reprendre la partie » si une sauvegarde active est détectée, les 5 cartes de campagne reliées par un tracé de progression (avec étoiles obtenues par difficulté 1–3 et meilleur score), le Mode Infini (débloqué après victoire sur la Carte 5), le sélecteur de difficulté (*Recrue*, *Vétéran*, *Cauchemar*), et l'accès direct à l'Arbre Technologique.
2. **Arbre Technologique Permanent** : Graphe visuel interactif composé de 18 nœuds répartis sur 4 branches (*Arsenal*, *Pièges*, *Château*, *Économie & Stratégie*) reliés par des lignes de connexion dynamiques (inactif, débloqué, niveau max). Un panneau contextuel affiche le détail du nœud, le coût en PR du prochain palier (3 à 5 niveaux par nœud) et un bouton « Réinitialiser l'arbre (100% PR) » disponible hors partie.
3. **Arène Tactique en Partie** :
   - **Bandeau supérieur** : Or disponible, PV du Château (`PV / Max`), numéro de vague (`Vague X / Total`), PR accumulés, contrôles de vitesse (`Pause`, `x1`, `x2`, `x3`), bouton Mute audio et bouton Menu/Sauvegarde.
   - **Carte Canvas 2D centrale** : Grille tactique claire distinguant les routes (avec flèches directionnelles subtiles d'entrée vers le Château), les emplacements constructibles libres, les rochers déblayables (avec coût au survol/sélection), le Château fortifié (avec sa tourelle intégrée si débloquée) et les cercles de portée en temps réel.
   - **Barre d'action basse compacte** :
     - *Mode Construction* : Sélecteur des 5 Tours et 4 Pièges avec coût, raccourcis clavier (`1`–`9`), icônes vectorielles lisibles et état verrouillé/abordable.
     - *Mode Sélection (Tour / Rocher / Château)* : Remplace ou affiche contextuellement les actions sur l'objet sélectionné (Déblayer rocher, Améliorer Niv. 1→5 avec prévisualisation des stats, Ciblage prioritaire Premier/Fort/Proche, Vendre à 75 %, ou bouton « Lancer la vague » + « Soutien Aérien [Pub] »).
4. **Fin de Vague & Écrans de Bilan** : Notification discrète de sauvegarde automatique, attribution des PR sur vagues difficiles/boss, puis écran de Victoire (calcul des Étoiles et PR bonus) ou Défaite avec résumé statistique et relance immédiate.

### Identité Visuelle & Palette (Règle 60-30-10)

- **Direction esthétique** : Salle d'état-major tactique sombre, géométrique et haute lisibilité, 100 % dessinée en Canvas 2D sans fioritures décoratives inutiles ni badges pilules superflus.
- **Palette de couleurs** :
  - **60 % Surface dominante** : Ardoise profonde et gris acier (`#0B1120`, `#111827`, `#1E293B`) pour le terrain et le fond de l'arène.
  - **30 % Surfaces structurelles** : Panneaux de commande sobres (`#1E293B` / `#283548`), bordures fines (`1px solid rgba(148, 163, 184, 0.18)`), routes en asphalte/pierre tactique (`#334155`).
  - **10 % Accents haute visibilité** : Orange tactique (`#F97316`) pour les tirs cinétiques, explosions et actions primaires ; Cyan radar (`#06B6D4`) pour l'énergie Cryo/Tesla, les lignes technologiques et la portée ; Ambre or (`#F59E0B`) pour l'économie et les étoiles.
- **Typographie & Hiérarchie** :
  - Titres géométriques nets (`Barlow Condensed` / fallback sans-serif condensé) et texte d'interface lisible (`Plus Jakarta Sans` / system-ui), avec chiffres tabulaires (`font-variant-numeric: tabular-nums`) sur tous les compteurs d'Or, PR, PV et dégâts.
  - Contraste élevé ($\ge 4.5:1$), cibles tactiles $\ge 44\text{px}$ dans la barre basse sur mobile, et aucun élément d'état communiqué uniquement par la couleur (icônes et libellés textuels systématiques).

---

## 3. Décisions Produit & Compromis Techniques

- **Rendu Canvas 2D adaptatif + HUD DOM compact** :
  - *Approche choisie* : L'arène de jeu complète (grille, routes, rochers, château, tours orientables, pièges, projectiles, particules, barres de vie des ennemis, textes flottants de dégâts/or) est rendue à 60 FPS en Canvas 2D haute densité (`devicePixelRatio`), tandis que le bandeau supérieur, la barre d'action basse, la carte de campagne et l'arbre technologique utilisent des panneaux HTML/CSS responsives superposés proprement.
  - *Pourquoi* : Offre des contrôles accessibles au clavier, à la souris et au tactile mobile ($\ge 44\text{px}$) sans jamais sacrifier la fluidité des centaines de projectiles et particules sur Canvas.
  - *Alternative écartée* : Dessiner tous les menus et l'arbre de 18 nœuds uniquement sur Canvas, ce qui complique l'accessibilité mobile et la lisibilité du texte sur petits écrans.

- **Architecture des données compacte en JSON & Boucle déterministe à pas fixe** :
  - *Approche choisie* : Toutes les définitions des 5 cartes (grilles et points de passage), des 5 tours (courbes d'amélioration Niv. 1–5), des 4 pièges, des 8 archétypes ennemis + boss, et des 18 nœuds technologiques sont stockées dans des tables JSON compactes et data-driven. La simulation utilise un pas de temps normalisé multiplié par la vitesse (`x1`, `x2`, `x3`) avec sous-étapes de sécurité pour éviter que les projectiles ou ennemis rapides ne sautent les pièges en `x3`.
  - *Pourquoi* : Garantit un équilibrage fidèle entre `x1` et `x3`, un code lisible sans duplication, et une sérialisation triviale vers `localStorage`.

- **Audio procédural Web Audio API sans fichiers externes** :
  - *Approche choisie* : Synthétiseur léger intégré générant tirs de mitrailleuse, impacts lourds de mortier, impulsions cryo/EMP, détonations de mines, construction, gain d'or et fanfare de victoire/boss, avec bouton Mute persistant.
  - *Pourquoi* : Maintient le fichier 100 % autonome hors ligne et réactif dès la première interaction utilisateur.

---

## 4. Architecture Technique & Stratégie de Données

### Diagramme d'Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    STOCKAGE PERSISTANT (localStorage)                   │
│  • Campagne (étoiles par carte/difficulté, PR, mode Infini débloqué)    │
│  • Arbre Technologique (18 nœuds, niveaux 0..5, remboursement complet)  │
│  • Partie en cours (carte, vague, or, PV, tours, pièges, rochers)       │
└───────────────────┬─────────────────────────────────┬───────────────────┘
                    │ Lecture / Sauvegarde auto       │
                    ▼                                 ▼
┌───────────────────────────────────────┐ ┌───────────────────────────────┐
│      DONNÉES STATIQUES (JSON)         │ │    CONTRÔLEUR D'ÉTAT & UI     │
│  • 5 Cartes + générateur Infini       │ │  • Écran Campagne & Difficulté│
│  • 5 Tours (Niv. 1–5) & 4 Pièges      │ │  • Graphe Arbre Techno (18+)  │
│  • 8 Ennemis + Boss (vagues x5)       │ │  • Barre basse & Inspecteur   │
│  • 18 Nœuds Tech (4 branches)         │ │  • Hooks Pub / AdSense H5     │
└───────────────────┬───────────────────┘ └───────────────┬───────────────┘
                    │                                     │
                    └─────────────────┬───────────────────┘
                                      ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                     MOTEUR DE SIMULATION CANVAS 2D                      │
│  • Boucle rAF avec dt clampé et sous-pas (x1 / x2 / x3 / Pause)         │
│  • Pathfinding multi-routes + trajectoire directe aérienne (Drones)     │
│  • Tourelle du Château + Tours + Pièges au sol + Effets (Gel, Acide)    │
│  • Synthétiseur Web Audio API & Particules / Indicateurs tactiques      │
└─────────────────────────────────────────────────────────────────────────┘
```

### Modèle de Données & Mécaniques Clés

- **Les 5 Cartes + Mode Infini** :
  1. *L'Avant-Poste* (15 vagues) : 1 route en S classique, rochers modérés, idéal pour apprendre les synergies.
  2. *La Vallée des Rochers* (20 vagues) : Double virage serré, forte densité de rochers bloquant les meilleurs carrefours stratégiques (l'économie et le déblaiement sont centraux).
  3. *Le Carrefour* (25 vagues) : 2 points d'entrée distincts convergeant en Y devant le Château, imposant une défense sur deux flancs puis un goulet d'étranglement commun.
  4. *Ciel Enflammé* (30 vagues) : Vagues massives de Drones/Avions volant en ligne droite vers le Château (ignorant routes et pièges) combinés à des Tanks Blindés au sol.
  5. *La Citadelle Finale* (40 vagues) : 2 routes parallèles et entrecroisées, vagues mixtes complètes (Médecins, Transports, Sapeurs, Blindés, Aérien) culminant avec un Méga-Boss blindé multi-phases à la vague 40.
  6. *Mode Infini* : Débloqué après la Carte 5 ; sélectionne une arène avancée et génère des vagues infinies à mise à l'échelle exponentielle contrôlée avec boss réguliers et gains continus de PR.

- **Arsenal (5 Tours & 4 Pièges)** :
  - *Tours* : `Mitrailleuse` (cadence élevée, anti-infanterie), `Mortier Lourd` (obus balistiques AoE, perce-armure), `Tour Cryo / Radar` (aura/impulsion ralentissante et révélation), `Batterie Anti-Aérienne` (salves de missiles guidés exclusivement contre unités volantes, portée étendue), `Tour Sniper / Tesla` (débloquée dans l'arbre permanent : arc/tir haute vélocité à très longue portée, dégâts massifs monocible/boss). Chaque tour évolue du Niveau 1 au Niveau 5 avec évolution visuelle du canon/châssis sur Canvas.
  - *Pièges routiers* : `Mine Explosive` (explosion de zone puissante, usage unique), `Piques / Barbelés` (ralentit et blesse sur plusieurs passages via jauge de durabilité), `Piège Acide` (réduit durablement l'armure des Tanks/Boss + dégâts sur la durée), `Mine Cryo-EMP` (débloquée dans l'arbre permanent : immobilise totalement un groupe d'ennemis dans la zone pendant plusieurs secondes).

- **Bestiaire (8 Types + Boss)** :
  - `Éclaireur` (rapide, faible PV), `Soldat` (équilibré), `Tank Blindé` (armure absorbant les dégâts bruts sans perce-armure/acide), `Sapeur` (agile, très rapide, esquive partielle/résistance aux ralentissements), `Médecin` (aura verte soignant les alliés proches), `Drone / Avion` (volant tout droit vers le Château en ignorant route et pièges), `Transport de troupes` (libère 3 Soldats à sa destruction), et `Boss` uniques toutes les 5 vagues (dont le `Méga-Boss` final).

- **Grand Arbre Technologique Permanent (18 Nœuds sur 4 Branches)** :
  - *Branche Arsenal (5 nœuds)* : Dégâts des tours, Portée radar, Cadence de tir, Perforation d'armure, Déblocage & Maîtrise Tour Sniper/Tesla.
  - *Branche Pièges (4 nœuds)* : Rayon & Dégâts des mines, Durabilité des piques/barbelés, Réduction du coût des pièges, Déblocage & Durée Mine Cryo-EMP.
  - *Branche Château (4 nœuds)* : PV Max du Château, Régénération de PV par vague, Tourelle défensive intégrée au Château, Or de départ augmenté.
  - *Branche Économie & Stratégie (5 nœuds)* : +Or par élimination, Coût de déblaiement des rochers réduit, +Points de Recherche gagnés, Prime de lancement anticipé de vague augmentée, Remboursement à la revente des tours amélioré.

- **Hooks & Intégration H5 Games Ads** :
  - Fonctions globales exposées et clairement documentées : `onWaveComplete(wave)`, `onMapComplete(mapId)`, `onGameOver(score)`.
  - Bouton optionnel « Soutien Aérien : +50% Or ou +2 PR [Pub] » (limité de façon équilibrée par partie, simulant proprement le callback récompensé prêt pour Google AdSense H5 Games Ads).

### Contrôles Interactifs & Flux d'État

- **Souris & Tactile** : Un tap/clic sur un rocher ouvre sa fiche de déblaiement ; sur une case vide ouvre le placement rapide ; sur une route permet de poser un piège ; sur une tour affiche son cercle de portée exact, ses statistiques actuelles vs niveau suivant, son sélecteur de priorité de ciblage et les boutons Améliorer / Vendre.
- **Vérification finale** : Validation de la compilation et du rendu en environnement Vite sans erreurs TypeScript, tout en conservant `index.html` 100 % autonome et exécutable directement.
