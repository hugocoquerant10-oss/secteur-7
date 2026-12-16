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
`index.html` est gros (plus de 400 Ko) : demande à l'agent de chercher par mot-clé.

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
| `codeSas` | code à 4 chiffres du sas des archives (secteur 8) | « 1403 » |
| `intro` | texte de l'écran d'accueil | texte de l'histoire |

Les nombres hors limites sont ramenés dans les limites par le jeu (par exemple `lampeIntensite` entre 20 et 2000).
Un fichier avec une faute de frappe est ignoré : le jeu garde ses valeurs normales.

## Les niveaux et les voix

Le jeu compte maintenant 12 chapitres. Après le secteur 7, l'issue de secours descend au **secteur 8** :
chaufferie (fermer deux vannes), archives (trouver le code du sas), salle de contrôle (lancer la purge et
atteindre le monte-charge avant la fin du compte à rebours). Pour changer le code du sas, modifie `codeSas`.

Les voix de la radio sont des fichiers enregistrés avec des voix neurales françaises, dans `assets/snd/`
(`v_*.mp3`, listés dans `assets/index.json`). Le jeu ajoute le grain du talkie et précharge les fichiers
pendant la partie. Pour changer une réplique : remplace le texte dans `VOICE_LINES` (dans `index.html`)
et le fichier MP3 correspondant dans `assets/snd/`, ou demande-le à l'agent.

Le bouton **Qualité** (en bas à droite) passe de `performance` à `fluide`, `belle · 2K` puis `ultra · 4K`.
En `belle · 2K` et `ultra · 4K` : rendu en 2K ou 4K, ombres portées de la lampe, bloom, netteté, grain,
poussière et faisceau volumétrique. En `ultra · 4K`, une quatrième lumière de plafond s'ajoute et les
ombres passent en 4096. Le jeu baisse tout seul la qualité si l'image devient trop lente.
Les textures de `assets/tex/` peuvent être en 1024 ou 2048 px (carrées).

## Les ajouts : cassettes, bâtons lumineux, souffle

- **Cassettes** : 12 cassettes sont cachées dans l'usine (entrepôt, quai, tunnel, secteur 7, secteur 8).
  Approchez-vous pour les écouter. Le compteur est dans le panneau d'objectif (en haut à gauche) et sur l'écran de fin.
  Pour changer un texte, cherche `const CASSETTES` dans `index.html`.
- **Bâtons lumineux** : le joueur en a 2 au départ. La touche G (ou le bouton Bâton sur téléphone) en pose un devant soi :
  il éclaire en vert pendant 46 secondes. Six paquets de 2 sont cachés dans l'usine ; 6 bâtons au maximum.
  Les positions sont dans `GLOW_SPOTS`.
- **Souffle** : courir vide la barre de souffle en 7 secondes environ. À zéro, il faut marcher pour récupérer.
  Pendant les poursuites (secteur 7 et secteur 8), le souffle ne baisse pas.

## Panneau de triche (développeur)

Le panneau de triche est réservé au développeur. Il ne s'ouvre qu'avec le code secret.

- **Code** : `valmont1998` (constante `DEV_CODE` dans `index.html`).
- **Accès au clavier** : tape le code sur l'écran d'accueil ou l'écran de pause ; ou appuie sur la touche `` ` ``
  (accent grave, en haut à gauche du clavier), puis tape le code et valide.
- **Accès sur téléphone** : tape cinq fois sur le titre « Secteur 7 » de l'écran d'accueil, puis tape le code.
- **Contenu** : Lumière totale (éclaire toute l'usine), Souffle infini, Piles infinies, Bâtons infinis,
  Vitesse ×2, Donner les 12 cassettes, Recharger lampe / bâtons / souffle, Tout couper et verrouiller.
- Le panneau met le jeu en pause quand il s'ouvre. Il relance le jeu quand on le ferme.
- « Tout couper et verrouiller » éteint toutes les triches et redemande le code pour rouvrir le panneau.
- Pour changer le code : modifie `DEV_CODE`. Pour régler la lumière totale : cherche `cheatLights`.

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
