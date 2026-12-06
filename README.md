# Haut de Game — démos HTML & musique

<!-- bloc-github:debut -->
> 📦 **Dépôt GitHub de la collection « 34_Dtml_Haut_De_Game_URL »** — fichiers texte uniquement ; les médias restent sur le site.

- 🌐 **Site en ligne** : <https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/34_Dtml_Haut_De_Game_URL/index.html>
- 💾 **En local** : copiez le dossier complet (avec les médias) et double-cliquez sur `index.html`.

## 📁 Contenu du dossier

| Dossier | Contenu (premier niveau) |
|---|---|
| racine | HTML : 1 · images : 3 · sous-dossiers (non versionnés) : 4 |
| `.claude/` | code : 1 |
| `_site/` | HTML : 1 · code : 8 · sous-dossiers (non versionnés) : 1 |
| `34_Dtml_Haut_De_Game_URL/` | HTML : 35 |
| `musique/` | HTML : 1 · audio : 9 |

## 🚫 Ce que ce dépôt GitHub contient (et ne contient pas)

- Seuls les **fichiers texte** (HTML, CSS, JS, JSON, Markdown, TXT, scripts) de la racine et des sous-dossiers directs sont versionnés, 10 Mo maximum par fichier.
- **Ne sont pas versionnés** : images, audio, vidéos, polices, curseurs, PDF et ebooks, archives, exécutables, ainsi que tous les sous-dossiers de 2e niveau et plus.
- Un clone du dépôt ne contient donc pas les médias : la consultation complète se fait en ligne ou avec une copie locale du dossier.
<!-- bloc-github:fin -->


Site statique entièrement hors-ligne : 34 démos HTML et 9 morceaux de musique. Aucun serveur n'est nécessaire, les pages s'ouvrent directement depuis le disque (`file://`).

## 1. Structure du site

```
34_Dtml_Haut_De_Game_URL/            ← racine du site
├── index.html                       ← accueil (généré)
├── README.md
├── curseurvoulu.jpg                 ← image de référence du curseur
├── pellicule defilante automatiquement.jpg   ← image de référence de la pellicule
├── theme.jpg                        ← image de référence du style
├── 34_Dtml_Haut_De_Game_URL/        ← dossier des démos
│   ├── index.html                   ← page « Démos HTML » (générée)
│   └── *.html                       ← les 34 démos (Alone-index, Ants, Fire, Mirage, The_Snow_Globe…)
├── musique/
│   ├── index.html                   ← page « Musique » (générée)
│   └── Musique (1).mp3 … Musique (9).mp3
└── _site/                           ← moteur du site (ne contient aucun média publié)
    ├── generer.js                   ← générateur Node.js de toutes les pages
    ├── verifier.js                  ← contrôles statiques (liens, orphelines, contraste)
    ├── themes.js                    ← source unique des 23 thèmes
    ├── themes.css                   ← variables CSS des thèmes (générées)
    ├── donnees.js                   ← données de la pellicule et des musiques (générées)
    ├── site.js                      ← comportements communs (menus, thèmes, polices, pellicule, lightbox, curseur)
    ├── site.css                     ← styles communs (barre, polices, pellicule, lightbox, curseur)
    ├── pages.css                    ← mise en page propre à chaque type de page
    ├── musique.html                 ← lecteur de musique en fenêtre indépendante
    └── vignettes/                   ← 32 captures JPG des démos (<nom de la démo>.jpg)
```

Les démos `Antikhyhtera` et `Rube_Goldberg_Machine` n'ont pas de vignette : leur capture automatique (navigateur sans interface) est restée noire. Elles s'affichent sous forme d'un bloc dégradé portant leur titre.

Les fichiers marqués « générés » sont réécrits par `generer.js` ; ne les modifiez pas à la main.

## 2. Ouverture locale

- Double-cliquez sur `index.html` à la racine du site.
- Navigateurs conseillés : versions récentes de Chrome, Firefox ou Edge.
- **Autorisez les fenêtres pop-up** pour ce site afin d'utiliser la musique. Le bouton « ♫ Musique » ouvre le lecteur dans une fenêtre nommée `lecteurPascal`. Cliquer de nouveau sur le bouton, depuis n'importe quelle page, réutilise la même fenêtre au lieu d'en ouvrir une autre. La musique continue donc pendant que vous naviguez sur le site. Si la fenêtre est bloquée, un message vous demande d'autoriser les pop-ups.
- Certaines démos chargent des bibliothèques en ligne (p5.js, etc.) et peuvent rester vides sans connexion.

