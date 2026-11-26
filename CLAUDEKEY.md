# CLAUDEKEY — Belgian Roads (fiche de reprise pour Claude)

Dernière mise à jour : 26/11/2026 (Ave Maria). Projet de Michaël (tutoiement, français).

## Quoi
Jeu d'arcade web « Belgian Roads » : une voiture (2CV bleue) traverse la Belgique jusqu'à une frontière (France, Allemagne, Luxembourg, Pays-Bas). 4 bandes : 3 voies + bande d'arrêt d'urgence (BAU). Obstacles : nids-de-poule (une poule grimaçante jaillit avec des plumes), travaux, accidents, voitures en panne, camions, bouchons, ambulances qui arrivent par derrière, radars. Bonus : cornets de frites (bouclier auto ; 3 cornets = tempête qui balaie l'écran), gaufres (points), Roadstar (propulseurs, la voiture vole). 3 vitesses, plus vite = plus de points, flash radar en vitesse 3 (avertisseur avant). Folklore belge sur les ponts. 6 étapes en boucle avec difficulté croissante.

## Où
- Dépôt GitHub public : MikabouX/belgian-roads, branche `main` (seule branche utile).
- Site : https://mikaboux.github.io/belgian-roads/ — publié par GitHub Actions (`.github/workflows/pages.yml`) à chaque push sur `main` (source Pages = GitHub Actions).
- Ancien prototype v0.3 (vue de dessus) : artifact claude.ai KA8xGbqfoYvZVdW5MWo3JJ (archive, ne plus faire évoluer).
- Mac mini : dossier daté `~/Claude/20261126 Belgian Roads` (lisez-moi Word, copie figée du code).

## Code
Un seul fichier `index.html` (~1750 lignes), aucune bibliothèque. Police Overpass (Google Fonts).
- Constantes en tête du script : `LANE_X` (bandes, en mètres), `GEAR_SPEED`/`GEAR_SCORE`, `SKY` (6 ciels), `THEMES` (herbe, champs, décor par étape), `LEVELS` (route, villes, longueur, fréquence bouchons/travaux, folklore, thème), `FOLK_NAME`.
- Monde en mètres : x latéral, y hauteur, s position le long de la route ; caméra derrière la voiture, projection perspective maison (`FOC`, `ZP`, `ZFAR`).
- Logique : `startLevel`, `spawnRow` (tirage pondéré des obstacles), `stepWorld`, `update`, `crash`, `move`/`shift`, `useCornets`, `useRoadstar`.
- Rendu : `drawSky`, `drawGround`, `drawCar`/`drawTruck`/`drawAmb`/`drawPlayer`, fonctions `f…` (sprites low-poly), `collect` + `DL` (liste d'affichage triée du plus loin au plus près), `drawHen`, `drawWeather`, `draw`.
- Interface : écrans HTML `ovTitle`, `ovHelp`, `ovPause`, `ovLevel`, `ovOver`, `ovAd`, `ovShop` ; HUD en DOM (`drawHUD`).
- Stockage local (localStorage, protégé par try/catch) : `br_best` (record), `br_adfree`, `br_snd`, `br_vib`.
- Pub simulée : écran `ovAd` toutes les 3 étapes (`S.sinceAd`) et « Continuer (pub) » après game over ; achat sans pub simulé (`btnBuy`, réversible pour tester).

## Compiler / publier
Rien à compiler. Modifier `index.html`, tester en local (Playwright : `chromium.launch()`, ouvrir le fichier, cliquer `#btnPlay`), commit puis push sur `main` → en ligne en ~30 s (onglet Actions du dépôt).

## Pièges vécus
- GitHub Pages activé en « GitHub Actions » sans workflow = 404 : d'où `pages.yml`.
- Depuis Claude : impossible de créer un dépôt, d'activer Pages par API, de supprimer une branche ou de pousser un tag (403 proxy) → le demander à Michaël.
- L'adresse github.io n'est pas joignable depuis le shell cloud : vérifier le site via le navigateur intégré de Michaël.
- Les vibrations ne marchent que sur Android (pas dans un artifact ni sur iPhone).
- Pas de vraies marques ni de vraies personnes (Delhaize, Tesla, Elon Musk…) : noms inventés (« Roadstar », « Gaufres & Co »).

## Règles de Michaël
- Il rassemble ses remarques ; **aucune modification avant son GO**.
- Expliquer simplement (bases légères en programmation, veut comprendre).
- Fin de projet = rituel « Ave Maria ».
- Avant toute publication sur un store : checklist conformité (RGPD, mentions, politique de confidentialité).

## Pistes
Voir `PROCHAINE-VERSION.md`.
