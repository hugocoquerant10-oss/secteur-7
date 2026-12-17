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

Le jeu compte 12 chapitres, plus le niveau secret du **secteur 9** (voir la section « Secteur 9 » plus bas). Après le secteur 7, l'issue de secours descend au **secteur 8** :
chaufferie (fermer deux vannes), archives (trouver le code du sas), salle de contrôle (lancer la purge et
atteindre le monte-charge avant la fin du compte à rebours). Pour changer le code du sas, modifie `codeSas`.

Les voix de la radio sont des fichiers enregistrés avec des voix neurales françaises, dans `assets/snd/`
(`v_*.mp3`, listés dans `assets/index.json`). Le jeu ajoute le grain du talkie et précharge les fichiers
pendant la partie. Pour changer une réplique : remplace le texte dans `VOICE_LINES` (dans `index.html`)
et le fichier MP3 correspondant dans `assets/snd/`, ou demande-le à l'agent.

Le bouton **Qualité** (en bas à droite) ou la touche **K** en jeu passe de `performance` à `fluide`, `belle · 2K` puis `ultra · 4K`.
En `belle · 2K` et `ultra · 4K` : ombres portées de la lampe, bloom, netteté, grain,
poussière et faisceau volumétrique. En `ultra · 4K`, une quatrième lumière de plafond s'ajoute.

- **4K fluide sans perdre les effets** : le nombre de pixels dessinés est plafonné par `maxPx`
  (`QUALITY` dans `index.html`) : `performance` = 720p, `fluide` = 1080p, `belle` = 1440p,
  `ultra` = 1800p. Sur un écran 4K, l'image interne est agrandie jusqu'au 4K avec une netteté renforcée,
  au lieu de calculer 8 millions de pixels. Les ombres restent en 2048.
- **Lumières éteintes masquées** : `enforceDark()` cache les lumières à intensité nulle, donc le jeu
  n'en calcule que 2 ou 3 par pixel (au lieu d'une vingtaine).
- **Qualité automatique** : au démarrage, un PC démarre en `belle · 2K`. Toutes les 1,2 s, le jeu mesure
  les images par seconde. En dessous de 40 i/s, il baisse d'abord la résolution interne (`resScale`,
  jusqu'à 55 %) sans enlever les effets, puis passe au niveau inférieur. Au-dessus de 57 i/s, il remonte.
  Un clic sur le bouton **Qualité** ou la touche **K** fixe le niveau choisi et coupe l'ajustement automatique.
- `window.__dbg.quality()` affiche le niveau, la taille réelle du rendu et `resScale` (outil développeur).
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

## Secteur 9 — le niveau secret (téléphone rose)

