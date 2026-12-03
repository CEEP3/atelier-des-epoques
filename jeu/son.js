// Sons synthétisés (Web Audio), coupés par défaut. Aucun fichier audio.
let ac = null, actif = false, maitre = null;

function contexte() {
  if (!ac) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ac = new AC();
    maitre = ac.createGain();
    maitre.gain.value = 0.18;
    maitre.connect(ac.destination);
  }
  if (ac.state === 'suspended') ac.resume();
  return ac;
}

export function activer(oui) { actif = !!oui; if (actif) contexte(); }
export const estActif = () => actif;

function note(freq, debut, duree, type = 'triangle', vol = 0.6) {
  const c = contexte(); if (!c) return;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.value = freq;
  const t = c.currentTime + debut;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, t + duree);
  o.connect(g); g.connect(maitre);
  o.start(t); o.stop(t + duree + 0.02);
}

function bruit(duree, vol, filtre = 1200) {
  const c = contexte(); if (!c) return;
  const buf = c.createBuffer(1, Math.floor(c.sampleRate * duree), c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = buf; f.type = 'bandpass'; f.frequency.value = filtre; g.gain.value = vol;
  s.connect(f); f.connect(g); g.connect(maitre); s.start();
}

export function clic() { if (actif) note(520 + Math.random() * 80, 0, 0.07, 'square', 0.15); }
export function feu() { if (actif) { bruit(0.25, 0.5, 900); bruit(0.12, 0.3, 2500); } }
export function achat() { if (actif) { note(392, 0, 0.1); note(523, 0.07, 0.14); } }
export function invention() { if (actif) [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.08, 0.3, 'triangle', 0.4)); }
export function jalon() { if (actif) { note(659, 0, 0.15); note(880, 0.1, 0.3); } }
export function bond() {
  if (!actif) return;
  [262, 330, 392, 523, 659, 784].forEach((f, i) => note(f, i * 0.12, 0.6, 'triangle', 0.35));
  [131, 196].forEach((f, i) => note(f, 0.7 + i * 0.05, 1.2, 'sine', 0.4));
}
export function evenement() { if (actif) { note(440, 0, 0.12, 'sine'); note(554, 0.12, 0.12, 'sine'); note(659, 0.24, 0.25, 'sine'); } }

// Crépitement léger du feu, de temps en temps
export function ambiance(niveauFeu) {
  if (actif && niveauFeu > 0 && Math.random() < 0.25 * (niveauFeu / 100)) bruit(0.05 + Math.random() * 0.08, 0.12, 1500 + Math.random() * 2000);
}
