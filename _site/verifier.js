/* _site/verifier.js — contrôles statiques : liens locaux, pages orphelines, contraste des thèmes.
   Usage : node _site/verifier.js   (code de sortie 1 si un problème est trouvé) */
"use strict";
const fs = require("fs");
const path = require("path");
const THEMES = require("./themes.js");
const RACINE = path.resolve(__dirname, "..");
let erreurs = 0;

/* ---------- Pages générées ---------- */
const pages = [];
(function parcourir(dir) {
  for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, d.name);
    if (d.isDirectory() && !d.name.startsWith(".") && d.name !== "node_modules") parcourir(p);
    else if (/^(index|page-\d+|musique)\.html$/.test(d.name)) pages.push(p);
  }
})(RACINE);

/* ---------- Liens locaux ---------- */
const cibles = new Set();
let nbLiens = 0;
for (const p of pages) {
  const html = fs.readFileSync(p, "utf8");
  for (const m of html.matchAll(/\s(?:href|src|data-lb|data-ouvrir)="([^"]+)"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|#|data:)/.test(u)) continue;
    nbLiens++;
    const f = path.resolve(path.dirname(p), decodeURI(u.split("#")[0]));
    cibles.add(f);
    if (!fs.existsSync(f)) { console.log("404 :", path.relative(RACINE, p), "→", u); erreurs++; }
  }
}
// liens écrits par site.js / musique.html depuis donnees.js
const SITE = new Function(fs.readFileSync(path.join(__dirname, "donnees.js"), "utf8") + "; return SITE;")();
for (const d of SITE.pellicule) for (const u of [d.lien, d.vignette].filter(Boolean)) {
  nbLiens++; if (!fs.existsSync(path.join(RACINE, decodeURI(u)))) { console.log("404 donnees.js :", u); erreurs++; }
}
for (const m of SITE.musiques) {
  nbLiens++; if (!fs.existsSync(path.resolve(__dirname, decodeURI(m.src)))) { console.log("404 musique :", m.src); erreurs++; }
}
console.log(`Liens locaux vérifiés : ${nbLiens} — ${erreurs ? erreurs + " cassé(s)" : "aucun 404"}`);

/* ---------- Pages orphelines ---------- */
cibles.add(path.join(RACINE, "index.html"));
const orphelines = pages.filter(p => !cibles.has(p));
orphelines.forEach(p => { console.log("Orpheline :", path.relative(RACINE, p)); erreurs++; });
console.log(`Pages : ${pages.length} — orphelines : ${orphelines.length}`);

/* ---------- Contraste (WCAG, luminance relative) ---------- */
const L = h => { const c = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const R = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const paires = [ // [libellé, couleur texte, fond, seuil]
  ["texte/fond", 4, 2, 4.5], ["texte/carte", 4, 3, 4.5], ["lien/fond", 5, 2, 4.5], ["lien/carte", 5, 3, 4.5],
  ["accent2/carte", 6, 3, 4.5], ["titre or/fond", 8, 2, 4.5], ["bord bouton/fond", 6, 2, 3], ["fond/accent1 (page active)", 2, 5, 4.5]
];
console.log("\nThème".padEnd(22) + paires.map(p => p[0].slice(0,13).padStart(14)).join(""));
for (const t of THEMES) {
  let ligne = t[1].slice(0, 21).padEnd(21);
  for (const [, a, b, s] of paires) { const r = R(t[a], t[b]); if (r < s) erreurs++; ligne += ((r < s ? "✗" : "") + r.toFixed(2)).padStart(14); }
  console.log(ligne);
}
// paires fixes (indépendantes du thème)
const fixes = [["menu social", "#e8f1ff", "#1b2740"], ["menu social survol", "#ffffff", "#2a4a85"], ["bouton Musique (dégradé, pire point)", "#2a1608", "#f6b8c6"],
  ["bouton Musique (fin)", "#2a1608", "#f1d77a"], ["menu distant", "#1e2a1f", "#dff5e1"], ["lightbox", "#f2f5fa", "#0d1118"],
  ["légende vignette", "#ffffff", "#262626"], ["repli dégradé (point le plus clair)", "#ffffff", "#1f5f9a"], ["repli dégradé (fin)", "#ffffff", "#1d7a50"], ["écran lecteur", "#e9f2ff", "#0b111c"], ["alerte popup", "#ffe9e9", "#2a0d0d"]];
console.log("");
for (const [n, a, b] of fixes) { const r = R(a, b); if (r < 4.5) erreurs++; console.log(`${(r < 4.5 ? "✗ " : "  ") + n.padEnd(38)} ${r.toFixed(2)}`); }

console.log(erreurs ? `\n${erreurs} problème(s).` : "\nTout est conforme.");
process.exit(erreurs ? 1 : 0);
