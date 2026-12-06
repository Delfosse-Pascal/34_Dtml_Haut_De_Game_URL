/* ==========================================================
   _site/site.js — menus, thèmes, polices, pellicule, lightbox,
   métadonnées, curseur maison. Sans dépendance.
   Requiert : themes.js (THEMES) et donnees.js (SITE) chargés avant.
   ========================================================== */
"use strict";
(function () {
  var html = document.documentElement;
  var RACINE = html.getAttribute("data-racine") || "";
  var POLICES = ["Calligraphie", "Georgia", "Segoe UI", "Cambria", "Palatino Linotype",
    "Trebuchet MS", "Garamond", "Verdana", "Consolas"];
  var reduit = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function lire(cle) { try { return localStorage.getItem(cle); } catch (e) { return null; } }
  function ecrire(cle, v) { try { localStorage.setItem(cle, v); } catch (e) { /* file:// bloqué */ } }
  function el(tag, attrs, texte) {
    var n = document.createElement(tag);
    for (var k in attrs || {}) n.setAttribute(k, attrs[k]);
    if (texte != null) n.textContent = texte;
    return n;
  }
  function themes() { return typeof THEMES !== "undefined" ? THEMES : []; }
  function themeParId(id) { var t = themes(); for (var i = 0; i < t.length; i++) if (t[i][0] === id) return t[i]; return null; }

  /* ---------- 1. Réparer la structure si menu.js distant l'a modifiée ---------- */
  function reparerMenus() {
    var body = document.body;
    var social = document.querySelector("nav.social-menu");
    var barre = document.querySelector("header.toolbar");
    if (!barre) return;
    // menu.js injecte <nav class="menu"> dans le 1er <header> : on le sort sous la barre
    Array.prototype.forEach.call(barre.querySelectorAll("nav.menu"), function (m) {
      barre.parentNode.insertBefore(m, barre.nextSibling);
    });
    if (social && body.firstElementChild !== social) body.insertBefore(social, body.firstElementChild);
    if (social && social.nextElementSibling !== barre) body.insertBefore(barre, social.nextSibling);
    // script.js distant renomme la page : on remet notre titre
    var titre = html.getAttribute("data-titre");
    if (titre && document.title !== titre) document.title = titre;
  }

  /* ---------- 2. Thèmes ---------- */
  function appliquerTheme(id, memoriser) {
    if (!themeParId(id)) id = "clair";
    html.setAttribute("data-theme", id);
    if (memoriser) ecrire("theme", id);
    Array.prototype.forEach.call(document.querySelectorAll(".btn-theme"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-theme-id") === id ? "true" : "false");
    });
    majCurseur();
  }
  function construirePanneau() {
    var p = document.getElementById("panneau-themes");
    if (!p) return;
    p.textContent = "";
    p.appendChild(el("h2", null, "Choisissez votre ambiance (" + themes().length + " thèmes)"));
    var g = el("div", { "class": "grille-themes" });
    themes().forEach(function (t) {
      var b = el("button", { type: "button", "class": "btn-theme", "data-theme-id": t[0], "aria-pressed": "false" });
      b.style.setProperty("--f", t[2]); b.style.setProperty("--t", t[4]); b.style.setProperty("--b", t[7]);
      var pa = el("span", { "class": "pastilles", "aria-hidden": "true" });
      [t[2], t[5], t[6]].forEach(function (c) { var i = el("i"); i.style.background = c; pa.appendChild(i); });
      b.appendChild(pa); b.appendChild(el("span", null, t[1]));
      g.appendChild(b);
    });
    p.appendChild(g);
  }
  function basculerPanneau(ouvrir) {
    var p = document.getElementById("panneau-themes"), b = document.getElementById("btn-themes");
    if (!p || !b) return;
    if (ouvrir === undefined) ouvrir = p.hidden;
    p.hidden = !ouvrir;
    b.setAttribute("aria-expanded", ouvrir ? "true" : "false");
    if (ouvrir) { var actif = p.querySelector('[aria-pressed="true"]') || p.querySelector("button"); if (actif) actif.focus(); }
  }

  /* ---------- 3. Polices ---------- */
  function appliquerPolice(n, memoriser) {
    n = ((parseInt(n, 10) || 0) % POLICES.length + POLICES.length) % POLICES.length;
    if (n === 0) html.removeAttribute("data-police"); else html.setAttribute("data-police", String(n));
    var b = document.getElementById("btn-police");
    if (b) b.textContent = "Aa " + POLICES[n];
    if (memoriser) ecrire("police", String(n));
  }

  /* ---------- 4. Musique (fenêtre indépendante, réutilisée) ---------- */
  function ouvrirMusique() {
    var w = null;
    try { w = window.open(RACINE + "_site/musique.html", "lecteurPascal", "width=420,height=640"); } catch (e) { w = null; }
    if (!w) {
      var a = document.querySelector(".alerte-popup") || document.body.appendChild(el("div", { "class": "alerte-popup", role: "alert" }));
      a.textContent = "Autorisez les fenêtres pop-up pour ce site afin d’ouvrir le lecteur de musique.";
      clearTimeout(a._t); a._t = setTimeout(function () { a.remove(); }, 6000);
      return;
    }
    try { w.focus(); } catch (e) { /* rien */ }
  }

  function lierBarre() {
    var bm = document.getElementById("btn-musique"), bp = document.getElementById("btn-police"),
        bt = document.getElementById("btn-themes"), p = document.getElementById("panneau-themes");
    if (bm) bm.addEventListener("click", ouvrirMusique);
    if (bp) bp.addEventListener("click", function () {
      appliquerPolice((parseInt(html.getAttribute("data-police") || "0", 10)) + 1, true);
    });
    if (bt) bt.addEventListener("click", function (e) { e.stopPropagation(); basculerPanneau(); });
    if (p) p.addEventListener("click", function (e) {
      e.stopPropagation();
      var b = e.target.closest(".btn-theme");
      if (b) { appliquerTheme(b.getAttribute("data-theme-id"), true); basculerPanneau(false); bt.focus(); }
    });
    document.addEventListener("click", function () { if (p && !p.hidden) basculerPanneau(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && p && !p.hidden) { basculerPanneau(false); bt.focus(); }
    });
  }

  /* ---------- 5. Pellicule : molette, clavier, défilement automatique ---------- */
  function animerPellicule(f) {
    f.addEventListener("wheel", function (e) {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { f.scrollLeft += e.deltaY; e.preventDefault(); }
    }, { passive: false });
    f.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { f.scrollLeft += 300; e.preventDefault(); }
      if (e.key === "ArrowLeft") { f.scrollLeft -= 300; e.preventDefault(); }
    });
    if (!f.hasAttribute("data-auto")) return;
    // défilement demandé explicitement : gardé même en « animations réduites », mais 2× plus lent
    var vitesse = reduit ? 0.02 : 0.045; // px/ms
    // boucle infinie : on duplique les cartes (copies masquées aux lecteurs d'écran)
    var origines = Array.prototype.slice.call(f.children);
    origines.forEach(function (c) {
      var k = c.cloneNode(true); k.setAttribute("aria-hidden", "true"); k.setAttribute("tabindex", "-1"); f.appendChild(k);
    });
    f.classList.add("auto");
    var pause = false, reprise = 0, pos = 0, avant = 0;
    function stop() { pause = true; clearTimeout(reprise); }
    function relance() { clearTimeout(reprise); reprise = setTimeout(function () { pos = f.scrollLeft; pause = false; }, 2500); }
    f.addEventListener("mouseenter", stop); f.addEventListener("mouseleave", relance);
    f.addEventListener("focusin", stop); f.addEventListener("focusout", relance);
    f.addEventListener("pointerdown", stop); f.addEventListener("pointerup", relance);
    f.addEventListener("wheel", function () { stop(); relance(); }, { passive: true });
    function pas(t) {
      var dt = avant ? Math.min(t - avant, 50) : 16; avant = t;
      if (!pause && !document.hidden) {
        var moitie = f.scrollWidth / 2;
        pos += dt * vitesse;
        if (pos >= moitie) pos -= moitie;
        f.scrollLeft = pos;
      }
      requestAnimationFrame(pas);
    }
    requestAnimationFrame(pas);
  }
  function carteFilm(d) {
    var a = el("a", { "class": "carte-film", href: RACINE + d.lien, title: d.nom });
    a.style.setProperty("--rot", (Math.random() * 4 - 2).toFixed(2) + "deg");
    if (d.vignette) a.appendChild(el("img", { src: RACINE + d.vignette, alt: "Aperçu : " + d.nom, loading: "lazy" }));
    else a.appendChild(el("div", { "class": "repli" }, d.nom));
    a.appendChild(el("span", null, d.nom));
    return a;
  }
  function piedDeSite() {
    if (typeof SITE === "undefined" || !SITE.pellicule || !SITE.pellicule.length) return;
    var pied = el("footer", { "class": "pied-site" });
    pied.appendChild(el("h2", { "class": "titre-section" }, "Copeaux de pellicule"));
    var f = el("div", { "class": "pellicule", "data-auto": "", tabindex: "0", "aria-label": "Pellicule défilante des démos" });
    SITE.pellicule.forEach(function (d) { f.appendChild(carteFilm(d)); });
    pied.appendChild(f);
    pied.appendChild(el("p", null, "Survolez la pellicule pour la mettre en pause · molette ou flèches ← → pour la faire défiler."));
    document.body.appendChild(pied);
  }

  /* ---------- 6. Lightbox (identique sur toutes les pages médias) ---------- */
  function lightbox() {
    var liens = Array.prototype.slice.call(document.querySelectorAll("[data-lb]"));
    if (!liens.length) return;
    var box = el("div", { "class": "lightbox", role: "dialog", "aria-modal": "true", "aria-label": "Visionneuse", hidden: "" });
    var bF = el("button", { type: "button", "class": "lb-fermer", "aria-label": "Fermer" }, "×");
    var bP = el("button", { type: "button", "class": "lb-prec", "aria-label": "Image précédente" }, "←");
    var bS = el("button", { type: "button", "class": "lb-suiv", "aria-label": "Image suivante" }, "→");
    var img = el("img", { alt: "" });
    var leg = el("div", { "class": "lb-legende" });
    [bF, bP, bS, img, leg].forEach(function (n) { box.appendChild(n); });
    document.body.appendChild(box);
    var i = 0, retour = null;
    function montrer(n) {
      i = (n + liens.length) % liens.length;
      var l = liens[i];
      img.src = l.getAttribute("data-lb");
      img.alt = l.getAttribute("data-titre") || "";
      leg.textContent = "";
      leg.appendChild(document.createTextNode((i + 1) + " / " + liens.length + " — " + (l.getAttribute("data-titre") || "")));
      var dim = el("span"); leg.appendChild(document.createTextNode(" · ")); leg.appendChild(dim);
      img.onload = function () { dim.textContent = img.naturalWidth + " × " + img.naturalHeight + " px"; };
      if (l.getAttribute("data-ouvrir")) {
        leg.appendChild(el("br"));
        leg.appendChild(el("a", { href: l.getAttribute("data-ouvrir") }, "▶ Ouvrir la démo"));
      }
    }
    function ouvrir(n) { retour = document.activeElement; box.hidden = false; montrer(n); bF.focus(); }
    function fermer() { box.hidden = true; img.removeAttribute("src"); if (retour) retour.focus(); }
    liens.forEach(function (l, n) {
      l.addEventListener("click", function (e) { e.preventDefault(); ouvrir(n); });
    });
    bF.addEventListener("click", fermer);
    bP.addEventListener("click", function () { montrer(i - 1); });
    bS.addEventListener("click", function () { montrer(i + 1); });
    box.addEventListener("click", function (e) { if (e.target === box) fermer(); });
    document.addEventListener("keydown", function (e) {
      if (box.hidden) return;
      if (e.key === "Escape") fermer();
      else if (e.key === "ArrowLeft") montrer(i - 1);
      else if (e.key === "ArrowRight") montrer(i + 1);
    });
  }

  /* ---------- 7. Métadonnées lues par le navigateur ---------- */
  function mmss(s) { if (!isFinite(s)) return "?"; s = Math.round(s); return Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2); }
  function metadonnees() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-meta-cible]"), function (m) {
      var cible = document.getElementById(m.getAttribute("data-meta-cible"));
      if (!cible) return;
      function maj() {
        if (m.tagName === "IMG" && m.naturalWidth) cible.textContent = m.naturalWidth + " × " + m.naturalHeight + " px";
        else if (m.tagName === "VIDEO" && m.videoWidth) cible.textContent = m.videoWidth + " × " + m.videoHeight + " px · " + mmss(m.duration);
        else if (m.tagName === "AUDIO" && m.duration) cible.textContent = mmss(m.duration);
      }
      if (m.tagName === "IMG") { if (m.complete) maj(); m.addEventListener("load", maj); }
      else { if (m.readyState >= 1) maj(); m.addEventListener("loadedmetadata", maj); }
    });
  }

  /* ---------- 8. Curseur maison : anneau pointillé + traînée lumineuse ---------- */
  function svgCurseur(c1, c2, plein) {
    var s = '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">' +
      '<circle cx="20" cy="20" r="15" fill="none" stroke="' + c1 + '" stroke-opacity=".35" stroke-width="5"/>' +
      '<circle cx="20" cy="20" r="15" fill="none" stroke="' + c1 + '" stroke-width="2.2" stroke-dasharray="4 3"/>' +
      '<circle cx="20" cy="20" r="' + (plein ? 4.5 : 2.2) + '" fill="' + c2 + '" stroke="' + c1 + '" stroke-width="1"/></svg>';
    return 'url("data:image/svg+xml,' + encodeURIComponent(s) + '") 20 20, ' + (plein ? "pointer" : "auto");
  }
  function majCurseur() {
    var t = themeParId(html.getAttribute("data-theme")) || themes()[0];
    if (!t) return;
    html.style.setProperty("--curseur", svgCurseur(t[5], t[6], false));
    html.style.setProperty("--curseur-lien", svgCurseur(t[6], t[5], true));
    html.classList.add("curseur-maison");
  }
  function traine() {
    if (reduit || !window.matchMedia || !matchMedia("(pointer: fine)").matches) return;
    var cv = el("canvas", { id: "traine-curseur", "aria-hidden": "true" });
    document.body.appendChild(cv);
    var cx = cv.getContext("2d"), parts = [], actif = false;
    function taille() { cv.width = innerWidth; cv.height = innerHeight; }
    taille(); addEventListener("resize", taille);
    addEventListener("mousemove", function (e) {
      var t = themeParId(html.getAttribute("data-theme")) || themes()[0];
      for (var k = 0; k < 2; k++) parts.push({
        x: e.clientX + (Math.random() - .5) * 6, y: e.clientY + (Math.random() - .5) * 6,
        vx: (Math.random() - .5) * .6, vy: Math.random() * .8 + .2,
        r: Math.random() * 3 + 1.5, v: 1, c: Math.random() < .6 ? t[5] : t[6]
      });
      if (parts.length > 120) parts.splice(0, parts.length - 120);
      if (!actif) { actif = true; requestAnimationFrame(dessin); }
    });
    function dessin() {
      cx.clearRect(0, 0, cv.width, cv.height);
      parts = parts.filter(function (p) { return p.v > 0.02; });
      parts.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.v *= 0.94;
        cx.globalAlpha = p.v * .8; cx.fillStyle = p.c;
        cx.shadowColor = p.c; cx.shadowBlur = 8;
        cx.beginPath(); cx.arc(p.x, p.y, p.r * (0.5 + p.v / 2), 0, 6.283); cx.fill();
      });
      if (parts.length) requestAnimationFrame(dessin); else { actif = false; cx.clearRect(0, 0, cv.width, cv.height); }
    }
  }

  /* ---------- Démarrage ---------- */
  appliquerTheme(html.getAttribute("data-theme") || "clair", false);
  document.addEventListener("DOMContentLoaded", function () {
    reparerMenus();
    construirePanneau();
    appliquerTheme(html.getAttribute("data-theme") || "clair", false);
    appliquerPolice(html.getAttribute("data-police") || 0, false);
    lierBarre();
    Array.prototype.forEach.call(document.querySelectorAll(".pellicule"), animerPellicule);
    piedDeSite();
    var pieds = document.querySelectorAll(".pied-site .pellicule");
    if (pieds.length) animerPellicule(pieds[pieds.length - 1]);
    lightbox();
    metadonnees();
    traine();
  });
  window.addEventListener("load", reparerMenus); // au cas où un script distant agit tard
  window.addEventListener("storage", function (e) {
    if (e.key === "theme" && e.newValue) appliquerTheme(e.newValue, false);
    if (e.key === "police") appliquerPolice(e.newValue, false);
  });
})();
