# Belgian Roads – fiche App Store (iPhone et Apple TV)

Une seule fiche pour les deux : même identifiant `com.mikaboux.belgianroads`. Titres, descriptions et questions d'âge : reprendre `fiche-play-store.md`, sauf ce qui suit.

## Description : le dernier bloc change

**Français** – SANS PRISE DE TÊTE
• Gratuit, sans publicité et sans achat
• Jouable sans internet
• Ta partie te suit entre l'iPhone et l'Apple TV, grâce à iCloud
• Deux classements dans Game Center : la meilleure étape et le Ring sans fin
• En français, en néerlandais et en anglais

**Nederlands** – ZONDER GEDOE
• Gratis, zonder reclame en zonder aankopen
• Speelbaar zonder internet
• Je spel volgt je van iPhone naar Apple TV, dankzij iCloud
• Twee ranglijsten in Game Center: de beste etappe en de eindeloze Ring
• In het Nederlands, het Frans en het Engels

**English** – NO HASSLE
• Free, with no ads and no purchases
• Works without internet
• Your game follows you from iPhone to Apple TV, thanks to iCloud
• Two Game Center leaderboards: best stage and the Endless Ring
• In English, French and Dutch

## Confidentialité de l'app (questionnaire « nutritionnel »)

Adresse : https://mikaboux.github.io/belgian-roads/confidentialite.html

- Collectes-tu des données ? **Oui** (avant : non).
- Type : **Contenu utilisateur → Contenu de jeu** (Gameplay Content). Rien d'autre.
- Usage : **Fonctionnalités de l'app** seulement. Lié à l'identité : **oui** (les scores portent le pseudo Game Center). Suivi : **non**.
- Le fichier `PrivacyInfo.xcprivacy` des deux applis dit la même chose : garder les deux d'accord.

## Classements Game Center (à créer tels quels : l'identifiant ne se change plus)

| | Étape | Ring |
|---|---|---|
| Type | Classique | Classique |
| Nom de référence | Meilleure étape | Ring sans fin |
| **Identifiant** | `com.mikaboux.belgianroads.etape` | `com.mikaboux.belgianroads.ring` |
| Format du score | Entier | Entier |
| Envoi | Meilleur score | Meilleur score |
| Ordre | Du plus haut au plus bas | Du plus haut au plus bas |
| Nom affiché FR | Meilleur score d'une étape | Meilleur score sur le Ring sans fin |
| Nom affiché NL | Beste score van een etappe | Beste score op de eindeloze Ring |
| Nom affiché EN | Best stage score | Best Endless Ring score |

L'image du classement est facultative.

## À activer chez Apple (Michaël, une seule fois)

1. developer.apple.com → Certificates, Identifiers & Profiles → Identifiers → `com.mikaboux.belgianroads` → Edit : cocher **iCloud** (« Compatible with Xcode 5 » : le jeu n'utilise pas CloudKit, aucun conteneur à créer) et **Game Center**, puis Save et Confirm.
2. App Store Connect → Belgian Roads → Game Center : créer les deux classements du tableau ci-dessus.
3. App Store Connect → chaque version (iOS et tvOS) : cocher **Game Center**, et y joindre les deux classements.
4. App Store Connect → Confidentialité de l'app : les réponses ci-dessus, au moment d'envoyer la version à Apple.

Les profils de signature n'ont rien à faire à la main : `ios_sign.py` en crée un neuf à chaque envoi, et s'arrête avec un message clair si une activation manque.

## Notes pour l'examen (à coller dans « App Review Information » → Notes)
> To unlock every stage and vehicle for review: Settings → Erase my progress, then type: Tabula Plena 🪄 (the wand emoji is on the in-game keyboard). This fills all stars and opens all vehicles and hidden stages; it is described at the end of the credits. Typing Tabula Rasa 🪄 in the same field erases all progress.
