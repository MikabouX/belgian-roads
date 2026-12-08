# Belgian Roads

Jeu d'arcade sur les autoroutes belges : traverse la Belgique jusqu'à la frontière en évitant les nids-de-poule, les travaux, les bouchons et les radars, et laisse passer les ambulances.

**Jouer :** https://mikaboux.github.io/belgian-roads/ (sur Android : Chrome → ⋮ → « Ajouter à l'écran d'accueil »)

## Commandes
- Glisser ← → (ou toucher un côté) : changer de bande
- Glisser ↑ ↓ : vitesse 1, 2 ou 3
- Barre de compétences : cornets de frites (3 = tempête qui balaie l'écran) et Roadstar (propulseurs)
- Clavier : ← → ↑ ↓, Espace = Roadstar, F = cornets, P = pause

## Le dépôt
- `index.html` : tout le jeu (HTML, CSS, JavaScript, rendu 3D en canvas 2D), sans dépendance.
- `manifest.webmanifest`, `icon-192.png`, `icon-512.png` : installation sur l'écran d'accueil.
- `.github/workflows/pages.yml` : publie le site à chaque push sur `main`.
- `PROCHAINE-VERSION.md` : pistes ; `docs/HISTORIQUE-VERSIONS.md` : versions passées ; `CLAUDEKEY.md` : fiche de reprise pour Claude.

Avant les Pays-Bas, le boss final « le Chantier Éternel » t'attend. Chaque frontière franchie ouvre un niveau bonus (péages de France, Autobahn à 300 km/h, plein au Luxembourg, piste cyclable hollandaise).

Les pubs et l'achat « sans pub » sont simulés.
