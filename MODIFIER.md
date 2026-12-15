# Modifier le jeu depuis ton téléphone

Le jeu en ligne vient du dépôt GitHub `hugocoquerant10-oss/secteur-7` (branche `main`).
GitHub Pages publie tout seul chaque modification de ce dépôt, en 1 à 2 minutes.
Il y a deux façons de modifier le jeu depuis le téléphone.

## 1. Avec l'app Freebuff, en mode Code (pour tout changer)

1. Ouvre l'app Freebuff et passe en mode **Code** (même bouton Code / Chat que dans l'espace de travail).
2. **Nouveau projet** → **GitHub** → choisis le dépôt `hugocoquerant10-oss/secteur-7`.
3. Écris ce que tu veux. Exemples :
   - « change la vitesse de marche à 4 »
   - « rends la lampe plus puissante »
   - « ajoute une note au mur du hall »
   - « change le texte du talkie quand Bastien appelle »
4. L'agent modifie les fichiers, vérifie, puis pousse sur `main` quand tu le lui demandes
   (« commit et push »). Le site public se met à jour tout seul.

Recharge le jeu sur le téléphone (deux fois si tu l'as installé comme application : le cache hors ligne se met à jour).

Tu peux aussi ouvrir les fichiers depuis l'app : **Files** permet de lire, chercher et modifier.
`index.html` est gros (300 Ko) : demande à l'agent de chercher par mot-clé.

## 2. Directement dans le navigateur (petites retouches, sans agent)

1. Ouvre `github.com` dans le navigateur du téléphone, puis le dépôt `secteur-7`.
2. Ouvre `assets/reglages.json`. Appuie sur le crayon ✏️, change un nombre ou un texte, puis **Commit changes**.
3. Une à deux minutes plus tard, le jeu en ligne utilise la nouvelle valeur.

### Les réglages de `assets/reglages.json`

| Réglage | Ce que ça fait | Par défaut |
|---|---|---|
| `vitesseMarche` | vitesse de marche (mètres par seconde) | 3.05 |
| `vitesseCourse` | vitesse en courant (Maj) | 5.7 |
| `vitesseAccroupi` | vitesse accroupi (Ctrl) | 1.45 |
| `lampeIntensite` | puissance de la lampe | 380 |
| `lampePortee` | distance où la lampe éclaire | 48 |
| `lampeAngle` | largeur du faisceau (0.05 = fin, 1.4 = très large) | 0.38 |
| `lampeUsure` | piles perdues par seconde quand la lampe est allumée | 0.55 |
| `pileRecharge` | piles gagnées par paquet ramassé | 42 |
| `entiteVitesse` | vitesse de l'entité pendant la poursuite | 2.7 |
| `entiteVitesseRode` | vitesse de l'entité quand elle rôde | 0.7 |
| `sensibiliteSouris` | sensibilité de la vue à la souris | 1 |
| `sensibiliteTactile` | sensibilité de la vue au doigt (téléphone) | 1 |
| `codeMonteCharge` | code à 4 chiffres du monte-charge | « 4719 » |
| `intro` | texte de l'écran d'accueil | texte de l'histoire |

Les nombres hors limites sont ramenés dans les limites par le jeu (par exemple `lampeIntensite` entre 20 et 2000).
Un fichier avec une faute de frappe est ignoré : le jeu garde ses valeurs normales.

## Où est quoi

| Fichier | Contenu |
|---|---|
| `index.html` | tout le jeu : page, styles et code |
| `assets/reglages.json` | réglages simples (tableau ci-dessus) |
| `assets/index.json` | liste des textures et des sons à charger |
| `assets/tex/`, `assets/snd/` | images et sons (`assets/README.md`) |
| `sw.js` | cache pour jouer hors ligne |

## À savoir

- Le dépôt `main` est la source du jeu en ligne. Si tu modifies le jeu dans Freebuff **Code**,
  dis-le dans le chat Buffy avant de demander un autre changement : le chat repartira de la version du dépôt.
- Le déclencheur `import/trigger.txt` sert au chat seulement. N'y touche pas.
