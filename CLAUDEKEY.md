# CLAUDEKEY — Belgian Roads (fiche de reprise pour Claude)

Dernière mise à jour : 29/12/2026 (en ligne : v2.25.0 sur `main`, Apple TV 0.17.0 sur `appletv` ; à l'essai, en attente du GO : v2.26.0 sur `v2.10`, 0.18.0 sur `appletv-compte`). Projet de Michaël (tutoiement, français).

## Quoi
Jeu d'arcade 3D, web et Android. Une petite auto traverse la Belgique jusqu'aux frontières. 4 bandes : 3 voies et la bande d'arrêt d'urgence (BAU). 6 étapes × 2 tours, 3 étoiles chacune, 4 bonus à l'étranger, 6 détours, un boss (le Chantier Éternel, à 84 % de la dernière étape), le Ring sans fin, un garage (6 véhicules), un album (8 folklores, 33 mots). Trois langues. Ni pub ni achat (décision de Michaël, 23/12/2026).

## Où
- Dépôt public MikabouX/belgian-roads, branche `main`. Site : https://mikaboux.github.io/belgian-roads/ (dossier `www/`). Ancienne v1.2 (`/v1/`) retirée du site le 26/12/2026 ; elle reste dans l’historique git.
- Page d'essai privée (artefact claude.ai) : https://claude.ai/artifact/7GAwoa9UYS2u6ifLFuBNTL
- Mac mini : code dans `~/Claude/GitHub/belgian-roads`, compilation par « Menu Claude.command » (script `~/Claude/Outils/compiler-belgian.sh`).

## Code (`src/js/`)
| Fichier | Rôle |
|---|---|
| `data.js` | Tous les réglages : bandes, ciels, paysages, étapes, objectifs, bonus, véhicules, prix |
| `game.js` | Règles pures, sans image ni son. État `S`. Envoie des événements (`emit`) : sfx, msg, pop, burst, mode, theme, boss, folk, word, radio, vib… |
| `models.js` | Modèles 3D fabriqués par code (`Builder`). 4e canal de couleur = matière : PAINT (teintée par la couleur de l'objet), GLASS, GLOW (lumineux), METAL, MATTE |
| `figures.js` | Figures sculptées, lues dans `www/modeles.bin`. Trois niveaux de détail selon la distance (`PALIERS`) ; le modèle simple de `models.js` ne sert que si le fichier manque |
| `scenery.js` | Silhouettes de villes (canvas), panneaux, ponts, tunnel, péage |
| `ciel.js` | Ciel (dégradé, soleil, lune, étoiles, nuages), brume teintée par le soleil, orage lointain, gouttes de pluie |
| `vif.js` | Les gens qui bougent : marche, salut, danse, applaudissements (calculés par la carte graphique) |
| `render.js` | three.js : route courbée dans le shader (`bendW`), sol, lumières, particules, caméra, qualité automatique, vues `game`, `garage`, `aire`, `station` ; `thumb()` pour les vignettes. `put()` range les objets lointains (`OMBRE`) dans un lot sans ombre |
| `detours.js` | Règles des six détours et de la station-service : rangées, objets, boutons d'action, saut, figures, mouette, dragon |
| `balade.js`, `modeles-balade.js`, `rendu-balade.js` | « Baby on board » (détour `balade`, v2.11) : règles et déroulé des deux scènes (`S.scene`, mode `balade`, temps dans `T`), modèles, dessin et caméra |
| `modeles-detours.js`, `rendu-detours.js` | Modèles 3D et dessin des détours et de la station |
| `villes.js`, `modeles-ville.js` | Plans des villes du niveau caché (canaux, rues, parcs, relevés sur OpenStreetMap), maisons alignées le long des rues, grands bâtiments, carte de Belgique, atelier |
| `place.js`, `place-gens.js`, `place-ecran.js` | La visite de la Grand-Place : lecture de `www/place.bin` et matières, passants et pigeons, écran et commandes |
| `libre.js`, `rendu-libre.js`, `modeles-survol.js`, `villes-survol.js` | Le vol libre : règles et carte, dessin, modèles, plans des lieux en plus |
| `etiquettes.js` | Place des noms sur la carte entre deux villes (module pur) |
| `modeles-parc.js` | Le parc animalier de Cambron |
| `pierre.js`, `modeles-details.js` | Matières des villes vues du ciel ; pièces sculptées ajoutées aux monuments |
| `vol.js`, `modeles-vol.js`, `rendu-vol.js`, `vol-ecran.js` | Le niveau caché : règles du vol et du saut, bâtiments, dessin et caméra, écran et commandes |
| `ambulance.js` | Chemin de l'ambulance (module pur) : 5,5 s devant elle, sur quatre bandes |
| `issue.js` | « Toujours une issue » : calcule si la route reste jouable |
| `audio.js` | Musiques (`www/audio`, boucles parfaites via `loopStart` à 0,3 s) et bruitages fabriqués en direct |
| `ui.js` | Écrans, compteurs, messages, gestes, touche retour (`brBack`), encoche (`brInsets`) |
| `store.js` | Sauvegarde sur l'appareil, clé `br2` |
| `lang/` | Textes fr, nl, en : mêmes clés dans les trois fichiers |

Bonus (v2.5) : speculoos (`S.slowOn`, ralenti `SLOW`) et mayonnaise (`S.mayo`) durent 60 s au plus (`GARDE`), moins si un choc coûte une vie (`crash()` les retire, événement `lost`). `reste()` et `coffre()` font passer cornets, fusées, vies et bonus d'un niveau à l'autre (`D.stock`). Praline = mode ODIN (`S.star`, 5 s, événements `odin` et `strike`, éclairs dans `drawOdin`). La fusée reste temporaire : en vol, rien ne touche la voiture.

Chauffard (v2.1) : il choisit sa bande dès son arrivée (`warn` 2,1 s) ; `headBeam()` éclaire cette bande sur la route, `mirror()` la dessine dans le rétroviseur (droite = droite). Huile de friture : `useGrease()`, touche G, flaque sur sa bande et les deux voisines, à partir de Valenciennes (`greaseOpen`) ; recharge 9 s, plus rapide avec les cornets ramassés (`GREASE.frite`). L'ambulance passe toujours.

Boss (v2.2, réglages `FINAL` dans data.js) : à 84 % de l'étape d'Anvers, `startRavito()` (8,5 s, route vide, tout est aspiré : vies, frites, fusées, cuberdons), puis `startBoss()`. Le canon à babeluttes se tire au bouton d'action, 2 s de recharge (`FINAL.tir`), 10 touches (tempête de frites = 2) ; le combat dure une trentaine de secondes. À la 10e, `startFinale()` : mode `finale`, script `SCENE` dans game.js, dessin `drawFinale()` et caméra `finCam()` dans render.js. L'étape se termine là, sous le panneau de la frontière. Un toucher passe la scène après 3,6 s. `AP` (render.js) donne par véhicule la place du canon, du coude et de la portière : à compléter pour tout nouveau véhicule.

Coup de flanc (v2.4) : dans `update()`, un choc dont l'écart latéral vient de se fermer (`px0`) est un choc de côté : `pousser()` envoie la voiture hors de la route sans coûter de vie (types `POUSSE`) ; dans les détours, `ecarte()` la décale. Par l'avant, ou contre un camion, une caravane, un tracteur, un convoi : une vie. Test : `node tools/flanc.mjs`.

iPhone (réuni à `main` le 26/12/2026 ; l'ancienne branche `iphone` peut être supprimée) : `ios/` = enveloppe Swift sans dépendance (une page WKWebView qui lit `www/` sous l'adresse `jeu://app/`), identifiant `com.mikaboux.belgianroads`, iOS 16 au moins, portrait. La progression est recopiée dans les réglages de l'appli (iOS peut vider les données d'une page) et sur le compte iCloud (voir « La partie sur le compte »). Le numéro de version vient de `package.json`. Essai : GitHub, « Compiler et essayer l'appli iPhone » (`tools/essai-iphone.sh`). Envoi à TestFlight : sur le Mac, Menu Claude, choix 18 (`~/Claude/Outils/envoyer-belgian-iphone.sh`).

Ambulance (v2.7) : `trajet()` choisit la suite de bandes la moins encombrée. Elle ne quitte sa bande qu'après avoir doublé le joueur ; si tout est bouché elle patiente derrière (`a.tient`), prend une bande ouverte ou repasse plus tard. Les véhicules `CEDE` s'écartent à 120 m (`cede()`), une voiture peut se ranger sur la bande d'urgence puis revient (`reprend()`). En dernier recours, celui qui la bloque part dans la berme. Test : `node tools/ambulances.mjs 10` (avant : 7 obstacles traversés par ambulance, maintenant 0,1 à 0,2).

Série de cuberdons (v2.7, `SERIE` dans data.js) : `serie()` fait monter la note ; après la plus aiguë, 5 cuberdons d'affilée rendent une vie (10 la fois suivante, puis 15 dans la même étape), ou 500 points si la jauge est pleine. Roue de secours (`roue`, `ROUES` = 2 au plus) : `S.roues` agrandit `maxLives` et suit dans `reste()` ; on repart toujours avec trois vies au moins.

Élan (v2.7) : un poids lourd à deux bandes ou plus, atteint d'un seul geste, se décale d'une place (`bousculer()`) et la voiture prend la sienne ; sans place à côté, ou si c'est une caravane ou un tracteur, il part dans la berme. Juste à côté, un grand geste ne compte pas : le choc coûte et la voiture rebondit. `o.pare` : le camion barre le passage tant qu'il est à notre hauteur (`barre()`). Test : `node tools/serie.mjs`.

Canettes (v2.4, réglages `CANETTE` dans data.js) : débloquées quand le cuistax est au garage, 13 cuberdons pièce (ou bac de 24), réserve `D.cans` (99 au plus), 6 offertes. `useCanette()` (bouton `kB`, touche B) lance droit devant ; `updateJets()` : une canette écarte une voiture, trois un poids lourd ou une touche de boss, le convoi s'en moque, amende de 300 devant la police. Test : `node tools/canettes.mjs`.

Entrées d'autoroute (v2.3, réglages `ENTREE` dans data.js, à partir de la 2e étape) : `addEntree()` décide la bretelle 595 m à l'avance (une entrée `kind:'entree'` dans `S.bridges`), `rangee()` laisse la place autour de l'insertion. `updateInsere()` : le chauffard (`type:'insere'`) passe par `rampe` → `coupe` (il se rabat à 16 m et freine) → `file`, ou `sage` s'il ne peut pas couper sans enfermer le joueur. `o.vise` = bande visée, éclairée en orange 1,4 s avant. Image : la bretelle est peinte dans le sol (`uEnt`), la glissière et les poteaux s'effacent devant elle.

Toujours une issue (v2.2.2, `src/js/issue.js`, module pur) : `projette()` calcule où sera chaque véhicule dans les 20 s, `murs()` compte les moments sans aucun chemin pour un humain (0,3 s pour changer de bande, 0,4 s pour regarder). `spawnRow()` ne garde une rangée que si elle n'ajoute aucun mur aux trois vitesses ; une voiture ne se rabat pas et un chou ne tombe pas si ça ferme la route ; `degager()` (4 fois par seconde) change un peu l'allure d'un véhicule si un mur se forme quand même. Tout nouvel obstacle doit avoir `hit`, `s`, `l`, `w`, `x`, `spd` justes pour être vu par ce calcul.

Bouton d'action (v2.5) : `action(n)` dit quoi faire et si c'est prêt, `useAction(n)` le fait. Sur la route : phares (`PHARES`, police devant quand on roule sur la BAU), huile, canon. Dans les détours : `PRET`, `actionDetour()`. Le RAVeL a deux boutons (saut et sonnette). Côté choisi dans les réglages (`D.cote`). Touches E et K. Réparer après une panne : `prixRetour()`, réglage `REPARE`. Un chou (`toucheChou`) ralentit et vide 8 cuberdons (`CHOU`).

Détours (v2.5) : décrits dans `BONUS` avec `detour:1` (véhicule `car`, objet `item`, actions `act` et `act2`, objectifs `obj`, étape à finir `apres`), liste `DETOURS`. Étoiles sous la clé `d-<nom>`. Un mur de promeneurs porte `mur` : `issue.js` l'ignore, il est fait pour être sauté. Personne n'est jamais blessé : les gens sautent de côté (`plonge`). `S.saut` et `S.haut` : le saut ; `S.figure` : la figure en l'air ; `S.doudou` : le dragon, qui vise (`vise`), fouette (`fouette`), puis est pris. Décor : `decoDetour()`. Sol : `THEMES.sol` 1 digue, 2 pavés, 3 eau, 4 chemin. Test : `node tools/detours.mjs 20`.

« Rentrer en train » (v2.5.4) : écran `train`, vue `quai` (`RD.quai`, `RD.cameraQuai`), textes `L.quai`. Une canette par `GORGEE`, le retard affiché augmente de 3 minutes à chaque fois.

Luxembourg : à 58 m de la fin, `S.auto` range la voiture, `startSortie()` prend la bretelle, puis mode `station` (`updateStation`, dessin `RD.station`).

Didacticiel (v2.9) : `src/js/didacticiel.js` (ordre dans `ETAPES`, décor dans `DECOR`, reprise après un raté dans `RETOUR`), textes `L.tut`, contrôle par `node tools/didacticiel.mjs`. Frein devant un radar : `radarDevant()` et `RADAR`.

Apple TV : ne plus compiler ni vérifier sur GitHub (demande de Michaël, 27 décembre 2026) ; il compile sur son Mac avec le menu 19.
Manette Apple TV : L1 et R1 amènent la voiture au bord en une fois (`bord()`), R2 fait la deuxième action.
Mode bébé, « pour ton ket » (refait en v2.26.0 à la demande de Michaël) : un petit avion au-dessus du pays du vol libre et des bonbons volants à ramasser ; l'ancienne route du Ring n'existe plus. Entrée en tout petit sur l'accueil (`.ket`, texte `ket` : « pour ton ket », « voor je ketje », « for your little one ») ; l'ancien raccourci marche encore (Réglages, cinq touches rapides sur le titre ; Apple TV : cinq fois Lecture/Pause ou X). `src/js/bebe.js` (règles : la guirlande de bonbons suit le virage de l'avion, l'aimant, l'altitude automatique, les surprises), `src/js/bebe-ecran.js` (deux flèches, compteur, sortie : 2 s sur « Parents », ou Menu/Retour/Échap trois fois), `src/js/modeles-ket.js` (sucette, papillote, petite aile), dessin dans `rendu-libre.js` (`bonbons`). Pendant ce vol, `S.vol.bebe` et `S.bebe` sont le même objet, et rien ne compte dans le vol libre. Textes `bebe…` dans `src/js/lang`. Contrôle : `node tools/bebe.mjs`. Une surprise par bouton (`acteBebe`) : A looping, B pouët, X feu d’artifice, Y et bas pluie de frites, L1 et R1 tonneau, R2 et haut turbo ; sur téléphone, cinq boutons ronds. La phrase « Allez gamin, ramasse des cuberdons pour papa. » est de Michaël : ne pas y toucher.
Frites (27 décembre 2026, demande de Michaël) : les cornets ne protègent plus, ils ne servent qu'à la tempête (trois cornets) et à chauffer la friteuse. Friterie ambulante (`FRITERIE`, `friterie()`, `tempetePrete()`) : tempête gratuite avec 10 s de mayonnaise, une fois par minute (`S.tempT`), friteuse toujours chaude ; le char en profite aussi. Mode ODIN : 10 s (`ODIN`), la voix de Victor ne dit plus la durée. Avec `tools/humain.mjs`, le jeu est nettement plus dur sans ce bouclier.
Vies et arrivée (27 décembre 2026) : jauge pleine au départ de chaque niveau, une roue de secours par niveau (`S.roueAt`), dix vies au plus (`VIES`). Fin d'étape : sans frontière (Bruxelles, Mons), la voiture prend toujours la sortie (`apresArrivee()`, `videLaFin()`) ; avec frontière, le niveau bonus démarre tout de suite sous le panneau du pays (`passeFrontiere()` dans ui.js) et les étoiles de l'étape se voient après. Anvers garde sa scène finale avant le bonus. Contrôle : `node tools/arrivee.mjs`.

Niveau caché complet (27 décembre 2026, v2.13.0) : départ d'Ostende, quatorze villes, le Cinquantenaire, puis le saut sur la Grand-Place (seize lieux, environ douze minutes, le bouton « Passer » accélère une visite). Trois mini-jeux : anneaux (Bruges), slalom entre montgolfières (Louvain), ponts de la Meuse (Dinant). Il s'ouvre par la carte « ??? » de l'onglet Détours quand toutes les étoiles brillent (`secretOuvert`), ou, sur Apple TV, par cinq appuis sur Y dans les réglages (`essaiVol` dans tv.js). Les deux mènent à la liste des lieux (`lieux()` dans ui.js) ; un lieu seul (`debutVol(i)`) ne donne pas de récompense.
Titine volante (`volante`) : offerte à la fin du voyage entier (`offreVolante`). `survol()` dans game.js : au-dessus de tout, sans choc ni amende, et par-dessus les portiques et ponts (`PASSE`). Les friandises montent avec elle. Pas de sans-faute avec elle, comme le Char-Lemagne. Contrôles : `tools/vol.mjs`, `tools/volante.mjs`.
Villes et bâtiments ajoutés : `villes-suite.js` (plans, reliefs) et `modeles-lieux.js` (monuments).
Déroulement : tableau `ETAPES` dans vol.js, une carte de Belgique entre chaque lieu. Pour ajouter un monument : une ville dans `VILLES` (points relevés sur le plan, fonction `plan` pour l'orientation), ses bâtiments dans modeles-ville.js, une étape dans `ETAPES`, un lieu dans `LIEU` (rendu-vol.js) et sa fiche dans `L.vol.lieux`. Les maisons sont posées une fois (`preparVille`, pendant la carte), rien n'est recalculé à chaque image.
Ouvriers farfelus (27 décembre 2026) : neuf saynètes sur les chantiers (`saynete()` dans render.js, modèles `ch_*` dans tools/sculpture/chantiers.py) : cartes, barbecue, bain dans la benne, sieste, bowling, danse, tricot, pêche dans le nid-de-poule, trampoline. Un sac mélangé évite de revoir la même trop vite. Jamais d'alcool.

Vitesses (v2.10) : quatre sur les étapes et la route sans fin (`GEAR_SPEED`, `vitesses()`), trois ailleurs ; bonus bloqués à 150 km/h (`fige`, `LIMITE`), sauf l'Allemagne.

Routes bonus (v2.10) : `src/js/fourche.js` (`planBonus` place péages et séparations, `rangeeBonus` pose les objets, `borne()` interdit de changer de côté). Réglages dans `BONUS` : `peages`, `nPeages`, `fourche`. L'écartement de la route n'est qu'à l'image (`fou()` dans `bendW`, `uFou`). Gain = objets × `S.bonus.mult`. Le multiplicateur = flèches vertes franchies (`verts`), ou le chronomètre en Allemagne (`chrono`, `CHRONO`, `chronoTick`). Contrôle : `node tools/bonus.mjs`.

Chemins étroits (v2.10) : `etroit` dans `BONUS` (RAVeL, terril) → `regleVoies()` ne garde que les bandes 1 et 2 (`VOIE`), `bord` dans `THEMES` pour le dessin. Descente du terril : `pente` dans `BONUS`, uniforme `uPen` (courbe `pR`, flanc de montagne dans `terr()` et `terrain()`), plaine `vallee()`. Contrôle : `node tools/detours.mjs`.

Basculement de circulation (v2.9) : `src/js/bascule.js` (`BASC`, `prevoitBascule`, `poseBascule`, `ecart(s)`). Le jeu garde ses bandes ; c'est le décor qui se décale (`dec()` dans les shaders de `render.js`, `drawBascule`). La bande d'arrêt y est fermée par l'objet `separ`. Contrôle : `node tools/bascule.mjs`.

Consignes parlées (v2.9) : `audio.consigne()`, fichiers `www/audio/radio/fr-t-*`, `fr-tb-*`, `fr-tr-*`, `fr-l-*` ; textes tirés de `L.tut` et `L.lecons` par `tools/radio/consignes.mjs`, puis `coupe.py` et `sortie.py`. Toute consigne modifiée doit être réenregistrée.

Mini-leçons (v2.9) : `src/js/lecons.js` (`LECONS_ECLAIR` : quand, bouton, geste, ralenti ; `NEUF` : nouveautés placées d'office dans chaque étape), textes `L.lecons`, déjà vues dans `D.vus`. Toute nouvelle fonction du jeu y prend sa ligne. Contrôle : `node tools/lecons.mjs`.

Info trafic parlée (v2.9) : `audio/radio/<langue>-<annonce>.mp3` (annonce = région + rang dans `L.radio`, ou `n` + étape pour `L.news`), `VOIX` et `radio()` dans `audio.js`. Changer ou déplacer une phrase de `fr.js` oblige à refaire son enregistrement. Outils : `tools/radio/coupe.py` puis `sortie.py`. Une annonce par étape, contrôlée par `node tools/radio.mjs`.

Musiques (v2.8) : `AIR`, `AIR_ETAPE`, `AIR_BONUS`, `airPays` dans `ui.js` ; `quai` suit `perdu` (`SUITE`), `accueil` sert aussi à la scène finale. `tools/musique.py` ne sert plus que pour `perdu`. Les grandes boucles se chargent à la demande (`prepare`) et 200 secondes au plus restent décodées en mémoire. Sur le web, elles sont gardées hors ligne après la première écoute (cache `brm-` de `sw.js`). Sources sur le Mac : `~/Claude/Le prisme/Musique/Musiques Belgian Roads`. Crédits obligatoires dans `www/licences.txt`.

Monde en mètres : x latéral, s le long de la route. Dans la 3D : z = -(s - S.pos), le joueur est à z = -10 (`ZP`).

Figures sculptées (v2.6, lot 1 de la réfection des images) : folklore des ponts, quatre spectateurs (`fan` à `fan4`), cuistax (`p_cuistax` pour le joueur, `q_cuistax` allégé pour la circulation). Une figure par fichier dans `tools/sculpture/` ; `python3 tools/sculpture/fabrique.py [noms]` refait `www/modeles.bin` (finesse réglée dans `M`), puis **toujours** `node tools/sculpture/lointain.mjs` (versions du lointain), `npm run build` et `python3 tools/icones.py folk_<nom>` pour l'album. Garder nom, place et taille de l'ancien modèle. Toujours laisser le modèle simple dans `DEFS`. Plan complet des 8 lots : https://claude.ai/artifact/3vaQMZDpYafTmbrcfKX4wp. Poids mesuré : +18 à +29 % de triangles sur les ponts, 60 images/s sur le téléphone de Michaël.

## Apple TV (`tv/`, branche `appletv`)
Le jeu du téléphone (`src/js`) tourne **sans modification** dans JavaScriptCore (tvOS n'a pas de moteur web), sur un petit navigateur maison :
| Fichier | Rôle |
|---|---|
| `tv/pont/pont.c` | WebGL 2 → OpenGL ES 3, dessin des couches de l'interface, accès au son |
| `tv/pont/son.c` | la partie de Web Audio dont `audio.js` a besoin (oscillateurs, filtres, compresseur…) |
| `tv/js/navigateur.js`, `son.js`, `dom.js` | canvas 2D, minuteries, `localStorage`, `AudioContext`, mini-document HTML |
| `tv/js/mise.js`, `styles.js`, `dessins.js` | mise en page 1920 × 1080, habillage télé (dialecte CSS réduit : `CONV`), jauges ; chaque élément `couche` est une image redessinée seulement quand elle change |
| `tv/js/page.js`, `textes.js` | squelette de la page (mêmes `id` que `src/index.html`), textes à la manette |
| `tv/js/tv.js` | assemblage, navigation dans les menus, commandes |
| `tv/Jeu/Appli.m`, `toile_apple.m` | enveloppe Apple TV : écran, manette, télécommande, son, sauvegarde (`NSUserDefaults`) |

- **Nouvel écran ou nouvelle classe CSS dans `ui.js`/`style.css` : ajouter sa règle dans `tv/js/styles.js`.** Nouvel `id` dans `src/index.html` : l'ajouter dans `tv/js/page.js`. Nouvelle consigne qui dit « glisse » ou « touche » : la traduire dans `tv/js/textes.js` (et `MUETTES` pour la voix).
- `node tv/fabrique.mjs` refait `tv/ressources/tv.js` : **à lancer et à enregistrer après tout changement de `src/js`** (le Mac n'a pas Node).
- Essai sous Linux avec le même moteur JavaScript, sans accélérateur : `bash tv/essai/essai.sh images dossier scénario.js` ; `MUET=1` mesure le calcul sans dessiner (4 à 5 ms par image), `SON=fichier.raw` enregistre le son. Essai dans une Apple TV virtuelle : GitHub, « Compiler et essayer le prototype Apple TV ».
- Icône en couches et bannière : `python3 tv/icones.py`. Version : `tv/version.txt`. Envoi à TestFlight : Mac, Menu Claude, choix 19 (`~/Claude/Outils/envoyer-belgian-tv.sh`), même fiche App Store Connect que l'iPhone.
- Disposition en route (0.2.1) : rien au milieu de la route. `#tut` et `#intro` à droite, `#radio` à gauche, messages courts `.m` en haut dans le ciel (plus bas si le rétroviseur ou le boss est là : classes `retro` et `chef` sur `#hud`), `#toast` tout en bas. Attention aux noms de classe partagés dans `styles.js` : `.folk` est à la fois l'album et un ton de message.
- La branche `appletv` contient `v2.10` (bus, combi, Char-Lemagne) depuis le 27/12, avant leur mise en ligne.
Deuxième passage des images (27 décembre 2026, lots 2 à 7, sur `v2.10`, pas encore publié) : une centaine de modèles refaits. `auto.py` (outils de carrosserie : `Auto.tole`, `vitre`, `peau`, `trait`, `roue`, `mot`), `voitures.py`, `titine.py`, `camions.py`, `gens.py`, `objets.py`, `detours.py` (niveaux spéciaux, char, immeuble, nid-de-poule) ; chaque fichier a son dictionnaire `FAB`. Même recette (fabrique.py, lointain.mjs, build, icones.py). `modeles.bin` est maintenant compressé (gzip + différences) ; les deux outils savent le relire. Ces modèles portent `m:1` : vraies matières (vitres, phares, mat) ; les figures du lot 1 n'ont pas `m` et gardent leur aspect verni. L'ombre se fait avec le niveau moyen (`userData.ombre`). `pilote` = le conducteur de la Titine, dessiné à part (caché pendant le boss et la finale). Trois maisons : `house`, `house2` (Ardenne), `house3`, choix dans `MAISONS` (render.js). Restent simples (déjà bons) : façades, appartements, quais, éoliennes, pylônes, panneaux, glace, hochet, tétine ; la foule reste toujours en version moyenne ; lot 8 (images du Play Store, bannière, icône) à faire.

## Le vol libre (v2.23.0, `tools/survol`)
Depuis la v2.26.0, sa carte n'apparaît dans les Détours que quand tout est gagné (`store.libreOuvert`, la même condition que le niveau caché : 19 sans-faute). Le pays, lui, sert aussi à la carte entre deux villes et au mode bébé.
Demande de Michaël du 28/12/2026 : « une très grande map, libre où on peut voler en avion, avec les monuments répartis d'une manière plus ou moins correcte, pas trop d'espace entre chaque mais un petit peu quand même », et la Grand-Place retirée des Détours (elle reste la surprise de la fin du voyage en voiture volante ; `dev.place()` l'ouvre encore pour les essais). L'avion est un petit biplan, pas la Titine volante : le niveau caché reste une surprise.
- **Fabriquer la carte** (13 s) : `node tools/survol/fabrique.mjs` écrit `www/survol.bin` (relief, forêts, 85 000 objets, villes, hauteurs à ne pas traverser) et `www/img/survol_sol.webp` (distances à l'eau, aux autoroutes, aux petites routes). `node tools/survol/plans.mjs` peint `www/img/survol/*.webp` (plan de chaque ville). À relancer si un plan de ville, un modèle de maison ou `geo.mjs` change. `apercu.mjs` donne les tracés pour un dessin rapide.
- **Géographie** : `geo.mjs`. Vraies coordonnées à 80 m par unité, puis les villes trop proches s'écartent (`ECART`) et le pays suit (`tire`). Ajouter un lieu : une ligne dans `LIEUX`, une ville dans `VILLES`, une fiche dans `vol.lieux`, un nom dans `vol.villes` (trois langues).
- **Règles** : `libre.js`, contrôlées par `node tools/libre.mjs` (six pilotes, dont un kamikaze). `pierre(x, s)` = la plus haute chose en un point. `besoin()` regarde 150 m devant : l'avion monte ou s'écarte seul, sinon il rebondit.
- **Raccord des sols** : les villes à collines et le pays partagent la même fonction `commun()` dans `fabrique.mjs` ; `libre.mjs` contrôle qu'il n'y a pas de marche à leurs bords.
- **Dessin** : `rendu-libre.js`. Le sol est peint par le shader d'après les distances ; chaque objet tient en 8 entiers courts lus tels quels par la carte graphique ; la campagne d'alentour est recopiée par carrés de 256 m (`seme`). Pas de courbure de route : `uBC.w = 2`. Petite carte dans la scène (`view.mini` = où la mettre), pour servir aussi sur Apple TV.
- **Le parc animalier** (v2.24.0) : Michaël a cité un vrai parc ; le jeu montre l'abbaye de Cambron, sa tour, ses étangs et un parc animalier de notre invention, sans le nom ni le logo du parc (règle des marques).
- **La carte entre deux villes** (v2.24.0) : c'est le même pays, vu de très haut (`uV.z`, `posePaysVu`). `etiquettes.js` place les noms sans qu'ils se touchent ; contrôle : `node tools/etiquettes.mjs` (6 écrans, 3 langues). Atlas des plans : `www/img/survol_plans.webp`, écrit par `plans.mjs`. L'ancienne maquette ne sert plus que si le pays n'a pas pu se charger.
- `survol.bin` et ses images ne sont pas téléchargés d'avance par la version web : gardés la première fois (`build.mjs`).

## Les monuments vus du ciel (v2.24.0, `src/js/pierre.js`, `src/js/modeles-details.js`)
Demande de Michaël du 28/12/2026 : « pour chaque monument de la visite guidée [...] beaucoup plus de détails un peu comme la grand-place actuellement ».
- **Matières pour tous** : `pierre.js` reconnaît la matière à la couleur et à la pente (pierre, brique, ardoise, tuile, vitre sombre) et la peint dans le shader, sans image. Un disque sombre qui n'est pas une vitre se fait en `METAL`. Les maisons (`MURS`) reçoivent des fenêtres sur leurs murs nus. Collines et falaises : `matTerre` dans `rendu-vol.js`, même roche dans le sol de `rendu-libre.js`.
- **Ombre des creux** : `node tools/monuments/ombres.mjs` (15 s, compile `ombres.c`) écrit `www/ombres.bin`. **À relancer dès qu'un modèle de monument change**, avec `node tools/survol/fabrique.mjs` (hauteurs à ne pas traverser).
- **Pièces sculptées** (v2.25.0 : tous les monuments) : `modeles-details.js` (Bruges), `modeles-details-nord.js` (Gand, Anvers, Malines, Louvain, Cinquantenaire) et `modeles-details-sud.js` (Liège, Bouillon, Dinant, Namur, Villers, Waterloo, ascenseur, Mons, Tournai) ajoutent à un modèle existant (`D.<nom>`), dans son repère, avec la boîte à outils `pieces.js` (cordons, corbeaux, gargouilles, statues, remplages, arcs-boutants, portails, crochets, lampes…). Pour incliner puis tourner une pièce, passer par `yx(a, t)` : l'ordre des angles du moteur est l'inverse. Un nouveau fichier de pièces s'importe dans `rendu-vol.js`, `ombres.mjs` et `fabrique.mjs`.
- **Poids** : 30 000 à 130 000 triangles par monument. `Dense` (`models.js`) partage les sommets : trois fois moins de mémoire, cinq fois plus vite à fabriquer. `userData.base` marque la fin du modèle simple : au loin, `rendu-libre.js` ne dessine que lui (au-delà de 420 à 620 m, et sur la carte).
- **Longues pièces** : le monde est courbé sommet par sommet. Une pièce de plus de 20 m posée au sol (eau, quai) se découpe en tronçons, sinon le sol passe par-dessus.

## La partie sur le compte (v2.22.0, `src/js/compte.js`, `apple/`)
Demande de Michaël du 28/12/2026 : progression partagée entre iPhone et Apple TV par iCloud clé-valeur, sans écran de connexion ; Android suivra avec Google Play Jeux ; rien ne passe d'Apple à Google ; le web garde sa sauvegarde locale.
- **Fusion** : `compte.js` ne fait que du calcul. Une copie = étoiles, sans-faute, scores, records, véhicules, figures, mots, lieux survolés (`survol`), carnet des cuberdons, moment du dernier effacement (`eff`). On garde le meilleur et on réunit ; l'ordre et les répétitions ne changent rien. Contrôle : `node tools/compte.mjs` (téléphones et télé imités, au hasard) — l'écrire d'abord, coder ensuite.
- **Cuberdons** : `D.compte.livre` = une ligne par appareil `[total gagné, total dépensé]`, qui ne fait que monter ; solde = tous les gagnés - tous les dépensés, jamais sous zéro à l'écran. Le jeu continue d'écrire `D.cubs` comme avant : `note(D)`, appelé par `save()`, porte la différence au carnet. Ne jamais additionner deux soldes.
- **Appareil** : un nom tiré au hasard par sauvegarde (`D.compte.id`). `D.compte.app` (l'`identifierForVendor`, qui ne quitte pas l'appareil) sert à voir qu'une sauvegarde a été copiée sur un autre appareil : nouvelle ligne au carnet.
- **Tout effacer** : `eff` prend l'heure du moment ; toute copie plus ancienne est ignorée partout et retirée du compte.
- **La formule** (v2.25.0, `src/js/formule.js`, contrôle `node tools/formule.mjs`) : effacer demande d'écrire « Tabula Rasa 🪄 ». Majuscules et espaces en trop acceptés, baguette obligatoire (Michaël y tient). Petit clavier du jeu pour la télé, la manette et les claviers sans baguette. Dans la même case, « Tabula Plena 🪄 » ouvre tout (`plein()` dans `store.js` : étoiles, sans-faute, véhicules, figures, mots) sans toucher aux scores, aux records, aux cuberdons ni aux réglages : les classements restent justes. Le secret n'est raconté qu'à la toute fin des crédits (`L.ui.tresor`).
- **Restent sur l'appareil** : réglages, véhicule au volant, couleurs, canettes en stock, pouvoirs gardés, tutoriel et mini-leçons vus.
- **Pont** : l'appli pose `window.BRCompte = { appareil, cases, dit(message) }` ; le jeu envoie `{ nom, copie, retire }`, `{ etape, ring }`, `{ classements }` ; l'appli appelle `brCompte(copies)` quand un autre appareil a joué et `brSansClassement()` si Game Center manque. Une case iCloud par appareil (`partie.<nom>`) : personne n'écrase la copie d'un autre.
- **Apple** : `apple/Compte.m` sert à l'iPhone et à l'Apple TV. `apple/Jeu.entitlements` liste les droits ; la signature (`ios_sign.py` sur le Mac) ne garde que ceux-là et s'arrête avec un message clair s'ils ne sont pas activés chez Apple. Game Center ne montre sa page de connexion que si le joueur touche la coupe de l'accueil.
- **Essai avant mise en ligne** : Menu Claude, choix 21 = branches `v2.10` (iPhone) et `appletv-compte` (Apple TV) vers TestFlight ; 18, 19 et 20 envoient toujours `main` et `appletv`. À la sortie : `v2.10` vers `main`, `appletv-compte` vers `appletv`.
- **Classements** : `com.mikaboux.belgianroads.etape` (meilleur `D.score`, sans détours ni Ring) et `com.mikaboux.belgianroads.ring` (`D.bestEndless`). Réglages exacts : `boutique/fiche-app-store.md`.

## Fabriquer et tester
- `npm install` puis `npm run build` (esbuild) → `www/`. three est bloqué en 0.186.
- `node tools/simule.mjs 8 1` : un pilote joue toutes les étapes sans affichage (2e nombre = adresse, 0,35 = joueur moyen).
- `node tools/impasses.mjs 10` : compte les impasses de chaque étape aux trois vitesses (v2.2.1 : 2,4 par partie ; v2.2.2 : 0,17 ; v2.5.0 : 0,04). À lancer après tout changement d'obstacles.
- `node tools/humain.mjs 80 6 1 .18` : joueur aux réflexes humains (étape, tour, retard). **À regarder avant de publier un réglage** : le pilote de `simule.mjs` réussit tout et cache la difficulté. Repères v2.5.0, tour 1, sur 60 : étape 2 : 40, étape 3 : 49, étape 5 : 30, étape 6 : 32 (v2.4.0 mesurée le même jour : 43, 46, 28, 33).
- `node tools/detours.mjs 20` : règles des détours, puis deux joueurs et recherche d'impasses. `node tools/regles.mjs` : règles de la v2.5. `node tools/langues.mjs` : mêmes textes dans les trois langues.
- Dans la page : `#dev` expose `window.__br` ; `#dev-stop` ne démarre pas la boucle (vignettes).
- `python3 tools/icones.py` (vignettes), `tools/icones-appli.py` (icônes, à partir de `boutique/icone-source.png`, image de Michaël recadrée sans l'Atomium), `tools/captures.py` (images du Store ; il faut `/tmp/overpass.ttf`, la police en graisse 850), `tools/musique.py` (musiques, depuis les partitions du Prisme).

## Android (`android/`)
Une WebView plein écran, sans permission internet (WebViewAssetLoader), vibrations par le pont `BRNative`. `com.mikaboux.belgianroads`, minSdk 24, targetSdk 36. GitHub Actions compile l'appli à chaque push et l'essaie sur un téléphone virtuel (indicatif : le 23/12/2026, le parcours complet a réussi une fois, et l'émulateur s'est arrêté pendant la conduite trois autres fois, avec son dessinateur logiciel SwiftShader 4.0 ; cause non établie, **à vérifier sur un vrai téléphone Android**) ; ces APK-là sont signés avec une clé d'essai. La version Google Play se compile sur le Mac avec la clé d'envoi de Michaël (la même que Time2Relax et Broke to Goat). Jamais de clé ni de mot de passe dans le dépôt.

## Pièges vécus
- **Double publication** : le réglage Pages du dépôt est encore « Deploy from a branch », donc GitHub publie aussi la racine à chaque push, et la dernière publication gagne (site en 404 pendant quelques minutes le 23/12/2026). `pages.yml` attend la fin de l'autre publication, et `index.html` à la racine n'est qu'une page d'attente. Solution propre : Settings → Pages → Source → « GitHub Actions » (à faire par Michaël).
- Le shell cloud ne peut pas joindre dl.google.com (pas d'Android ici), github.io, ni télécharger les artefacts d'Actions ou les fichiers d'ElevenLabs.
- Impossible depuis Claude : créer un dépôt, activer Pages, supprimer une branche, pousser un tag → le demander à Michaël.
- Couleur d'un modèle : une partie PAINT non blanche est multipliée par la couleur de l'objet ; utiliser METAL pour du brillant non teinté.
- Croix rouge interdite sur l'ambulance (emblème protégé) : elle porte « 112 ».

## Règles de Michaël
Il rassemble ses remarques, aucune modification avant son GO. Expliquer simplement. Fin de projet = « Ave Maria ». Avant un store : sa liste de conformité.

Véhicules ajoutés le 27/12 (v2.12.0) :
- Bus à deux soufflets « Le Tantôt » (v2.17.0, d'après une photo de Michaël, sans nom ni logo réels) : `p_bus` (avant), `p_busmil` (milieu), `p_busarr` (arrière), `p_bussouf` (soufflet), reliés par `suiteBus` et `arriereBus` dans `render.js` ; sculpture dans `camions.py` ; son jaune pâle est `jaune` dans `data.js`. Avantage `bande` : bande d'arrêt d'urgence permise, et coup de balai (`BALAI`, `updateBalai` dans `game.js`).
- « Le combi » de police : `V.p_combi`, avantage `police` : jamais flashé, ni radar ni bande d'arrêt d'urgence.
- « Le Char-Lemagne » : `V.p_char` (caisse) et `V.p_chart` (tourelle, sert aussi de canon face au boss). Avantage `char` : `atout(k)` lui donne tous les autres, `ecrase` le rend indestructible, `large()` l'élargit, réglages dans `CHAR` (tir avant, canon arrière à chaque montée de vitesse, bond de 280 m avec une fusée). Pas dans les routes bonus. Ne s'achète pas (`offert:true`) : `store.offreChar` le donne quand on a toutes les étoiles du jeu (`ETOILES` = 57 : deux tours de six étapes et sept niveaux spéciaux), avec l'écran « Mode Gros Bill ! » ; une sauvegarde qui les avait déjà toutes le reçoit au lancement.
Noms et dessins inventés : ne jamais mettre le nom, l'insigne ou le logo d'une vraie société de transport ou d'un vrai corps de police.

Sans-faute (27/12) : `D.parfaits` dans `store.js`, noté par `noteParfait` quand les trois étoiles viennent de la même partie (jamais avec le Char-Lemagne) ; classe CSS `super` pour les étoiles brillantes. 19 sans-faute (`PARFAITS`) doivent ouvrir un niveau caché : sa carte « ??? » existe (`secret()` dans `ui.js`), le niveau lui-même reste à créer, Michaël choisit l'idée.

Décor (v2.18.0) : hautes herbes et fleurs dans `herbe.js` (un seul lot, défilement fait par la carte graphique, rien par image côté processeur) ; arbres, haies, lisières et rocher de Dinant dans `tools/sculpture/verdure.py` (feuilles à la fin du modèle, champ `f`, allégées par `lointain.mjs`) ; bandes de haies et murs posées par `addDeco` (poids dans `THEMES.deco` : `haie`, `lisiere`, `mur`) ; façades de près dans `modeles-rue.js` (de loin, les façades simples). Deux matières en plus : `TEINTE` (feuillage, couleur par exemplaire) et `BRIQUE` (motif de briques dans `render.js`). Mesure du poids : environ 160 000 à 270 000 triangles par image.

Ciel (v2.19.0) : `www/img/nuages.webp` et `nuages_pluie.webp` sont calculés par `python3 tools/ciel/ciel.py` (une vingtaine de minutes ; `ciel.py pose` refait seulement les images à partir du calcul). Rouge = lumière du haut, vert = clarté du ciel, bleu = soleil bas, transparence = couverture ; les couleurs viennent de `SKY[…].nu` dans data.js. L'image couvre un demi-tour et se répète ; chaque étape la décale.

Les gens (v2.19.0) : `tools/sculpture/vivants.py`, pose neutre imposée (épaules 1,28 m, coudes 1,04, hanches 0,80, genoux 0,45). Chaque point porte son membre dans l'octet de matière (matière + 8 × membre). Pour les dessiner : `vivant(nom, [phase, marche, bras, tête], x, y, z, …)` au lieu de `put` ; phase négative = le modèle regarde vers -z ; bras : 0 ballants, 1 en l'air, 2 salut, 3 danse, 4 applaudit. Tout nouveau nom doit être reconnu par `VIFS` dans vif.js.

Circulation (v2.19.0) : `car0` à `car7` dans `tools/sculpture/voitures.py` ; le tirage au sort se fait sur 8 (game.js, balade.js, bebe.js). Plage : `tools/sculpture/plage.py` et `M.cabines` (modeles-detours.js), placée par `decoDetour` (detours.js).
Chauffards éjectés (v2.16.0) : objectif `fous`, à la place des ric-rac (`near`, supprimés). `compteFou` compte chaque chauffard sorti par le joueur (huile, flanc, canette, frites, étoile, canon, char) ; `fournitFous` en envoie jusqu'à ce que l'objectif soit atteint (réglages `FOUS`).
Voyage (v2.15.0) : les étapes suivent la carte, de la mer à la Hollande (`LEVELS` : bxl Ostende → Ring, mons, val, ard, liege, anv). La première part des polders (`theme:'cote'`) et change de décor dans le tunnel (`tunnel`, `vers`). Les sauvegardes d'avant sont reclassées (`reclasse`, drapeau `ordre`). Carte du menu : `carte.js` (`TRAJET`, `DETOUR_LIEU`, `VILLES`), dessinée sur une toile, avec des points HTML `.pt` par-dessus ; partagée avec l'Apple TV.
Chauffeurs (v2.15.0) : le baraki au volant est un modèle à part, `pil_<véhicule>` (`tools/sculpture/equipage.py`, table `PIL` dans `render.js`) : il disparaît du siège quand le héros descend, au final. Sa famille reste sur le cuistax (`famille()`).

Char-Lemagne (v2.15.0) : `price:100000`, toujours offert avec les 57 étoiles (`offreChar`). `complet()` dans store.js : avec lui, les trois étoiles brillent même gagnées en plusieurs parties. Niveaux spéciaux : `S.blinde` quand il est au volant (`auChar`), `objDetour` allège temps et figures. Contrôle : `node tools/char.mjs` (joueur au hasard).

## La Grand-Place à pied (`tools/place`)
Mode `S.mode = 'place'`, ouvert par `UI.dev.place()` ou la carte « Détours ». Tout est chargé en entrant et rendu en sortant (`liberePlace`). Repère : est = x, nord = -z, en mètres, plan OpenStreetMap (crédit dans `www/licences.txt`).
Fabrication (dossier de travail /tmp/gp, meshoptimizer dans /tmp/gp/mo) : `python3 cuisson.py` (ce qui se voit, lumière ; `brouillon` pour aller vite), `python3 passants.py`, `python3 export.py`, `node export.mjs` (écrit `www/place.bin`), `python3 textures.py` (images `www/img/place_*.webp` ; le ciel vient de `dome.c` : `gcc -O3 -march=native -ffast-math -DSPP=10 dome.c -lm -lpthread`, puis `dome 4096 1024 /tmp/gp/dome4k.raw`).
Fichiers : `forme.py` (géométrie), `facade.py` (fenêtres, corniches…), `ornements.py` (statues et mobilier répétés), `maisons_*.py` et `gothique.py` (les façades, mesurées sur photos), `ensemble.py` (plan, rues, sol, mobilier, zone de marche). Aucune photo n'est dans le jeu. Textes des maisons : `L.place.infos` = [nom, sous-titre, texte, détail 1, détail 2…] ; les positions des détails sont dans `REPERES` (place-ecran.js), dans le même ordre : autant de points que de détails. Le contour et les pastilles : `repere()` dans place.js.
L'arrivée du niveau caché : `atterrissage()` (place-ecran.js), appelée par `arrivee()` (ui.js) dès la phase « monte ». Elle charge la place derrière le noir, prend l'image à 40 m du sol, puis ouvre `ecranPlace` avec `depart` et `suite`. L'écran du vol dort pendant ce temps (`dort`).
Sur Apple TV, `src/js/outils.js` confie la décompression au pont (`__outils`, tv/pont/pont.c) ; le banc `tv/essai/essai.sh` se lance avec `GALLIUM_OVERRIDE_CPU_CAPS=avx` si le processeur de la machine le fait s'arrêter.
