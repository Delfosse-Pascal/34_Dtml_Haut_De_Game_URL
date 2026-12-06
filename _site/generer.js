/* ==========================================================
   _site/generer.js — régénère tout le site statique.
   Usage (depuis la racine du site) :  node _site/generer.js
   Lit les dossiers, écrit : index.html, <dossier>/index.html (+ page-N.html),
   _site/themes.css, _site/donnees.js. Ne touche jamais aux médias.
   ========================================================== */
"use strict";
const fs = require("fs");
const path = require("path");
const THEMES = require("./themes.js");

const RACINE = path.resolve(__dirname, "..");
const PAR_PAGE = 50;
const MARQUE = "<!-- genere-par-site-pascal -->";
const TYPES = {
  image: ["jpg", "jpeg", "png", "gif", "webp", "avif", "svg", "bmp"],
  audio: ["mp3", "ogg", "wav", "flac", "m4a"],
  video: ["mp4", "webm", "mov"],
  "3d": ["glb", "gltf", "obj", "fbx", "stl"],
  demo: ["html", "htm"]
};
const IGNORER = new Set(["_site", "node_modules"]);

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const url = s => encodeURI(s).replace(/#/g, "%23").replace(/\?/g, "%3F");
const typeDe = f => { const e = path.extname(f).slice(1).toLowerCase(); for (const t in TYPES) if (TYPES[t].includes(e)) return t; return null; };
const taille = o => o < 1024 * 1024 ? (o / 1024).toFixed(0) + " Ko" : (o / 1048576).toFixed(1).replace(".", ",") + " Mo";
const joli = f => path.basename(f, path.extname(f)).replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
const estGenere = p => { try { return fs.readFileSync(p, "utf8").includes(MARQUE); } catch (e) { return false; } };
const vignetteDe = f => { const v = "_site/vignettes/" + path.basename(f, path.extname(f)) + ".jpg"; return fs.existsSync(path.join(RACINE, v)) ? v : null; };

/* ---------- Scan ---------- */
function scanner() {
  const dossiers = [];
  for (const d of fs.readdirSync(RACINE, { withFileTypes: true })) {
    if (!d.isDirectory() || d.name.startsWith(".") || IGNORER.has(d.name)) continue;
    const medias = [];
    for (const f of fs.readdirSync(path.join(RACINE, d.name)).sort((a, b) => a.localeCompare(b, "fr", { numeric: true }))) {
      const p = path.join(RACINE, d.name, f);
      if (f.startsWith(".") || !fs.statSync(p).isFile()) continue;
      const t = typeDe(f);
      if (!t || estGenere(p)) continue;
      medias.push({ fichier: f, type: t, nom: joli(f), octets: fs.statSync(p).size });
    }
    if (medias.length) dossiers.push({ nom: d.name, titre: d.name === "musique" ? "Musique" : medias.every(m => m.type === "demo") ? "Démos HTML" : joli(d.name).replace(/^\d+\s*/, ""), medias });
  }
  return dossiers;
}

/* ---------- Gabarit commun ---------- */
function entete(titre, prof, description) {
  const r = "../".repeat(prof);
  return `<!DOCTYPE html>
<html lang="fr" data-racine="${r}">
<head>
${MARQUE}
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titre)}</title>
<meta name="description" content="${esc(description)}">
<script>(function(){var h=document.documentElement,t=null,p=null;h.setAttribute("data-titre",document.title);try{t=localStorage.getItem("theme");p=localStorage.getItem("police");}catch(e){}
if(!t){t=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"sombre":"clair";}h.setAttribute("data-theme",t);if(p&&p!=="0")h.setAttribute("data-police",p);})();</script>
<link rel="canonical" href="https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/">
<link rel="icon" href="https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/Site_Web/favicondepascal.png" type="image/png">
<link rel="icon" href="https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/Site_Web/favicondepascal.ico" type="image/x-icon">
<link rel="stylesheet" href="https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/Site_Web/style.css">
<link rel="stylesheet" href="https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/Site_Web/basedusite.css">
<script src="https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/Site_Web/script.js" defer></script>
<script src="https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/Site_Web/menu.js" defer></script>
<!-- Nos fichiers APRÈS les externes : ils ont le dernier mot -->
<link rel="stylesheet" href="${r}_site/themes.css">
<link rel="stylesheet" href="${r}_site/site.css">
<link rel="stylesheet" href="${r}_site/pages.css">
<script src="${r}_site/themes.js" defer></script>
<script src="${r}_site/donnees.js" defer></script>
<script src="${r}_site/site.js" defer></script>
</head>
<body>
<nav class="social-menu">
  <ul>
    <li><a href="https://fr.pinterest.com/pascal509/mes-tableaux-tous-genre/" target="_blank" rel="noopener">Pinterest</a></li>
    <li><a href="https://www.flickr.com/photos/delfossepascal" target="_blank" rel="noopener">Flickr</a></li>
    <li><a href="https://www.tumblr.com/lestoilesdepascal" target="_blank" rel="noopener">Tumblr</a></li>
    <li><a href="https://x.com/PascalDelfossee" target="_blank" rel="noopener">X</a></li>
    <li><a href="https://www.youtube.com/c/DelfossePascal" target="_blank" rel="noopener">YouTube</a></li>
  </ul>
</nav>
<header class="toolbar">
  <button id="btn-musique" type="button">♫ Musique</button>
  <button id="btn-police" type="button">Aa Calligraphie</button>
  <a id="btn-accueil" href="${r}index.html">⌂ Accueil</a>
  <button id="btn-themes" type="button" aria-expanded="false" aria-controls="panneau-themes">◐ Thèmes</button>
  <div id="panneau-themes" hidden></div>
</header>
`;
}
const pied = `</body>
</html>
`;

function pagination(courante, total) {
  if (total < 2) return "";
  const nomPage = n => (n === 1 ? "index.html" : `page-${n}.html`);
  let h = `<nav class="pagination" aria-label="Pagination">`;
  h += courante > 1 ? `<a href="${nomPage(courante - 1)}">‹ Précédent</a>` : `<span aria-disabled="true">‹ Précédent</span>`;
  for (let n = 1; n <= total; n++) h += n === courante ? `<span aria-current="page">${n}</span>` : `<a href="${nomPage(n)}">${n}</a>`;
  h += courante < total ? `<a href="${nomPage(courante + 1)}">Suivant ›</a>` : `<span aria-disabled="true">Suivant ›</span>`;
  return h + `</nav>`;
}

/* ---------- Cartes par type ---------- */
let idMeta = 0;
function carteDemo(d, m) {
  const v = vignetteDe(m.fichier), lien = url(m.fichier);
  const rot = ((idMeta * 37) % 7 - 3) * 0.6;
  idMeta++;
  const visuel = v
    ? `<a href="${lien}" class="vis" data-lb="../${url(v)}" data-titre="${esc(m.nom)}" data-ouvrir="${lien}"><img src="../${url(v)}" alt="Aperçu de la démo ${esc(m.nom)}" loading="lazy" data-meta-cible="m${idMeta}"></a>`
    : `<a href="${lien}" class="vis"><div class="repli">${esc(m.nom)}</div></a>`;
  return `<article class="tuile-demo" style="--rot:${rot}deg">
  ${visuel}
  <div class="infos"><h3>${esc(m.nom)}</h3>
  <p class="meta"><b>${taille(m.octets)}</b>${v ? ` · aperçu <span id="m${idMeta}">—</span>` : " · page HTML"}</p>
  <a class="ouvrir" href="${lien}">▶ Ouvrir la démo</a></div>
</article>`;
}
function carteAudio(m, i) {
  idMeta++;
  return `<article class="piste" style="--i:${i}">
  <div class="disque" aria-hidden="true"><span>${i + 1}</span></div>
  <h3>${esc(m.nom)}</h3>
  <audio controls preload="metadata" src="${url(m.fichier)}" data-meta-cible="m${idMeta}"></audio>
  <p class="meta"><b>${taille(m.octets)}</b> · durée <span id="m${idMeta}">—</span></p>
</article>`;
}
function carteImage(m) {
  idMeta++;
  return `<figure class="tuile-img"><a href="${url(m.fichier)}" data-lb="${url(m.fichier)}" data-titre="${esc(m.nom)}"><img src="${url(m.fichier)}" alt="${esc(m.nom)}" loading="lazy" data-meta-cible="m${idMeta}"></a>
<figcaption>${esc(m.fichier)}<br><span class="meta"><b>${taille(m.octets)}</b> · <span id="m${idMeta}">—</span></span></figcaption></figure>`;
}
function carteVideo(m) {
  idMeta++;
  return `<figure class="tuile-img"><video controls preload="metadata" src="${url(m.fichier)}" data-meta-cible="m${idMeta}"></video>
<figcaption>${esc(m.fichier)}<br><span class="meta"><b>${taille(m.octets)}</b> · <span id="m${idMeta}">—</span></span></figcaption></figure>`;
}
function carteAutre(m) {
  return `<li><a href="${url(m.fichier)}" download>⬇ ${esc(m.fichier)}</a> <span class="meta">${taille(m.octets)}</span></li>`;
}

/* ---------- Pages de dossier ---------- */
function pagesDossier(d, ecrits) {
  const total = Math.max(1, Math.ceil(d.medias.length / PAR_PAGE));
  const compte = t => d.medias.filter(m => m.type === t).length;
  for (let p = 1; p <= total; p++) {
    const lot = d.medias.slice((p - 1) * PAR_PAGE, p * PAR_PAGE);
    const nav = pagination(p, total);
    let corps;
    const dominant = ["demo", "audio", "image", "video"].sort((a, b) => compte(b) - compte(a))[0];
    if (dominant === "demo") {
      corps = `<section class="bloc-intro"><p>Une collection de <strong>${compte("demo")} démos HTML</strong> autonomes : animations CSS, canvas, p5.js, effets de verre, néons, neige, lave, particules… Cliquez sur un aperçu pour l’agrandir (flèches ← → pour naviguer, Échap pour fermer), ou sur « Ouvrir la démo » pour la lancer en grand.</p>
<p class="meta">Les aperçus sont des captures générées automatiquement ; certaines démos chargent des bibliothèques en ligne et peuvent rester vides hors-ligne.</p></section>
${nav}<div class="planche-demos">${lot.filter(m => m.type === "demo").map(m => carteDemo(d, m)).join("\n")}</div>`;
    } else if (dominant === "audio") {
      corps = `<section class="bloc-intro"><p><strong>${compte("audio")} morceaux</strong> à écouter directement ici, ou dans le lecteur indépendant (bouton « ♫ Musique ») qui continue de jouer pendant que vous naviguez sur le site.</p></section>
${nav}<div class="colonnes-pistes">${lot.filter(m => m.type === "audio").map(carteAudio).join("\n")}</div>`;
    } else {
      corps = `${nav}<div class="grille-medias">${lot.filter(m => m.type === "image").map(carteImage).join("\n")}${lot.filter(m => m.type === "video").map(carteVideo).join("\n")}</div>`;
    }
    const autres = lot.filter(m => !["demo", "audio", "image", "video"].includes(m.type));
    if (autres.length) corps += `<ul class="liste-docs">${autres.map(carteAutre).join("")}</ul>`;
    const fic = p === 1 ? "index.html" : `page-${p}.html`;
    const html = entete(`${d.titre}${total > 1 ? " — page " + p : ""}`, 1, `${d.titre} : ${d.medias.length} fichiers`) +
      `<main class="page-${dominant}">
<h1 class="titre-page">${esc(d.titre)}</h1>
<p class="sous-titre">${d.medias.length} fichier${d.medias.length > 1 ? "s" : ""}${total > 1 ? ` · page ${p} / ${total}` : ""}</p>
${corps}
${nav}
</main>
` + pied;
    fs.writeFileSync(path.join(RACINE, d.nom, fic), html);
    ecrits.push({ chemin: `${d.nom}/${fic}`, medias: lot.length });
  }
  // supprime d'anciennes pages de pagination générées devenues inutiles
  for (const f of fs.readdirSync(path.join(RACINE, d.nom))) {
    const m = /^page-(\d+)\.html$/.exec(f);
    if (m && +m[1] > total && estGenere(path.join(RACINE, d.nom, f))) { fs.unlinkSync(path.join(RACINE, d.nom, f)); console.log("supprimé :", d.nom + "/" + f); }
  }
}

/* ---------- Accueil ---------- */
function accueil(dossiers, ecrits) {
  const nbMedias = dossiers.reduce((s, d) => s + d.medias.length, 0);
  const demos = dossiers.flatMap(d => d.medias.filter(m => m.type === "demo").map(m => ({ d, m })));
  const audios = dossiers.reduce((s, d) => s + d.medias.filter(m => m.type === "audio").length, 0);
  const film = demos.map(({ d, m }, i) => {
    const v = vignetteDe(m.fichier);
    return `<a class="carte-film" style="--rot:${((i * 53) % 9 - 4) * 0.5}deg" href="${url(d.nom)}/${url(m.fichier)}" title="${esc(m.nom)}">${v ? `<img src="${url(v)}" alt="Aperçu : ${esc(m.nom)}" loading="lazy">` : `<div class="repli">${esc(m.nom)}</div>`}<span>${esc(m.nom)}</span></a>`;
  }).join("\n");
  const cases = dossiers.map((d, i) => {
    const premiere = d.medias.map(m => m.type === "image" ? d.nom + "/" + m.fichier : vignetteDe(m.fichier)).find(Boolean);
    const visuel = premiere ? `<img src="${url(premiere)}" alt="" loading="lazy">` : `<div class="repli">${d.medias[0].type === "audio" ? "♫" : "◆"}</div>`;
    return `<a class="case case-${i % 4}" href="${url(d.nom)}/index.html">
  <div class="case-visuel">${visuel}</div>
  <div class="case-texte"><h3>${esc(d.titre)}</h3><p>${d.medias.length} fichier${d.medias.length > 1 ? "s" : ""}</p></div>
</a>`;
  }).join("\n");
  const html = entete("Haut de Game — démos HTML & musique", 0, `Accueil : ${dossiers.length} dossiers, ${nbMedias} fichiers`) +
    `<div class="banniere">
  <div class="cire" aria-hidden="true"></div>
  <h1>Haut de Game</h1>
  <p>Planche technique de démos web miniatures &amp; musique</p>
</div>
<main class="page-accueil">
<section class="bloc-intro">
<p>Bienvenue ! Ce site rassemble <strong>${nbMedias} fichiers</strong> répartis dans <strong>${dossiers.length} dossiers</strong> :
<strong>${demos.length} démos HTML</strong> interactives (néons, verre texturé, neige, lave, particules, sphères génératives…)
et <strong>${audios} morceaux de musique</strong>.</p>
<p>Faites défiler la pellicule, ouvrez une démo, et lancez le lecteur « ♫ Musique » : il reste ouvert dans sa propre fenêtre pendant votre visite.
Changez d’ambiance avec « ◐ Thèmes » et de police avec « Aa ».</p>
</section>
<h2 class="titre-section">Copeaux de pellicule</h2>
<div class="pellicule" data-auto tabindex="0" aria-label="Pellicule des démos">
${film}
</div>
<h2 class="titre-section">Les dossiers</h2>
<div class="cases">
${cases}
<a class="case case-lecteur" href="_site/musique.html" target="lecteurPascal">
  <div class="case-visuel"><div class="repli">▶ ♫</div></div>
  <div class="case-texte"><h3>Lecteur musique</h3><p>Fenêtre indépendante</p></div>
</a>
</div>
</main>
` + pied;
  fs.writeFileSync(path.join(RACINE, "index.html"), html);
  ecrits.unshift({ chemin: "index.html", medias: nbMedias });
}

/* ---------- Fichiers partagés générés ---------- */
function themesCss() {
  const v = t => `--fond:${t[2]};--fond-carte:${t[3]};--texte:${t[4]};--accent1:${t[5]};--accent2:${t[6]};--bordure:${t[7]};--or:${t[8]};`;
  let css = "/* Généré par generer.js — ne pas modifier à la main (voir themes.js) */\n";
  css += `html{${v(THEMES[0])}color-scheme:light;}\n`;
  for (const t of THEMES) {
    const sombre = parseInt(t[2].slice(1, 3), 16) < 128;
    css += `html[data-theme="${t[0]}"]{${v(t)}color-scheme:${sombre ? "dark" : "light"};}\n`;
  }
  fs.writeFileSync(path.join(__dirname, "themes.css"), css);
}
function donnees(dossiers) {
  const pellicule = dossiers.flatMap(d => d.medias.filter(m => m.type === "demo")
    .map(m => ({ nom: m.nom, lien: d.nom + "/" + url(m.fichier), vignette: vignetteDe(m.fichier) ? url(vignetteDe(m.fichier)) : null })));
  const musiques = dossiers.flatMap(d => d.medias.filter(m => m.type === "audio")
    .map(m => ({ nom: m.nom, src: "../" + url(d.nom) + "/" + url(m.fichier), octets: m.octets })));
  fs.writeFileSync(path.join(__dirname, "donnees.js"),
    "/* Généré par generer.js */\n\"use strict\";\nvar SITE = " + JSON.stringify({ pellicule, musiques }, null, 1) + ";\n");
}

/* ---------- Main ---------- */
const dossiers = scanner();
console.log("Inventaire :");
for (const d of dossiers) {
  const parType = {};
  d.medias.forEach(m => (parType[m.type] = (parType[m.type] || 0) + 1));
  console.log(`  ${d.nom}/  →  ${d.medias.length} fichiers`, parType);
}
themesCss();
donnees(dossiers);
const ecrits = [];
dossiers.forEach(d => pagesDossier(d, ecrits));
accueil(dossiers, ecrits);
console.log("Pages produites :");
ecrits.forEach(e => console.log(`  ${e.chemin}  (${e.medias} médias)`));
