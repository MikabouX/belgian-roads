# CLAUDEKEY — Belgian Roads (fiche de reprise pour Claude)

Dernière mise à jour : 09/12/2026 (v1.2 « Boss »). Projet de Michaël (tutoiement, français).

## Quoi
Jeu d'arcade web « Belgian Roads » : une voiture (2CV bleue) traverse la Belgique jusqu'à une frontière (France, Allemagne, Luxembourg, Pays-Bas). 4 bandes : 3 voies + bande d'arrêt d'urgence (BAU). Obstacles : nids-de-poule (une poule grimaçante jaillit avec des plumes), travaux, accidents, voitures en panne, camions, bouchons, ambulances qui arrivent par derrière, radars. Bonus : cornets de frites (bouclier auto ; 3 cornets = tempête qui balaie l'écran), gaufres (points), Roadstar (propulseurs, la voiture vole). 3 vitesses, plus vite = plus de points, flash radar en vitesse 3 (avertisseur avant). Folklore belge sur les ponts. 6 étapes en boucle avec difficulté croissante (≈ 1 min 30 à 3 min chacune, en trois temps : départ calme, milieu chargé, sprint final ; 2 points de passage). Une nouveauté débloquée par étape (`UNLOCK`), tout est débloqué au tour 2. Obstacles ajoutés en v1.1 : chauffards (doublent à gauche/droite, queue de poisson), pépé à 60, tracteur sur la BAU, caravane qui zigzague, camion qui sème des choux, convoi exceptionnel (2 bandes), brouillard/verglas/sanglier en Ardenne. Bonus ajoutés : pralines (invincible 5 s), speculoos (ralenti 4,5 s), pistolet (+1 vie, max 5), mayo-aimant (8 s). Après chaque frontière : un niveau bonus d'environ 40 s sans perte de vie (`BONUS` : fr péages, de Autobahn 300 km/h, lux jerrycans, nl piste cyclable). Boss final « le Chantier Éternel » à 80 % de la dernière étape de chaque tour (`startBoss`, `updateBoss`, `bossDrop`, `bossHit`, `drawBoss`) : pendant le combat la distance est gelée (`S.bossDist`) et rien d'autre n'apparaît ; il couvre deux bandes (`BOSS_X`), lâche des objets qui roulent à 66 % de ta vitesse (`drop:true`), recule (états arrive → fight → warn → charge → back → dead) ; il perd 1 PV par panneau « Fin de chantier » ramassé, 3 par tempête de frites. Écran de pause : canvas `aireCv` dessiné par `drawAire` (le gars de `guyScene`, canette rouge et blanche sans marque) ; même gars au bord de la route (déco `aire`, rare).

## Où
- Dépôt GitHub public : MikabouX/belgian-roads, branche `main` (seule branche utile).
- Site : https://mikaboux.github.io/belgian-roads/ — publié par GitHub Actions (`.github/workflows/pages.yml`) à chaque push sur `main` (source Pages = GitHub Actions).
- Ancien prototype v0.3 (vue de dessus) : artifact claude.ai KA8xGbqfoYvZVdW5MWo3JJ (archive, ne plus faire évoluer).
- Mac mini : dossier daté `~/Claude/20261126 Belgian Roads` (lisez-moi Word, copie figée du code).

## Code
Un seul fichier `index.html` (~1750 lignes), aucune bibliothèque. Police Overpass (Google Fonts).
- Constantes en tête du script : `LANE_X` (bandes, en mètres), `GEAR_SPEED`/`GEAR_SCORE`, `SKY` (6 ciels), `THEMES` (herbe, champs, décor par étape + 4 thèmes bonus `bfr`/`bde`/`blux`/`bnl`), `LEVELS` (route, villes, longueur `len`, points de passage `mid`, bouchons/travaux, folklore, thème, `bonus`), `BONUS` (niveaux bonus), `UNLOCK` et `NEWS` (nouveautés par étape), `RADIO`, `VMS`/`VMS_TH`, `END_TXT` (textes), `FOLK_NAME`.
- Monde en mètres : x latéral, y hauteur, s position le long de la route ; caméra derrière la voiture, projection perspective maison (`FOC`, `ZP`, `ZFAR`).
- Logique : `startLevel`, `startBonus`, `resetRun`, `spawnRow` (tirage pondéré, trois temps), `spawnBonusRow`, `stepWorld` (IA des voitures ; les objets `free:true` bougent dans `update`), `update`, `checkpoint`, `crash` (en bonus : perte d'objets, pas de vie), `move`/`shift`, `useCornets`, `useRoadstar`, `levelDone`, `bonusDone`. Bonus temporaires `S.star`, `S.slow`, `S.mayo` décomptés en temps réel dans `frame`.
- Rendu : `drawSky`, `drawGround` (route rouge en bonus nl), `drawVms` (panneaux à messages), `drawToll` (péage), `drawTracteur`/`drawCaravan`/`drawConvoi`/`drawIce`, sprites `fBoar`/`fChou`/`fVelo`/`fPraline`/`fBretzel`…, `drawCar`/`drawTruck`/`drawAmb`/`drawPlayer`, fonctions `f…` (sprites low-poly), `collect` + `DL` (liste d'affichage triée du plus loin au plus près), `drawHen`, `drawWeather`, `draw`.
- Interface : écrans HTML `ovTitle`, `ovHelp`, `ovPause`, `ovLevel`, `ovOver`, `ovAd`, `ovShop` ; HUD en DOM (`drawHUD`).
- Stockage local (localStorage, protégé par try/catch) : `br_best` (record), `br_adfree`, `br_snd`, `br_vib`.
- Pub simulée : écran `ovAd` toutes les 3 étapes (`S.sinceAd`) et « Continuer (pub) » après game over ; achat sans pub simulé (`btnBuy`, réversible pour tester).

## Compiler / publier
Rien à compiler. Modifier `index.html`, tester en local (Playwright : `chromium.launch()`, ouvrir le fichier, cliquer `#btnPlay`), commit puis push sur `main` → en ligne en ~30 s (onglet Actions du dépôt).
- Mise au point : `index.html#lv=3` expose `window.__br` (S, startLevel, startBonus, update, draw…) ; `#bonus` aussi. Pour simuler vite : `S.loop = 1` (tout débloqué), puis appeler `__br.update(.05)` en boucle. Attention : `update` ne fait pas vieillir les textes (c'est `updateFx`).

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
