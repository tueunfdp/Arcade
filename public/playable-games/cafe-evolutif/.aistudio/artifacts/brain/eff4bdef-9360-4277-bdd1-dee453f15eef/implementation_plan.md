# Café Évolutif : De la Charrette à la Galaxie

Création d'un jeu Idle Clicker HTML5 / Canvas 2D complet et addictif dans un unique fichier autonome (`index.html`), alliant une direction artistique *Cozy Vector Art* évolutive sur 4 époques, une boucle de simulation à 60 FPS, un synthétiseur audio procédural Web Audio API et une progression conçue pour plusieurs heures de jeu.

## Récapitulatif & Décisions de Démarrage

> [!IMPORTANT]
> Les questions de cadrage initiales ayant été passées, le plan adopte les options recommandées suivantes pour garantir fidélité au cahier des charges et qualité de jeu immédiate :
> - **Format technique** : Jeu complet 100 % autonome dans `index.html` (HTML5 Canvas 2D + CSS moderne + JS pur, zéro image externe), directement servi et compilable par l'environnement Vite existant.
> - **Équilibrage & Rétention** : Courbe de progression calibrée pour 3h+ de jeu avec déblocage progressif des 4 époques, premier Prestige à 1 M de pièces cumulées et gains hors-ligne.
> - **Accueil du joueur** : Écran titre animé superposé à la scène vivante du café (`Jouer` / `Reprendre`), suivi de la fenêtre de gains hors-ligne au retour d'une session.

---

## 1. Vue d'ensemble & Concept Fondamental

- **Ce que fait le jeu** : Le joueur débute avec une modeste charrette à expresso de rue et transforme son affaire en salon cosy, puis en empire urbain livré par drones, jusqu'à une station café galactique fréquentée par des clients extraterrestres.
- **Public cible** : Joueurs de jeux Idle / Clicker sur PC et Mobile recherchant une progression gratifiante, des retours visuels et sonores vivants à chaque clic, et une boucle stratégique long terme (recettes, multiplicateurs, Prestige).
- **Valeur clé** : Chaque achat transforme concrètement la scène Canvas 2D en direct (apparition des tables, baristas animés, flux de clients avec bulles de commande, livreurs à vélo, drones, vaisseaux spatiaux) tout en restant fluide et lisible même au-delà du sextillion (`Sx`).

---

## 2. Expérience Utilisateur & Design Visuel

### Parcours Utilisateur Clés
1. **Écran Titre (`TITLE_MENU`)** : Scène Canvas animée en arrière-plan, titre vectoriel SVG exclusif, bouton principal `Préparer le premier café` (ou `Reprendre la partie`), raccourci clavier `Espace` / `Entrée` et bascule audio.
2. **Jeu Actif (`PLAYING`)** :
   - **Desktop (≥ 1024px)** : Disposition en deux colonnes pleine hauteur (`100dvh`) — Scène Canvas 2D interactive à gauche (60 %) avec barre de statut minimaliste en haut (Pièces, Production/sec, Époque actuelle, Bouton Mute/Options) et panneau de gestion à droite (40 %) structuré en 5 onglets.
   - **Mobile (< 1024px)** : Scène Canvas 2D en haut (~40 % de hauteur utile) et panneau d'onglets fluide et défilable en bas (~60 %).
3. **Boucle Interactive & Événements** :
   - Clic direct sur la machine / scène ou bouton tactile principal pour préparer un café (animation de pression, particules de vapeur, pièces bondissantes `+X 🪙`).
   - Apparition aléatoire toutes les 45 à 90 s d'un **Client VIP** (costume doré) ou **Critique Culinaire** traversant la scène avec bulle dorée cliquable (pourboire massif ou *Frénésie Caféinée x3* pendant 20 s avec barre dorée).
   - **Modale Hors-Ligne** au chargement si l'absence dépasse 30 secondes : affichage de la durée et des gains accumulés avec `[Récupérer]` et `[Doubler x2 (Pub)]`.

