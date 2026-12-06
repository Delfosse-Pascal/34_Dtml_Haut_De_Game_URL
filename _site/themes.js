/* Source unique des thèmes : lu par generer.js (CSS + contrôle contraste) et par site.js (panneau). */
"use strict";
var THEMES = [
  // id, nom, fond, fondCarte, texte, accent1, accent2, bordure, or (titres serif dorés)
  ["clair", "Clair (ivoire cire)", "#fbf5ea", "#fffaf2", "#2b2118", "#8a4a1f", "#46664a", "#c9b79c", "#6e5210"],
  ["sombre", "Sombre (cire brûlée)", "#1e1714", "#2c221d", "#f3e9dc", "#f0a868", "#a9d1a9", "#5a4a40", "#e3b764"],
  ["lavande", "Lavande de Provence", "#f3effa", "#fbf9fe", "#2e2440", "#6a3fa0", "#3f5f80", "#b9a8d8", "#6e5210"],
  ["nuit", "Nuit d’encre", "#0f1629", "#18213a", "#e6ecff", "#8fb0ff", "#8ad6c8", "#34446e", "#e3b764"],
  ["menthe", "Menthe glacée", "#eef8f3", "#f7fdfa", "#173a2c", "#146b4a", "#2c5f6e", "#9fd3bd", "#6e5210"],
  ["foret", "Forêt profonde", "#111c16", "#1a2a20", "#e5f2e6", "#9ed38a", "#e2c27a", "#355a40", "#e3b764"],
  ["couchant", "Coucher de soleil", "#fff1ea", "#fff8f4", "#3a1d14", "#a83c1b", "#8a2f62", "#f0b9a0", "#6e5210"],
  ["braise", "Braise", "#1a0e0b", "#2a1612", "#fbe9e1", "#ff8a5c", "#ffc04d", "#5a2a20", "#ffc04d"],
  ["lagon", "Lagon", "#eaf6fb", "#f6fbfe", "#10313d", "#0b5f7a", "#2d6b55", "#9fd0e2", "#6e5210"],
  ["abysses", "Abysses", "#06161c", "#0d232b", "#e1f4f8", "#5fd3d0", "#8fb8ff", "#1f4a56", "#e3b764"],
  ["journal", "Papier journal", "#f0efea", "#fafaf7", "#222222", "#8e1b1b", "#3a3a3a", "#bdbab0", "#6e5210"],
  ["ardoise", "Ardoise", "#232a33", "#2e3742", "#e8edf2", "#9cc3e6", "#c9d68f", "#56636f", "#e3b764"],
  ["barbe", "Barbe à papa", "#fff0f6", "#fff8fb", "#3d1530", "#a3215f", "#5a3fb0", "#f0b4d2", "#6e5210"],
  ["neon", "Néon rétro", "#160d2a", "#221540", "#f3eaff", "#3df2ff", "#ff6ec7", "#5a3a9a", "#ffd166"],
  ["sable", "Sable du désert", "#f6efdc", "#fbf7ec", "#33280f", "#7a5410", "#56481e", "#d8c79a", "#6e5210"],
  ["chocolat", "Chocolat chaud", "#2a1a12", "#3a261b", "#f6e9dc", "#e8a46a", "#b8d49a", "#6a4a36", "#e3b764"],
  ["citron", "Citron pressé", "#fffbdc", "#fffdf0", "#2f2b05", "#655700", "#3e6a1c", "#e6d870", "#6e5210"],
  ["terminal", "Terminal vert", "#050a05", "#0b140b", "#b8ffb8", "#39ff6a", "#2fe05a", "#1f5a2a", "#d8e86a"],
  ["givre", "Givre nordique", "#edf4fb", "#f7fafd", "#14243a", "#1f5aa6", "#4a5f8a", "#b8cde6", "#6e5210"],
  ["aurore", "Aurore boréale", "#0c1426", "#142040", "#e8f0ff", "#6fe3b0", "#c49bff", "#2f4470", "#e3b764"],
  ["cerise", "Cerise", "#fdeef0", "#fff7f8", "#3a0f17", "#a3122e", "#6e1f50", "#eeb3bd", "#6e5210"],
  ["vin", "Vin de Bourgogne", "#1f0a12", "#2e111c", "#fbe6ec", "#ff8fb0", "#e8c06a", "#6a2a40", "#e8c06a"],
  ["minuit", "Minuit doré", "#0b0b08", "#16150f", "#f3ead2", "#e8c062", "#d8b250", "#4a4230", "#e8c062"]
];
if (typeof module !== "undefined") module.exports = THEMES;
