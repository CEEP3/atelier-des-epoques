// Panorama en pixel art : il montre la civilisation qui grandit (feu, huttes, temples, moulins, cathédrale…).
import { TRANCHES, CARAVANE } from './donnees.js';

const W = 320, H = 120, SOL = 92;
const CYCLE = 300; // secondes de jeu pour un jour complet

let ctx;
const r = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
const melange = (a, b, t) => {
  const pa = a.match(/\w\w/g).map((x) => parseInt(x, 16)), pb = b.match(/\w\w/g).map((x) => parseInt(x, 16));
  return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, '0')).join('');
};

// Petit hasard stable (pour placer étoiles et maisons toujours au même endroit)
const stable = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

function ciel(phase) {
  // phase : 0 minuit, 0.25 aube, 0.5 midi, 0.75 crépuscule
  const lum = Math.max(0, Math.sin((phase - 0.25) * Math.PI * 2) * 0.5 + 0.5);
  const haut = melange('0b0a24', '5aa6e0', lum), bas = melange('241a3a', 'f2c08a', lum * (1 - Math.abs(phase - 0.5)) * 1.2 > 1 ? 1 : lum);
  for (let y = 0; y < SOL; y += 4) r(0, y, W, 4, melange(haut, bas, y / SOL));
  return lum;
}

function astres(phase, lum, t) {
  if (lum < 0.45) {
    for (let i = 0; i < 40; i++) {
      const sc = stable(i) * 1000 + t / 900;
      if (Math.sin(sc) > -0.3) r(stable(i + 50) * W, stable(i + 99) * 55, 1, 1, lum < 0.2 ? '#ffffff' : '#9aa0c8');
    }
  }
  // Soleil le jour, lune la nuit, qui traversent le ciel
  const a = (phase + 0.25) % 1;
  const x = a * (W + 40) - 20, y = 70 - Math.sin(a * Math.PI) * 58;
  if (lum > 0.3) { r(x - 4, y - 4, 9, 9, '#ffe38a'); r(x - 3, y - 5, 7, 11, '#ffe38a'); r(x - 5, y - 3, 11, 7, '#ffe38a'); }
  const am = (phase + 0.75) % 1, xm = am * (W + 40) - 20, ym = 70 - Math.sin(am * Math.PI) * 58;
  if (lum < 0.6) { r(xm - 3, ym - 3, 7, 7, '#e8e6d0'); r(xm, ym - 3, 4, 4, '#c8c4a8'); }
}

function collines(lum) {
  const c1 = melange('15122a', '4a7a4a', lum), c2 = melange('1d1830', '5f9a52', lum);
  for (let x = 0; x < W; x += 2) {
    const h1 = 18 + Math.sin(x / 37) * 7 + Math.sin(x / 13) * 2;
    r(x, SOL - h1, 2, h1, c1);
  }
  for (let x = 0; x < W; x += 2) {
    const h2 = 9 + Math.sin(x / 23 + 2) * 4;
    r(x, SOL - h2, 2, h2, c2);
  }
  r(0, SOL, W, H - SOL, melange('1a1408', '6a5a2a', lum));
  for (let x = 0; x < W; x += 6) r(x + (stable(x) * 4 | 0), SOL + 2 + (stable(x + 1) * 20 | 0), 2, 1, melange('2a2010', '7a6a32', lum));
}

function feu(x, y, niveau, t) {
  // Pierres du foyer
  r(x - 7, y + 1, 4, 3, '#5a5560'); r(x - 2, y + 2, 4, 2, '#6a6570'); r(x + 3, y + 1, 4, 3, '#5a5560');
  r(x - 4, y - 1, 8, 2, '#4a2a18');
  if (niveau <= 0) { r(x - 2, y - 3, 4, 2, '#3a3a3a'); return; }
  const taille = 3 + Math.round(niveau / 100 * 9);
  for (let i = 0; i < taille; i++) {
    const w = Math.max(1, Math.round((taille - i) * 0.8 + Math.sin(t / 90 + i) * 1.2));
    const c = i < taille * 0.35 ? '#ff5a1a' : i < taille * 0.7 ? '#ff9a2a' : '#ffe06a';
    r(x - w / 2 + Math.sin(t / 120 + i * 0.7) * 0.8, y - 2 - i, w, 1, c);
  }
  // Étincelles
  for (let i = 0; i < 3; i++) {
    const p = ((t / 1000 + i / 3) % 1);
    ctx.globalAlpha = 1 - p;
    r(x + Math.sin(i * 3 + t / 300) * 4, y - taille - p * 18, 1, 1, '#ffd06a');
    ctx.globalAlpha = 1;
  }
}