### Identité Visuelle, Palette & Typographie
- **Direction artistique** : *Cozy Vector Art* 100 % vectoriel dessiné au Canvas 2D, évoluant chromatiquement avec les époques (tons chauds crème/expresso/menthe vers verre urbain doré, puis nuit cosmique néon ambré/cyan).
- **Système de couleurs (60-30-10)** :
  - *60 % Surface neutre* : Crème torréfiée (`#FAF6F0`) pour l'interface de gestion, ou ardoise cosmique (`#13111C`) lors du basculement de l'époque 4.
  - *30 % Surfaces structurelles* : Cartes parchemin chaud (`#FFFFFF` / `#F2EAE0`) avec bordures fines (`1px solid rgba(74, 44, 24, 0.10)`).
  - *10 % Accents* : Expresso profond (`#3B2314`), Doré torréfié (`#D97706`) pour l'or et le Prestige, Vert menthe (`#10B981`) pour les achats disponibles.
- **Typographie** :
  - *Titres & En-têtes* : `Fraunces` (serif chaleureux et artisanal).
  - *Interface & Corps* : `Plus Jakarta Sans` (lisibilité immédiate sur PC et mobile).
  - *Compteurs & Coûts* : `JetBrains Mono` avec `font-variant-numeric: tabular-nums` pour éviter tout tremblement de chiffres.
- **Discipline d'interface** : Zéro pilule décorative sur les métadonnées (séparateurs typographiques `·`), boutons sur une seule ligne (`whitespace-nowrap`), cibles tactiles ≥ 44px, zéro image externe fragile.

### Feedback & Audio Procédural
- **Web Audio API (zéro fichier MP3)** :
  - *Clic machine* : Bruit rose filtré (jet de vapeur bref) suivi d'un tintement de caisse clair (oscillateur triangle/sinus double harmonique).
  - *Achat / Amélioration* : Accord ascendant doux.
  - *Succès débloqué* : Pop joyeux + toast animé en bas/haut sans bloquer le clic.
  - *Client VIP* : Clochette cristalline à l'apparition et fanfare brève au clic.

---

## 3. Décisions Produit Clés & Compromis

- **Fichier unique `index.html` vs composants séparés** :
  - *Choix retenu* : Tout le jeu (styles CSS modernes, SVG du logo, moteur Canvas 2D, audio Web Audio, données JSON, sauvegarde et interface DOM) réside dans `index.html` avec une structure interne propre par sections.
  - *Pourquoi* : Respecte strictement la demande d'un livrable en un seul fichier autonome tout en restant 100 % compatible avec `vite build` / `vite preview` sans aucun conflit de dépendances.
  - *Alternative écartée* : Découpage multi-fichiers React qui aurait brisé la portabilité mono-fichier demandée.
- **Rendu Canvas 2D isolé + DOM réactif léger** :
  - *Choix retenu* : La boucle `requestAnimationFrame` (delta-time borné `Math.min(dt, 0.05)`) pilote uniquement le Canvas 2D et les compteurs numériques rapides, tandis que les listes d'achats ne se mettent à jour que lors de changements d'état ou à fréquence douce (10 Hz).
  - *Pourquoi* : Garantit 60 FPS constants sur mobile même avec des dizaines de clients, drones, particules de vapeur et pièces volantes.
