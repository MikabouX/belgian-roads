# Instructions pour Claude — Belgian Roads

- Lire d'abord `CLAUDEKEY.md` (fiche de reprise complète) et `PROCHAINE-VERSION.md`.
- Modifier `src/`, jamais `www/game.js` ni `www/style.css` (fabriqués). Ensuite `npm run build`, puis commit de `src/` et `www/`.
- Un push sur `main` publie `www/` sur le site et compile l'appli Android (GitHub Actions).
- Michaël rassemble ses idées avant de donner le GO : ne rien modifier sans son GO.
- Tutoyer, répondre en français, expliquer simplement.
- Ni pub, ni achat, ni statistiques, ni serveur à nous (décision du 23/12/2026). Depuis le 28/12/2026, sur iPhone et Apple TV, deux envois et pas un de plus : la progression vers l'iCloud du joueur, ses deux meilleurs scores vers Game Center s'il y est connecté. Rien ne passe d'Apple à Google. La version web n'envoie rien ; l'appli Android non plus tant que Google Play Jeux n'y est pas.
- Toute donnée en plus : mettre d'accord `www/confidentialite.html`, les textes `privacyText` et `privacyCompte`, les deux `PrivacyInfo.xcprivacy` et les fiches de `boutique/`.
- `src/js/compte.js` (réunir les parties) : d'abord un contrôle dans `tools/compte.mjs`, puis le code.
- Mise en ligne : accord permanent de Michaël depuis le 29/12/2026 (« Tu peux toujours mettre en ligne la dernière version sur GitHub […] ça vaut pour toutes les futures fois »). Donc `main` et `appletv` dès que tous les contrôles passent, sans redemander. Cela ne vaut que pour GitHub : envoyer à Apple ou publier dans une boutique reste sa décision.
- Pas de vraies marques, de vraies personnes ni d'œuvre protégée (pas de 2CV, pas d'Atomium).
- Après une version : `docs/HISTORIQUE-VERSIONS.md`, `CLAUDEKEY.md`, numéro dans `package.json` et `src/js/ui.js`.
