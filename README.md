# Belgian Roads

Le jeu de voiture 100 % belge : traverse le pays en évitant les nids-de-poule, les travaux éternels, les bouchons et les dikkeneks.

**Jouer :** https://mikaboux.github.io/belgian-roads/

Gratuit, sans publicité, sans achat, jouable hors ligne. En français, néerlandais et anglais. Sur iPhone et Apple TV, la partie suit le joueur par iCloud, avec deux classements Game Center.

## Commandes
| Geste | Clavier | Action |
|---|---|---|
| Glisser ← → ou toucher un côté | ← → | Changer de bande |
| Glisser ↑ ↓ | ↑ ↓ | Trois vitesses |
| Bouton frites (à 3 cornets) | Espace | Tempête de frites |
| Bouton fusée | Entrée ou F | Voler au-dessus du trafic |
| Bouton d'action, à gauche ou à droite | E | Phares, huile, canon, sonnette, saut, figure… selon le moment |
| Second bouton (RAVeL) | K | Sonnette |
| Bouton canette | B | Lancer une canette |
| Pause | Échap ou P | Aire de repos |

## Le dépôt
- `src/` : le jeu (code, textes dans `src/js/lang/`, styles). `www/` : le résultat publié, fabriqué par `npm run build`.
- `android/` : l'appli Android, `ios/` : l'appli iPhone, qui affichent `www/`. `apple/` : iCloud et Game Center, communs à l'iPhone et à l'Apple TV.
- `boutique/` : fiches du Play Store et de l'App Store, icône, bannière et captures.
- `tools/` : fabrication des images, des musiques, et tests.
- `docs/HISTORIQUE-VERSIONS.md`, `PROCHAINE-VERSION.md`, `CLAUDEKEY.md` (fiche de reprise pour Claude).

Éléments d'autres auteurs : `www/licences.txt`. Confidentialité : `www/confidentialite.html`.