- **Équilibrage exponentiel (`base * 1.15^n`) & Prestige progressif** :
  - *Choix retenu* : Coûts exponentiels à multiplicateur `1.15`, achats `x1` / `x10` / `Max` calculés par somme géométrique exacte, premier Grain d'Or à `1 M` de gains totaux dans la partie (`floor(cbrt(totalEarnings / 1e6))` ou formule progressive claire), et bonus permanents de Franchise achetables avec les Grains d'Or.
  - *Pourquoi* : Offre une courbe fluide sans mur bloquant entre 0 et 3h+ tout en rendant chaque vente de franchise immédiatement gratifiante (+25 % par Grain d'Or + bonus de départ).

---

## 4. Architecture Technique & Stratégie de Données

### Diagramme d'Architecture Système

```
┌────────────────────────────────────────────────────────────────────────┐
│                       ÉTAT GLOBAL & PERSISTANCE                        │
│  localStorage (auto-save 5s) · Horloge Hors-Ligne · Export/Import JSON │
└───────────────┬────────────────────────────────────────┬───────────────┘
                │                                        │
                ▼                                        ▼
┌───────────────────────────────┐      ┌─────────────────────────────────┐
│     MOTEUR DE SIMULATION      │      │     SYNTHÉTISEUR WEB AUDIO      │
│  · Boucle 60 FPS (dt borné)   │─────▶│  · Vapeur / Caisse / Pop / VIP  │
│  · Calcul CPS & Clic Manuel   │      │  · Gestion Mute persistant      │
│  · Événements VIP & Frénésie  │      └─────────────────────────────────┘
│  · Formateur K/M/B/T/Qa/Qi/Sx │
└───────┬───────────────┬───────┘
        │               │
        ▼               ▼
┌───────────────┐  ┌─────────────────────────────────────────────────────┐
│   CANVAS 2D   │  │              INTERFACE DOM RESPONSIVE               │
│  (Scène Live) │  │  · Contrôles Clic & Boosts AdSense (Hooks H5)      │
│               │  │  · Onglet 1 : Assistants (x1 / x10 / Max)           │
│ · Ère 1..4    │  │  · Onglet 2 : Recettes & Menu (6 paliers)           │
│ · Clients/VIP │  │  · Onglet 3 : Améliorations (Clic & Production)     │
│ · Livreurs/   │  │  · Onglet 4 : Succès (26 objectifs +2% chacun)      │
│   Drones/OVNI │  │  · Onglet 5 : Franchise / Prestige (Grains d'Or)    │
│ · Particules  │  │  · Modales : Hors-Ligne · Export/Import · Titre     │
└───────────────┘  └─────────────────────────────────────────────────────┘
```

### Modèle de Données Compact (Tableaux JSON Intégrés)

- **Assistants (8 paliers)** :
  1. `Table Supplémentaire` (augmente aussi le nombre de tables et clients assis visibles)
  2. `Barista Automatique` (anime des baristas derrière le comptoir)
  3. `Machine Expresso Double`
  4. `Pâtissier` (booste fortement les recettes Croissant & Gâteau)
  5. `Livreur à Vélo` (déclenche des passages de vélos devant la vitrine)
  6. `Drone de Livraison` (fait décoller des drones porteurs de gobelets)
  7. `Plantation de Café` (multiplicateur global + badge/compteur visuel de plantations)
  8. `Base Café Spatiale` (débloque/alimente l'Ère Galactique et les vaisseaux livreurs)
- **Recettes du Menu (6 paliers)** : `Expresso` (départ) → `Cappuccino` → `Bubble Tea` → `Croissant Chaud` → `Gâteau Chocolat` → `Café Cosmique`. Chaque déblocage multiplie la valeur de chaque service et enrichit les bulles de commande au-dessus des clients.
- **Améliorations (Upgrades)** : Multiplicateurs de clic (`Machine Double`, `Moulin en Or`, `Turbo Vapeur`, `Pression Quantique`, etc.) et multiplicateurs ciblés par assistant/époque.
- **Succès (26 objectifs)** : Paliers de clics, quantités d'assistants, recettes débloquées, clients VIP attrapés, gains cumulés, premier Prestige — chacun offrant `+2 %` de production globale permanente avec notification toast animée.
- **Prestige & Bonus Permanents** : Vente de la franchise réinitialisant la partie en échange de **Grains d'Or** (`+25 %` chacun à vie) + boutique de Franchise permanente (*Démarrer avec 1 Barista*, *Cafétéria Express*, *Aimant à VIP*, *Ristourne Fournisseurs -10 %*).
- **Hooks AdSense H5 Games** : Fonctions dédiées et documentées (`onAdRewardBoost()`, `onAdDoubleOffline()`, `onAdVipBus()`, `onPrestige()`) reliées aux boutons *"Boost Production x2 (3 min)"*, *"Attirer un Bus de VIP"* et *"Doubler x2 (Pub)"*.

### Flux d'Évolution Visuelle des 4 Époques

```
[Époque 1 : Stand de Rue] ──(1er Barista / Table)──▶ [Époque 2 : Salon Cosy]
  · Charrette bois + auvent                             · Vitrine chaleureuse + tables
  · Clic machine = vapeur + pièces                      · Clients + bulles + Baristas
                                                               │
[Époque 4 : Café Galactique] ◀──(Base Spatiale / Haut Niv.)── [Époque 3 : Empire Urbain]
  · Espace étoilé + planètes                             · Building moderne + néons doux
  · Vaisseaux + clients aliens                           · Vélos + Drones + Plantations
```