Dans le hall, près de la porte de sortie (à droite), un **téléphone rose** se met à sonner toutes les 16 à 28 secondes.
Maintenez **E** devant pendant qu'il sonne pour décrocher (hors sonnerie, il ne répond pas) : la **cabine de service** (creusée dans le mur nord, juste derrière le
téléphone) s'ouvre en bourdonnant. Entrez dans la cabine et maintenez **E** : les portes coulissent,
la cabine descend (secousses, grincements, la lumière lâche un instant), puis les portes s'ouvrent sur le
**secteur 9 — Radio Valmont**, la station de radio oubliée. Pas de téléportation : le trajet se voit.
Dans le secteur 9, la même cabine (mur sud, derrière le point d'arrivée) permet de remonter au hall
(maintenir **E** dans la cabine). Après la victoire, « Retourner dans l'usine » fait remonter la cabine.
Une fois le niveau terminé, le téléphone du hall ne fait plus que répéter une phrase.

**Sonnerie du téléphone** : le téléphone rose sonne toutes les 16 à 28 secondes (4,2 secondes de sonnerie).
La sonnerie est un grelot fabriqué par le jeu (`phoneBellRing` dans `index.html`). On ne peut décrocher
que pendant la sonnerie : devant le téléphone, le panneau indique « Le téléphone rose ne sonne pas »
en dehors des 4,2 secondes. La couleur du téléphone est `s9PhoneMat`, le rythme est réglé dans
`updateS9Phone` (`s9PhoneNext = 16 + Math.random() * 12`, `s9PhoneRing = 4.2`).
Les réglages de la cabine sont `RLIFT_H` (hall), `RLIFT_S` (studio 9) et `rLift` dans `index.html`.

- **Régie** : trois consoles à accorder (A sur le mur ouest, B sur le mur est, C devant la cabine).
  Maintenez **E** : l'aiguille balaie le cadran de 87,0 à 108,0 MHz. Relâchez **E** quand la fréquence
affichée est la bonne (écart accepté : ±0,45 MHz). Sinon l'aiguille retombe et il faut recommencer.
  Le panneau du mur ouest donne A = 87,6 et C = 103,7. Pour B (96,4), écoutez la **bande de Camille**
  posée sur la table de mixage. Une note près de l'entrée rappelle tout cela.
- **Bandes magnétiques** : trois bobines à ramasser dans le studio (une compte dans le compteur
  « bandes magnétiques » du panneau d'objectif et sur l'écran de fin secret). La touche **L** en jeu
  réécoute la dernière bande ramassée.
- **La cabine du silence** : quand les trois fréquences sont verrouillées, l'enseigne **ON AIR**
s'allume et la porte de la cabine s'ouvre. Entrez : la porte se referme et un compte à rebours
de **25 secondes** démarre. Il faut rester immobile (bouger de plus de 0,45 m remet le compte à 25)
et **lampe éteinte** (touche F ou bouton Lampe ; lampe allumée = compte en pause).
Si vous bougez, le **bonhomme en noir** (la silhouette de la cabine) jaillit devant vous et frappe :
la barre **vie** baisse de 35 (elle apparaît dans le panneau d'objectif). À 0, vous êtes ramené
juste devant la cabine avec 100 de vie, et vous pouvez retenter l'épreuve sans refaire les fréquences.
  Quand la voix est passée, l'écran « La voix » s'affiche ; **Retourner dans l'usine** ramène au hall.
- **Scènes paranormales du secteur 9** (chacune se déclenche une fois) :
  dans le hall, quand le téléphone rose sonne, la lampe grésille et une voix souffle « décroche » ;
  en avançant vers la table de mixage, une silhouette apparaît derrière la vitre de la cabine et la radio
  prévient qu'il n'y a jamais eu personne ; un mauvais réglage affiche « mauvaise voix », « pas celle-là »
  ou « elle t'écoute » (et une silhouette au fond de la régie au deuxième échec) ; la bande 3 déclenche
  une apparition juste devant vous avec « … et le vôtre, à la fin. » ; dans la cabine, allumer la lampe
  affiche « éteins-la », et à la moitié du silence la voix souffle « ne bouge pas » ; après la victoire,
  de retour dans le hall, « … à la prochaine émission. » s'affiche. Le code est dans `updateS9Scares`.
- **Réglages dans `index.html`** : `S9_FREQS` (les trois fréquences), `S9_TOL` (écart accepté),
  `S9_SCAN` (vitesse du balayage), `S9_SILENCE` (durée du silence), `S9_BAND_MIN` / `S9_BAND_MAX`
  (bornes du cadran), `S9_CONSOLES` (positions des consoles), `S9_REELS` (textes des bandes),
  `RADIO_S9` (répliques de la radio dans le studio). En code, ce niveau est le chapitre 13.

## Menu, paramètres et sauvegarde

- **Menu principal** (`#menu`) : au démarrage, boutons Jouer, Continuer, Sauvegarder la partie,
  Paramètres. « Jouer » ouvre l'écran de briefing (`#start`) ; « Continuer » charge la sauvegarde.
- **Pause** (touche Échap ou bouton « Pause » sur téléphone, `#pause`) : Reprendre, Sauvegarder la partie,
  Charger la sauvegarde, Paramètres, Menu principal.
- **Sauvegarde** : un seul emplacement, dans la mémoire du navigateur (`localStorage`, clé
  `secteur7_save_v1`). Elle garde le chapitre, la position, les objets ramassés, les énigmes résolues
  et l'état du secteur 9. Impossible pendant une transition (monte-charge, cabine, cinématiques).
  Après un chargement, le jeu s'ouvre sur l'écran Pause avec « Partie chargée » : appuie sur Reprendre.
  Pour tout effacer : Paramètres → Sauvegarde → Effacer.
- **Paramètres** (`#settings`) : qualité graphique, sensibilité souris, sensibilité tactile, son, plein écran.
  Ils sont gardés dans `localStorage` (clé `secteur7_set_v1`). Réglages en code : `SAVE_KEY`, `SET_KEY`,
  `chapterLabel()`, `buildSave()`, `saveGame()`, `applySave()`.
- **Adresses** : `?new=` ouvre directement le briefing ; `?load=` charge la sauvegarde au démarrage.

## Carnet de bord et sauvegarde automatique

- **Carnet de bord** (`#journal`) : pour relire les indices. Il montre l'objectif en cours, puis deux onglets :
  - **Notes** : toutes les notes déjà lues (texte complet), avec le nombre lu sur le total (`notes`).
  - **Cassettes** : toutes les cassettes déjà écoutées (`cassettes`).
  Il s'ouvre avec la touche **J** en jeu, avec le bouton **Carnet** sur téléphone, ou depuis la pause
  (bouton « Carnet de bord »). Le jeu se met en pause pendant la lecture ; « Reprendre » ou Échap
  relance la partie. En code : `openJournal()`, `closeJournal()`, `syncJournal()`.
- **Sauvegarde automatique** : à chaque nouveau secteur (changement de chapitre), le jeu enregistre
  seul la partie dans le même emplacement que la sauvegarde manuelle, avec un message discret.
  Elle attend que les transitions soient finies et ne s'affiche qu'une fois par secteur.
  On peut la couper dans Paramètres → « Sauvegarde automatique » (gardé avec les autres réglages,
  champ `auto` de `secteur7_set_v1`). En code : `autoSaveTick()`, `autoSaveOn`.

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
