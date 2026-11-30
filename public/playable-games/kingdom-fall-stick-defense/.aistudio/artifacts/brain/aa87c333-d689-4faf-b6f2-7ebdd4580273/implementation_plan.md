# Kingdom Fall: Stick Defense

Un jeu complet de défense de château en HTML5 Canvas 2D, fidèle au gameplay physique de *Defend Your Castle*, entièrement autonome dans un seul fichier portable et traduit intégralement en français.

### User Review & Critical Decisions

> [!IMPORTANT]
> Les choix structurants ci-dessous reflètent vos réponses lors de la phase de clarification et servent de référence directe pour l'implémentation.

- **Format de livraison** : Un fichier `index.html` 100 % autonome et portable (HTML, CSS, logique Canvas 2D et synthétiseur Web Audio API intégrés, sans aucune ressource externe).
- **Direction atmosphérique** : Ambiance *Crépuscule royal* (ciel dégradé violet sombre vers pourpre, lune dorée auréolée, lueur de torches sur les remparts, ombres nettes).
- **Rythme et équilibrage** : Progression *Équilibrée*, fidèle à *Defend Your Castle* (montée progressive de la pression, poids des ennemis exigeant la synergie entre main, garnison et améliorations).
- **Second sort actif** : *Éclair Divin* (frappe céleste déclenchant des arcs électriques en chaîne sur un groupe d'ennemis, avec temps de recharge).

---

### 1. Overview & Core Concept

- **Ce que fait le jeu** : Le joueur incarne la main souveraine défendant une forteresse médiévale à droite de l'écran contre des vagues quotidiennes (« Jours ») d'envahisseurs stickmen arrivant par la gauche. Il saisit les assaillants à la souris ou au doigt, les projette dans les airs pour les écraser au sol ou les percuter entre eux, tout en développant sa garnison automatique et ses pouvoirs royaux entre chaque journée.
- **Public cible** : Joueurs sur ordinateur (souris + raccourcis clavier) et mobile/tablette (tactile fluide) appréciant les jeux d'arcade physiques et de gestion de vagues.
- **Valeur clé** : Une physique de lancer nerveuse et lisible à 60 FPS, couplée à un arbre d'amélioration visuellement connecté en 3 branches et à une évolution graphique tangible du château.

---

### 2. User Experience & Visual Design

- **Parcours utilisateur clé** :
  1. **Écran d'accueil (`TITLE_MENU`)** : Titre *KINGDOM FALL: STICK DEFENSE*, résumé visuel des commandes (Attraper & Lancer, Sorts, Garnison), affichage du *Jour max* et *Meilleur score* sauvegardés, bouton « Commencer la Bataille » et bouton Mute.
  2. **Phase de combat (`PLAYING`)** : Vague active sur le Canvas plein écran. Le joueur saisit les stickmen (ou active un sort depuis la barre inférieure puis clique sur la cible), observe ses archers, mages et maçons opérer sur le château, et suit la jauge de vague restante.
  3. **Écran d'entre-vagues (`ROUND_SUMMARY`)** : À l'issue de chaque Jour, ouverture du *Conseil du Royaume* affichant l'or récolté, l'action « Réparer le Château », le bouton d'extension publicitaire « Réparation Gratuite / +50% Or [Pub] », et l'arbre d'amélioration en 3 branches reliées par des connecteurs, puis le bouton « Lancer le Jour Suivant ».
  4. **Défaite (`GAME_OVER`)** : Si les PV du château tombent à zéro, affichage du bilan (Jour atteint, score final, record battu) et bouton « Rejouer » réinitialisant proprement toute la partie sans recharger la page.
- **Identité visuelle & thème** :
  - *Direction esthétique* : Silhouettes nettes à fort contraste sur décor vectoriel crépusculaire peint en Canvas 2D — atmosphère médiévale noble sans surcharge décorative ni effet néon générique.
  - *Palette 60-30-10* :
    - **60 % Arène & Ciel** : Dégradé crépusculaire (`#130924` → `#2B1644` → `#52275A`), sol herbeux sombre (`#1B3327`), silhouettes rocheuses lointaines.
    - **30 % Surfaces structurelles & Château** : Pierre sombre (`#2D3142`), acier/ardoise (`#3E4C5E`), forteresse dorée/obsidienne (`#1F2430`), panneaux UI semi-opaques ardoise nuit (`#161224`).
    - **10 % Accents d'action** : Or royal (`#F59E0B`), lune pâle (`#FDE68A`), braise feu (`#EF4444`), éclair azur (`#38BDF8`), alerte critique (`#DC2626`).
  - *Typographie & hiérarchie* : Titres médiévaux empattés (`Cinzel`, repli `Palatino Linotype` / `Georgia`), textes d'interface linéaires lisibles (`Plus Jakarta Sans`, repli `system-ui`), et compteurs chiffrés en monospace tabulaire (`tabular-nums`) pour une stabilité visuelle parfaite pendant le combat.
- **HUD & Contrôles** :
  - *Bandeau supérieur discret* : Jour actuel, barre de PV du château avec valeur numérique (`PV: 100/100`), compteur d'Or, Score, et bouton Audio (Muet/Actif).
  - *Barre inférieure compacte* : Emplacements des deux sorts actifs (*Boule de Feu* `[1]` et *Éclair Divin* `[2]`) avec icône vectorielle, coût/cooldown visuel clair et état « Prêt » / « Ciblage... ».
  - *Ciblage tactile et souris* : Zones d'appui $\ge 44\text{px}$, curseur personnalisé « Main royale » indiquant la saisie active, les prises multiples ou un ennemi trop lourd (« Trop lourd ! »).

---

### 3. Key Product Decisions & Trade-Offs

- **Rendu 100 % Canvas 2D vectoriel + UI HTML/CSS intégrée (sans images externes)**
  - *Approche retenue* : Dessin procédural complet du décor, du château évolutif, des défenseurs et des stickmen articulés en Canvas 2D, associé à des modales HTML/CSS réactives pour l'arbre d'amélioration.
  - *Pourquoi* : Garantit le respect strict de la portabilité mono-fichier (`index.html`), un chargement instantané hors ligne, une netteté infinie sur écrans Retina (`devicePixelRatio`) et un accès accessible aux boutons d'amélioration.
  - *Alternative écartée* : Génération d'images externes ou dépendances npm côté client, qui casseraient l'autonomie du fichier unique.
- **Moteur physique à fenêtre de vélocité glissante**
  - *Approche retenue* : Enregistrement des 5 dernières positions horodatées du pointeur pendant le maintien pour calculer un vecteur de projection fidèle au geste au moment du relâchement, avec gravité, traînée et rebond/collision entre stickmen.
  - *Pourquoi* : Offre la sensation immédiate et précise de *Defend Your Castle*, tant à la souris qu'au doigt sur mobile.
- **Synthétiseur Web Audio API sans fichiers audio**
  - *Approche retenue* : Génération dynamique d'enveloppes d'oscillateurs et de bruit filtré (choc au sol, corde d'arc, coup sur la porte, explosion, éclair, tintement d'or) initialisée au premier geste utilisateur.
  - *Pourquoi* : Zéro latence, zéro asset externe, contrôle instantané du mode Muet.
- **Persistance locale et hooks de monétisation**
  - *Approche retenue* : Sauvegarde automatique dans `localStorage` (`kingdomFall_bestDay`, `kingdomFall_bestScore`), et exposition globale de `onWaveEnd(day)` et `onGameOver(day)` clairement commentées ainsi qu'un flux simulé prêt à être remplacé pour le bouton `[Pub]`.
  - *Pourquoi* : Permet d'intégrer Google AdSense H5 Games Ads ultérieurement en quelques lignes sans modifier la boucle de jeu.

---

### 4. Technical Architecture & Data Strategy

```
┌──────────────────────────────────────────────────────────────────────┐
│                       index.html (Autonome)                          │
├──────────────────────────────────┬───────────────────────────────────┤
│  Couche Présentation & Modales   │      Moteur Canvas 2D (60 FPS)    │
│  ──────────────────────────────  │      ───────────────────────────  │
│  • HUD Supérieur (Jour, PV, Or)  │  • Scène Crépuscule & Lune        │
│  • Barre des Sorts (Bas)         │  • Château évolutif (3 paliers)   │
│  • Écran Titre / Game Over       │  • Défenseurs (Archers/Mages/Maç.)│
│  • Conseil du Royaume            │  • Physique Stickmen & Collisions │
│    └─ Arbre 3 Branches + SVG     │  • Projectiles, Feu & Éclairs     │
└───────────────┬──────────────────┴─────────────────┬─────────────────┘
                │                                    │
                ▼                                    ▼
┌───────────────────────────────┐    ┌─────────────────────────────────┐
│    État Global & Progression  │    │  Sous-systèmes Périphériques    │
│    ─────────────────────────  │    │  ─────────────────────────────  │
│  • Machine d'états (GameState)│    │  • AudioEngine (Web Audio API)  │
│  • Niveaux des 3 Branches     │    │  • InputManager (Souris/Tactile)│
│  • localStorage (Records)     │    │  • Hooks: onWaveEnd / onGameOver│
└───────────────────────────────┘    └─────────────────────────────────┘
```

- **Modèle d'état & entités** :
  - `GameState` : `'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY' | 'GAME_OVER'`.
  - `castle` : `hp`, `maxHp`, `wallTier` (0: Bois/Pierre initiale → 1: Murs de Pierre → 2: Murs d'Acier → 3: Forteresse Royale), `masonsLevel`, `treasuryLevel`.
  - `garrison` : `archersCount` (0 → 5), `fireArrowsLevel`, `fireRateLevel`, `magesLevel`.
  - `kingPower` : `strengthLevel` (débloque le soulèvement des Géants et Béliers), `multiGrabLevel` (1 → 2 → 3 prises simultanées), `fireballLevel`, `lightningLevel`.
  - `enemies[]` : `type` (`soldier`, `assassin`, `giant`, `ram`, `boss`), coordonnées, vélocité `(vx, vy)`, `state` (`MARCHING`, `ATTACKING`, `GRABBED`, `AIRBORNE`, `FALLEN`), `peakY`, `weight`, `burnTimer`, `animPhase`.
  - `projectiles[]` & `effects[]` : flèches paraboliques, projectiles arcaniques, chaînes d'éclairs, ondes de choc, particules (sang stylisé, poussière, étincelles, braises) et textes flottants.
- **Correspondance interactions → état** :
  - *Saisie & lancer* : `pointerdown` recherche jusqu'à `maxGrab` ennemis portables dans le rayon du curseur ; `pointermove` met à jour leur position et alimente l'historique de vélocité ; `pointerup` applique l'impulsion pondérée par *Force Titanesque* et passe en `AIRBORNE`.
  - *Atterrissage & chocs* : À l'impact au sol (`y >= groundY`), calcul de la hauteur de chute (`groundY - peakY`) pour infliger des dégâts proportionnels ou un écrasement fatal ; en vol, détection de collision entre un ennemi lancé et ses pairs pour les renverser.
  - *Ciblage de sort* : Cliquer sur un sort disponible bascule `activeSpell` en mode ciblage ; le clic suivant sur le Canvas déclenche *Boule de Feu* (dégâts de zone + brûlure) ou *Éclair Divin* (cible principale + rebonds en chaîne sur 4 à 6 ennemis proches) et lance le temps de recharge.
  - *Arbre d'amélioration (3 branches avec lignes SVG)* : Chaque nœud vérifie ses prérequis et le solde d'or, déduit le coût, incrémente le niveau, recalcule immédiatement les statistiques et met à jour les défenseurs et l'apparence du château.
  - *Cycle de vagues & hooks* : Quand tous les ennemis du Jour sont vaincus, appel à `onWaveEnd(day)`, sauvegarde des records en `localStorage`, et affichage du Conseil du Royaume ; à `castle.hp <= 0`, appel à `onGameOver(day)` et transition vers l'écran de défaite.