function halo(x, y, rayon, force) {
  const g = ctx.createRadialGradient(x, y, 2, x, y, rayon);
  g.addColorStop(0, `rgba(255,170,80,${0.35 * force})`);
  g.addColorStop(1, 'rgba(255,170,80,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - rayon, y - rayon, rayon * 2, rayon * 2);
}

function hutte(x, y, nuit) {
  r(x - 6, y - 6, 13, 6, '#7a5232');
  for (let i = 0; i < 6; i++) r(x - 6 + i, y - 7 - i, 13 - i * 2, 1, '#a87a3a');
  r(x - 1, y - 4, 3, 4, nuit ? '#ffb85a' : '#2a1a10');
}

function maisonBrique(x, y, nuit, i) {
  r(x - 7, y - 10, 14, 10, '#b06a4a'); r(x - 8, y - 12, 16, 2, '#7a3a2a');
  r(x - 4, y - 7, 3, 3, nuit && stable(i) > 0.3 ? '#ffd27a' : '#3a2a3a'); r(x + 2, y - 5, 3, 5, '#4a2a1a');
}

function maisonPierre(x, y, nuit, i) {
  r(x - 7, y - 14, 14, 14, '#8a8a92'); for (let k = 0; k < 7; k++) r(x - 8 + k, y - 15 - k, 16 - k * 2, 1, '#5a3a3a');
  r(x - 4, y - 10, 3, 3, nuit && stable(i + 7) > 0.3 ? '#ffd27a' : '#2a2a3a'); r(x + 2, y - 6, 3, 6, '#4a2a1a');
}

function maisonBourgeoise(x, y, nuit, i) {
  r(x - 8, y - 18, 16, 18, '#d8b88a'); r(x - 9, y - 20, 18, 2, '#8a3a2a'); r(x - 7, y - 22, 14, 2, '#8a3a2a');
  r(x - 5, y - 15, 3, 4, nuit && stable(i + 3) > 0.3 ? '#ffd27a' : '#3a3a5a'); r(x + 2, y - 15, 3, 4, nuit && stable(i + 11) > 0.4 ? '#ffd27a' : '#3a3a5a');
  r(x - 2, y - 7, 4, 7, '#5a3a1a');
}

// La Grande Coupole : un dôme de briques rouges posé sur une église.
function coupole(x, y, fini, av, nuit) {
  if (!fini) return echafaudage(x - 16, y, 32, 40, av);
  r(x - 18, y - 16, 36, 16, '#e8dcc0');
  for (let k = 0; k < 10; k++) { const w = Math.round(Math.sqrt(1 - (k / 10) ** 2) * 14); r(x - w, y - 17 - k * 2, w * 2, 2, k % 3 === 0 ? '#e8dcc0' : '#b4523a'); }
  r(x - 2, y - 40, 4, 4, '#e8dcc0'); r(x - 1, y - 43, 2, 3, '#d8c890');
  r(x - 4, y - 10, 8, 10, nuit ? '#ffcf7a' : '#4a3a2a');
}

// Usine en briques avec sa cheminée qui fume (si elle a du charbon).
function usine(x, y, t, i, marche) {
  r(x - 12, y - 12, 24, 12, '#8a4a3a');
  for (let k = 0; k < 3; k++) { r(x - 12 + k * 8, y - 16, 8, 4, '#6a3a2a'); r(x - 12 + k * 8, y - 16, 4, 2, '#7a4434'); }
  r(x + 6, y - 30, 4, 18, '#5a2a1a');
  r(x - 8, y - 8, 3, 3, '#ffcf7a'); r(x - 2, y - 8, 3, 3, '#ffcf7a');
  if (marche) for (let k = 0; k < 4; k++) {
    const p = ((t / 900 + k / 4 + i * 0.3) % 1);
    const g = Math.round(90 + p * 80);
    r(x + 7 + p * 10 - 2, y - 33 - p * 22, 3 + Math.round(p * 4), 3 + Math.round(p * 3), `rgba(${g},${g},${g},${0.7 - p * 0.6})`);
  }
}

function immeuble(x, y, nuit, i) {
  r(x - 8, y - 26, 16, 26, '#9a7a62'); r(x - 9, y - 27, 18, 2, '#4a3a3a');
  for (let l = 0; l < 4; l++) for (let c = 0; c < 3; c++) r(x - 6 + c * 5, y - 23 + l * 6, 2, 3, nuit && stable(i * 12 + l * 3 + c) > 0.45 ? '#ffd27a' : '#3a3a4a');
}

// Le Palais de l'Exposition : une grande halle de fer et de verre.
function exposition(x, y, fini, av, nuit) {
  if (!fini) return echafaudage(x - 22, y, 44, 30, av);
  r(x - 24, y - 14, 48, 14, nuit ? '#ffe6a0' : '#a8d0e0');
  for (let k = 0; k < 8; k++) { const w = Math.round(Math.sqrt(1 - (k / 8) ** 2) * 12); r(x - w, y - 15 - k * 2, w * 2, 2, nuit ? '#ffe6a0' : '#c0e0ec'); }
  for (let k = 0; k < 7; k++) r(x - 24 + k * 8, y - 14, 1, 14, '#5a6470');
  r(x - 24, y - 15, 48, 1, '#5a6470');
}

// Immeubles modernes et tours : de plus en plus hauts, fenêtres allumées la nuit.
function tourVerre(x, y, h, nuit, i, couleur) {
  r(x - 7, y - h, 14, h, couleur);
  for (let l = 0; l < Math.floor((h - 4) / 5); l++) for (let c = 0; c < 3; c++) r(x - 5 + c * 4, y - h + 3 + l * 5, 2, 2, nuit && stable(i * 31 + l * 3 + c) > 0.4 ? '#ffe08a' : '#5a7090');
}

function centraleElec(x, y, t, i, marche) {
  r(x - 12, y - 14, 24, 14, '#7a7a82'); r(x - 10, y - 30, 8, 16, '#9a9aa2'); r(x - 11, y - 31, 10, 2, '#6a6a72');
  r(x + 4, y - 22, 5, 8, '#5a5a62');
  if (marche) for (let k = 0; k < 4; k++) {
    const p = ((t / 1100 + k / 4 + i * 0.37) % 1);
    r(x - 8 + p * 6, y - 34 - p * 18, 4 + Math.round(p * 5), 3 + Math.round(p * 3), `rgba(235,235,240,${0.8 - p * 0.7})`);
  }
}

function antenne(x, y, t) {
  r(x, y - 34, 2, 34, '#9aa0aa'); r(x - 4, y - 24, 10, 1, '#9aa0aa'); r(x - 3, y - 14, 8, 1, '#9aa0aa');
  if (Math.floor(t / 600) % 2) r(x, y - 36, 2, 2, '#ff4040');
}

// La fusée sur son pas de tir : étages ajoutés au fil des chantiers, puis décollage.
function fusee(x, y, e, t) {
  const fini = (id) => e.chantiers[id] >= 10;
  const n = ['moteurs', 'reservoirs', 'navigation', 'capsule'].filter((id) => e.chantiers[id] > 0).length;
  if (!n) return;
  r(x - 14, y - 2, 28, 2, '#5a5a62'); r(x + 8, y - 46, 3, 44, '#8a6a3a');
  let dy = 0;
  if (fini('lancement')) dy = ((t / 20) % 260);
  const b = y - 2 - dy;
  if (e.chantiers.moteurs > 0) { r(x - 5, b - 12, 10, 12, '#e8e8ee'); r(x - 7, b - 4, 2, 4, '#c03030'); r(x + 5, b - 4, 2, 4, '#c03030'); }
  if (e.chantiers.reservoirs > 0) r(x - 4, b - 26, 8, 14, fini('reservoirs') ? '#f0f0f4' : '#c8c8d0');
  if (e.chantiers.navigation > 0) { r(x - 3, b - 34, 6, 8, '#d8d8e0'); r(x - 1, b - 31, 2, 2, '#3a5aa0'); }
  if (e.chantiers.capsule > 0) { r(x - 2, b - 38, 4, 4, '#e8e8ee'); r(x - 1, b - 40, 2, 2, '#c03030'); }
  if (fini('lancement')) for (let k = 0; k < 5; k++) r(x - 3 + (k % 3) - 1, b + k * 3, 6 - k, 3, k < 2 ? '#ffd040' : '#ff8030');
}

function temple(x, y) {
  r(x - 16, y - 3, 32, 3, '#d8d0b8'); r(x - 14, y - 5, 28, 2, '#e8e0c8');
  for (let i = 0; i < 5; i++) r(x - 12 + i * 6, y - 19, 3, 14, '#efe8d4');
  r(x - 15, y - 21, 30, 2, '#e8e0c8');
  for (let i = 0; i < 7; i++) r(x - 15 + i * 2, y - 22 - i, 30 - i * 4, 1, '#d8d0b8');
}

function echafaudage(x, y, w, h, avancement) {
  const hb = Math.round(h * avancement);
  r(x, y - hb, w, hb, '#9a8a6a');
  for (let i = 0; i <= w; i += 6) r(x + i, y - h, 1, h, '#6a4a2a');
  for (let j = 0; j <= h; j += 6) r(x, y - j, w, 1, '#6a4a2a');
}

function jardins(x, y, fini, av) {
  if (!fini) return echafaudage(x - 14, y, 28, 18, av);
  for (let i = 0; i < 3; i++) {
    r(x - 14 + i * 4, y - 6 - i * 6, 28 - i * 8, 6, '#c8b088');
    r(x - 14 + i * 4, y - 7 - i * 6, 28 - i * 8, 2, '#4a9a4a');
    for (let k = 0; k < 28 - i * 8; k += 4) r(x - 13 + i * 4 + k, y - 9 - i * 6, 2, 2, '#6aba5a');
  }
}

function phare(x, y, fini, av, t, nuit) {
  if (!fini) return echafaudage(x - 5, y, 10, 34, av);
  r(x - 5, y - 26, 10, 26, '#e8e0c8'); r(x - 4, y - 34, 8, 8, '#d8d0b8'); r(x - 3, y - 37, 6, 3, '#8a6a3a');
  r(x - 2, y - 33, 4, 5, '#ffd86a');
  if (nuit) {
    const a = (t / 2000) % 1;
    ctx.globalAlpha = 0.25;
    ctx.fillStyle = '#ffe9a0';
    ctx.beginPath();
    const dir = Math.cos(a * Math.PI * 2) * 60;
    ctx.moveTo(x, y - 31); ctx.lineTo(x + dir, y - 40); ctx.lineTo(x + dir, y - 24); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;
  }
}

function moulin(x, y, t, i) {
  r(x - 4, y - 18, 8, 18, '#c8b898'); r(x - 5, y - 20, 10, 3, '#7a3a2a');
  const a = t / 900 + i;
  ctx.strokeStyle = '#e8e0d0'; ctx.lineWidth = 2;
  for (let k = 0; k < 4; k++) {
    const an = a + k * Math.PI / 2;
    ctx.beginPath(); ctx.moveTo(x, y - 16); ctx.lineTo(x + Math.cos(an) * 11, y - 16 + Math.sin(an) * 11); ctx.stroke();
  }
}

function cathedrale(x, y, fini, av, nuit) {
  if (!fini) return echafaudage(x - 18, y, 36, 44, av);
  r(x - 18, y - 24, 36, 24, '#9a96a0');
  r(x - 18, y - 46, 9, 46, '#8a8690'); r(x + 9, y - 46, 9, 46, '#8a8690');
  for (let k = 0; k < 6; k++) { r(x - 18 + k, y - 47 - k * 2, 9 - k * 2, 2, '#6a6670'); r(x + 9 + k, y - 47 - k * 2, 9 - k * 2, 2, '#6a6670'); }
  r(x - 5, y - 20, 10, 10, nuit ? '#ffcf7a' : '#5a6aa0'); r(x - 1, y - 20, 2, 10, '#6a6670'); r(x - 5, y - 16, 10, 2, '#6a6670');
  r(x - 3, y - 8, 6, 8, '#3a2a1a');
}

function chateau(x, y) {
  r(x - 14, y - 16, 28, 16, '#7a7680');
  for (let i = 0; i < 7; i++) if (i % 2 === 0) r(x - 14 + i * 4, y - 19, 4, 3, '#7a7680');
  r(x - 18, y - 24, 8, 24, '#6a6670'); r(x + 10, y - 24, 8, 24, '#6a6670');
  r(x - 18, y - 27, 2, 3, '#6a6670'); r(x - 12, y - 27, 2, 3, '#6a6670'); r(x + 10, y - 27, 2, 3, '#6a6670'); r(x + 16, y - 27, 2, 3, '#6a6670');
  r(x - 3, y - 8, 6, 8, '#3a2a1a');
  r(x + 13, y - 34, 1, 8, '#4a3a2a'); r(x + 14, y - 34, 5, 3, '#c0392b');
}

function personnage(x, y, i, t, nuit) {
  const couleurs = ['#c0563a', '#5a7ab0', '#7a9a4a', '#b0884a', '#8a5ab0', '#4a9a9a'];
  const marche = stable(i) > 0.5;
  let px = x;
  if (marche) px = x + Math.sin(t / 2500 + i * 2) * 14;
  const pas = marche ? Math.floor(t / 200 + i) % 2 : 0;
  r(px, y - 7, 3, 3, nuit ? '#a07a5a' : '#e8b88a');
  r(px, y - 4, 3, 3, couleurs[i % couleurs.length]);
  r(px + (pas ? 0 : 1), y - 1, 1, 1, '#2a2030'); r(px + (pas ? 2 : 1), y - 1, 1, 1, '#2a2030');
}

function caravanes(e, t) {
  for (const [i, c] of e.caravanes.entries()) {
    const p = Math.min(1, Math.max(0, (e.temps - c.depart) / (c.fin - c.depart)));
    // Aller puis retour
    const x = p < 0.5 ? 150 + p * 2 * 190 : 340 - (p - 0.5) * 2 * 190;
    const y = 112 - i * 4;
    const sens = p < 0.5 ? 1 : -1;
    const pas = Math.floor(t / 250) % 2;
    if (c.route) {
      // Un navire à voile sur la mer, à l'horizon
      const ny = 100 - i * 3;
      r(x - 7, ny, 14, 3, '#6a3a1a'); r(x - 5, ny + 3, 10, 1, '#4a2a10');
      r(x - 1, ny - 10, 1, 10, '#4a2a10'); r(x - 5, ny - 9, 4, 7, '#f0e8d0'); r(x + 1, ny - 8, 4, 6, '#f0e8d0');
      continue;
    }
    r(x - 5, y - 7, 10, 4, '#c8a060'); r(x + sens * 4, y - 10, 3, 4, '#c8a060');
    r(x - 4, y - 3, 1, 3 - pas, '#8a6a3a'); r(x + 3, y - 3, 1, 2 + pas, '#8a6a3a');
    r(x - 3, y - 10, 5, 3, '#a03a3a');
  }
}

export function initialiser(canvas) {
  ctx = canvas.getContext('2d');
}

export function dessiner(e, t) {
  if (!ctx) return;
  const phase = ((e.temps % CYCLE) / CYCLE + 0.3) % 1;
  const lum = ciel(phase);
  const nuit = lum < 0.35;
  astres(phase, lum, t);

  // Au début, la vue est serrée sur le feu de camp ; elle s'élargit quand le campement grandit.
  const taille = e.epoque > 0 ? 1 : Math.min(1, (e.batiments.hutte + e.habitants / 4) / 9);
  const zoom = 2.2 - 1.2 * taille;
  ctx.save();
  ctx.translate(160, SOL + 14);
  ctx.scale(zoom, zoom);
  ctx.translate(-160, -(SOL + 14));
  collines(lum);

  const fini = (id) => e.chantiers[id] >= TRANCHES;
  const av = (id) => e.chantiers[id] / TRANCHES;

  // Fond : monuments et grands bâtiments
  if (e.epoque >= 1) temple(60, SOL);
  if (e.chantiers.jardins > 0) jardins(270, SOL, fini('jardins'), av('jardins'));
  if (e.chantiers.phare > 0) phare(300, SOL, fini('phare'), av('phare'), t, nuit);
  if (e.epoque >= 2) chateau(30, SOL);
  if (e.chantiers.cathedrale > 0) cathedrale(200, SOL, fini('cathedrale'), av('cathedrale'), nuit);
  if ((e.batiments.centreDonnees || 0) + (e.batiments.observatoireSpatial || 0) > 0) antenne(18, SOL, t);
  for (let i = 0; i < Math.min(2, e.batiments.centrale || 0); i++) centraleElec(312 - i * 26, SOL - 4, t, i, e.res.charbon > 0);
  if (e.epoque >= 7) fusee(150, SOL - 8, e, t);
  if (e.chantiers.exposition > 0) exposition(95, SOL, fini('exposition'), av('exposition'), nuit);
  for (let i = 0; i < Math.min(4, e.batiments.usine || 0); i++) usine(285 - i * 30, SOL - 4, t, i, e.res.charbon > 0);
  if (e.chantiers.coupole > 0) coupole(245, SOL, fini('coupole'), av('coupole'), nuit);
  for (let i = 0; i < Math.min(3, e.batiments.moulin); i++) moulin(110 + i * 22, SOL - 2, t, i);

  // Habitations
  const places = [];
  for (let i = 0; i < 22; i++) places.push(28 + ((i * 53) % 270));
  let k = 0;
  for (let i = 0; i < Math.min(4, e.batiments.habitatOrbital || 0); i++, k++) tourVerre(places[k], SOL + 2, 52, nuit, i + 40, '#8aa0c0');
  for (let i = 0; i < Math.min(5, e.batiments.tour || 0); i++, k++) tourVerre(places[k], SOL + 2, 44, nuit, i + 20, '#6a80a0');
  for (let i = 0; i < Math.min(6, e.batiments.immeubleModerne || 0); i++, k++) tourVerre(places[k], SOL + 2, 32, nuit, i, '#b0a090');
  for (let i = 0; i < Math.min(6, e.batiments.immeubleOuvrier || 0); i++, k++) immeuble(places[k], SOL + 2, nuit, i);
  for (let i = 0; i < Math.min(6, e.batiments.maisonBourgeoise || 0); i++, k++) maisonBourgeoise(places[k], SOL + 3, nuit, i);
  for (let i = 0; i < Math.min(6, e.batiments.maisonPierre); i++, k++) maisonPierre(places[k], SOL + 4, nuit, i);
  for (let i = 0; i < Math.min(6, e.batiments.maison); i++, k++) maisonBrique(places[k], SOL + 6, nuit, i);
  for (let i = 0; i < Math.min(10, e.batiments.hutte); i++, k++) hutte(places[k], SOL + 8, nuit);

  // Le feu de camp au centre
  const fx = 160, fy = SOL + 14;
  if (nuit || e.feu > 0) halo(fx, fy - 4, 18 + e.feu / 6, (e.feu / 100) * (nuit ? 1 : 0.4));
  feu(fx, fy, e.feu, t);

  // Habitants autour du feu
  const n = Math.min(16, e.habitants);
  for (let i = 0; i < n; i++) {
    const a = (i / Math.max(1, n)) * Math.PI * 2 + 0.4;
    const rx = 14 + (i % 3) * 9, ry = 4 + (i % 3) * 2;
    personnage(fx + Math.cos(a) * rx, fy + 2 + Math.sin(a) * ry, i, t, nuit);
  }

  caravanes(e, t);
  ctx.restore();

  // Voile nocturne
  if (nuit) {
    ctx.fillStyle = `rgba(10,8,30,${(0.35 - lum) * 0.9})`; ctx.fillRect(0, 0, W, H);
    const cy = SOL + 10 - (zoom - 1) * 4;
    halo(160, cy, (22 + e.feu / 5) * zoom, e.feu / 100 * 0.7);
  }
}