## 3. Fonctionnalités

### Menus
- **Menu social** en haut de chaque page : Pinterest, Flickr, Tumblr, X, YouTube (ouverts dans un nouvel onglet).
- **Barre en pilules** juste en dessous :
  - **♫ Musique** : ouvre ou ramène au premier plan le lecteur indépendant.
  - **Aa (police)** : chaque clic passe à la police suivante, parmi 9 polices en boucle : Calligraphie (Segoe Script / Lucida Handwriting), Georgia, Segoe UI, Cambria, Palatino Linotype, Trebuchet MS, Garamond, Verdana, Consolas. Le bouton affiche le nom de la police active. Toutes sont disponibles hors-ligne sous Windows.
  - **⌂ Accueil** : retour à `index.html`.
  - **◐ Thèmes** : ouvre un panneau de 23 thèmes (Clair, Sombre, Lavande, Nuit d'encre, Menthe, Forêt, Coucher de soleil, Braise, Lagon, Abysses, Papier journal, Ardoise, Barbe à papa, Néon rétro, Sable, Chocolat, Citron, Terminal vert, Givre, Aurore boréale, Cerise, Vin de Bourgogne, Minuit doré). Chaque bouton montre trois pastilles de couleur. Le panneau se ferme au choix d'un thème, sur un clic extérieur ou avec Échap.
- **Mémorisation** : le thème et la police sont enregistrés dans le `localStorage` du navigateur et réappliqués sur toutes les pages, y compris dans le lecteur de musique, qui se met à jour en direct quand on change de thème ou de police ailleurs. Sans choix enregistré, le thème Clair ou Sombre est choisi selon le réglage du système.

### Pellicule défilante
- Sur l'accueil, la pellicule « Copeaux de pellicule » est **en haut**. Sur chaque page, une seconde pellicule est ajoutée **en bas** (pied de page).
- Elle défile automatiquement et en boucle continue (les cartes sont dupliquées ; les copies sont masquées aux lecteurs d'écran).
- **Pause** au survol de la souris, au focus clavier ou à l'appui ; reprise 2,5 s après.
- **Molette** (défilement horizontal) et **flèches ← →** quand la pellicule a le focus.
- Si « Afficher les animations » est désactivé dans Windows (préférence « animations réduites »), elle défile environ deux fois plus lentement au lieu de s'arrêter.

### Lightbox
Les aperçus de démos (et les images, s'il y en a) s'ouvrent dans une visionneuse :
- fermeture par le bouton **×**, par un clic à l'extérieur de l'image ou par **Échap** ;
- **← →** (boutons ou clavier) pour passer à l'élément précédent ou suivant, en boucle ;
- légende avec **compteur** (« 3 / 32 — titre »), dimensions en pixels et, pour une démo, un lien « ▶ Ouvrir la démo ».

### Lecteur de musique (`_site/musique.html`)
- Lecture / pause, piste précédente (ou retour au début si plus de 3 s écoulées), piste suivante.
- Volume (80 % par défaut), barre de progression cliquable, temps écoulé / durée.
- Lecture **aléatoire** ; **répétition** en trois états : désactivée, toutes les pistes, piste en cours.
- **Enchaînement** automatique des pistes ; sans répétition, la lecture s'arrête après la dernière.
- Liste cliquable des pistes, la piste courante est mise en évidence.
- **Pas de démarrage automatique** : la première piste est chargée mais ne joue qu'après un clic sur ▶.

La page `musique/index.html` propose aussi un lecteur intégré par morceau, avec sa durée.

### Pagination
Chaque dossier affiche **50 éléments par page** au maximum. Au-delà, le générateur crée `page-2.html`, `page-3.html`, etc., avec une barre « ‹ Précédent · 1 2 3 · Suivant › ». Les pages de pagination devenues inutiles sont supprimées à la régénération.

### Curseur maison
Inspiré de `curseurvoulu.jpg` : un **anneau en pointillés lumineux** avec un point central (plus gros sur les liens et boutons), suivi d'une **traînée de particules** lumineuses. Les deux prennent les couleurs d'accent du thème actif. La traînée est désactivée avec « animations réduites » et sur les écrans tactiles.

## 4. Ressources externes et comportement hors-ligne

Chaque page référence quatre fichiers distants hébergés sur `filedn.eu` :

- `https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/Site_Web/style.css`
- `https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/Site_Web/basedusite.css`
- `https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/Site_Web/script.js`
- `https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/Site_Web/menu.js`

(plus le favicon et l'URL canonique sur le même hébergement).

- Les ressources externes sont chargées **en premier**, nos fichiers (`_site/themes.css`, `site.css`, `pages.css`, `site.js`…) **après** : ce sont donc eux qui s'appliquent en cas de conflit. Les couleurs de lisibilité sont en plus verrouillées par `!important`.
- **Hors-ligne**, ces fichiers ne se chargent pas, et le site s'affiche et fonctionne à l'identique : il n'en dépend pas.
- **En ligne** :
  - `menu.js` injecte un menu de navigation dans le premier `<header>` (notre barre en pilules) ; `site.js` le déplace juste **sous la barre** et remet le menu social et la barre dans le bon ordre ;
  - `script.js` renomme le titre de l'onglet ; `site.js` **remet le titre d'origine** de la page.
  - Cette réparation est faite au chargement du DOM, puis de nouveau à l'événement `load` au cas où un script distant agit tard.

## 5. Curseurs

Il n'y a **volontairement pas de catégorie ni de page « curseurs »** sur le site. Le curseur maison (voir section 3) est appliqué à **tout le site** par `_site/site.js` (fonctions `majCurseur` et `traine`) et `_site/site.css` (classe `curseur-maison`). Il s'applique aussi au lecteur de musique, qui charge les mêmes fichiers.

## 6. Régénérer après ajout de médias

1. Déposez les fichiers dans un dossier à la racine du site (un dossier existant ou un nouveau ; `_site`, `node_modules` et les dossiers commençant par `.` sont ignorés). Types reconnus par `generer.js` :

   | Type | Extensions |
   |------|------------|
   | image | jpg, jpeg, png, gif, webp, avif, svg, bmp |
   | audio | mp3, ogg, wav, flac, m4a |
   | vidéo | mp4, webm, mov |
   | 3D (proposé en téléchargement) | glb, gltf, obj, fbx, stl |
   | démo | html, htm |

   Les autres fichiers sont ignorés. Le type le plus nombreux dans un dossier détermine sa mise en page (planche de démos, colonnes de pistes ou grille d'images/vidéos). Les morceaux audio de tous les dossiers alimentent le lecteur ; les démos alimentent la pellicule.

2. Depuis la racine du site, lancez le générateur, puis la vérification :

   ```bash
   node _site/generer.js
   node _site/verifier.js
   ```

   `generer.js` affiche l'inventaire et la liste des pages produites. Il réécrit `index.html`, les `index.html` / `page-N.html` de chaque dossier, `_site/themes.css` et `_site/donnees.js`, et ne touche jamais aux médias. Il ne réécrit que les pages qu'il a lui-même générées (repérées par le commentaire `<!-- genere-par-site-pascal -->`).

3. **Vignettes des démos** : elles se trouvent dans `_site/vignettes/<nom>.jpg`, où `<nom>` est le nom du fichier de la démo sans `.html` (ex. `Fire.html` → `_site/vignettes/Fire.jpg`). Pour en remplacer ou en ajouter une, déposez n'importe quelle image **JPG au format 16:9** portant ce nom, puis relancez `node _site/generer.js`. Sans vignette, la démo s'affiche avec le bloc dégradé de repli.

## 7. Contraste

Toutes les couleurs visent le niveau **WCAG AA** : ratio ≥ 4,5:1 pour le texte, ≥ 3:1 pour les bordures de boutons. `node _site/verifier.js` le contrôle par calcul de luminance relative :

- pour chacun des 23 thèmes : texte/fond, texte/carte, lien/fond, lien/carte, accent/carte, titres dorés/fond, bordure de bouton/fond, page active de la pagination ;
- pour les couleurs fixes : menu social (normal et survol), bouton Musique (deux points du dégradé), menu distant, lightbox, légende de vignette, blocs de repli dégradés, écran du lecteur, alerte pop-up.

Le même script vérifie aussi que **aucun lien local n'est cassé** (pages HTML, vignettes et musiques listées dans `donnees.js`) et qu'**aucune page n'est orpheline**. Il affiche un tableau des ratios (✗ devant une valeur insuffisante) et se termine par « Tout est conforme. » (code de sortie 0) ou par le nombre de problèmes (code de sortie 1). Dernière exécution : 342 liens locaux sans 404, 4 pages, 0 orpheline, tout conforme.
