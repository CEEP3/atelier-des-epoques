// Interface de L'Atelier des époques.
import * as M from './moteur.js';
import { RELIQUES, VARIANTES, EPOQUES, RESSOURCES, METIERS, BATIMENTS, INVENTIONS, CHANTIERS, TRANCHES, CARAVANE, EXPEDITIONS, MECENAT, FEU, CLIC, EVENEMENTS } from './donnees.js';
import * as Panorama from './panorama.js';
import * as Son from './son.js';
import { FICHES } from './histoire.js';

const CLE = 'atelier-des-epoques:partie';
const CLE_SON = 'atelier-des-epoques:son';
const $ = (s) => document.querySelector(s);

// --------------------------------------------------------------- Chargement de la partie
let e;
let rattrapage = null;
function lireSauvegarde() {
  try {
    const t = localStorage.getItem(CLE);
    if (t) {
      e = M.charger(t);
      const absence = (Date.now() - (e.sauvegardeLe || Date.now())) / 1000;
      rattrapage = M.rattraper(e, absence);
      return;
    }
  } catch { /* sauvegarde absente ou abîmée */ }
  e = M.etatInitial();
}
function sauvegarder() {
  try { localStorage.setItem(CLE, M.serialiser(e)); } catch { /* stockage indisponible */ }
}
// Déménagement depuis ceep3.github.io : la partie arrive dans l'adresse (#ceep3-demenagement=…),
// jamais envoyée au serveur. Une seule fois par appareil.
async function lireColis(h) {
  try {
    const m = h.match(/^#ceep3-demenagement=([zj])\.([A-Za-z0-9_-]+)$/);
    if (!m) return null;
    const b = atob(m[2].replace(/-/g, '+').replace(/_/g, '/'));
    const o = Uint8Array.from(b, (c) => c.charCodeAt(0));
    const t = m[1] === 'z'
      ? await new Response(new Blob([o]).stream().pipeThrough(new DecompressionStream('gzip'))).text()
      : new TextDecoder().decode(o);
    return JSON.parse(t);
  } catch { return null; }
}
async function recevoirDemenagement() {
  const h = location.hash;
  if (!h.startsWith('#ceep3-demenagement=')) return;
  history.replaceState(null, '', location.pathname + location.search);
  const MARQUE = 'ceep3-demenagement:atelier-des-epoques';
  try {
    if (localStorage.getItem(MARQUE)) return;
    const o = await lireColis(h);
    if (!o || o.app !== 'atelier-des-epoques' || typeof o.partie !== 'string') return;
    M.charger(o.partie); // vérifie que la partie est lisible
    if (!localStorage.getItem(CLE) || confirm('Ta partie de l\'ancienne adresse (ceep3.github.io) est arrivée. Remplacer la partie déjà commencée ici ?')) {
      localStorage.setItem(CLE, o.partie);
      if (o.son === '0' || o.son === '1') localStorage.setItem(CLE_SON, o.son);
      setTimeout(() => alert('Ta partie a suivi le déménagement.'), 300);
    }
    localStorage.setItem(MARQUE, '1');
  } catch { /* colis abîmé : on garde ce qui est là */ }
}
await recevoirDemenagement();
lireSauvegarde();
try { Son.activer(localStorage.getItem(CLE_SON) === '1'); } catch { /* rien */ }

// --------------------------------------------------------------- Fiches d'histoire
const CLE_FICHES = 'atelier-des-epoques:fiches';
let fichesActives = true;
try { fichesActives = localStorage.getItem(CLE_FICHES) !== '0'; } catch { /* rien */ }
// Ce que la partie a déjà atteint : époques, inventions, bâtiments construits.
function fichesAtteintes() {
  const l = [];
  for (let i = 0; i <= e.epoque; i++) l.push('epoque:' + i);
  for (const id of Object.keys(e.inventions)) l.push('invention:' + id);
  for (const [id, n] of Object.entries(e.batiments)) if (n > 0) l.push('batiment:' + id);
  return l.filter((k) => FICHES[k]);
}
// Partie commencée avant les fiches : tout ce qui est déjà atteint va dans le carnet, sans rien afficher.
if (e.fiches === null) { e.fiches = {}; for (const k of fichesAtteintes()) e.fiches[k] = 1; }
const fileFiches = [];
let ficheMontree = null;
let minuteurFiche = null;
function decouvrir(cle) {
  if (!FICHES[cle] || e.fiches[cle]) return;
  e.fiches[cle] = 1;
  if (fichesActives) { fileFiches.push(cle); montrerFiche(); }
}
function verifierFiches() { for (const k of fichesAtteintes()) decouvrir(k); }
function montrerFiche() {
  if (ficheMontree || !fileFiches.length) return;
  ficheMontree = fileFiches.shift();
  const f = FICHES[ficheMontree];
  const reste = fileFiches.length;
  const zone = document.querySelector('#fiche');
  zone.innerHTML = `<div class="fiche-tete"><span>📖 Le saviez-vous ?</span><button data-fiche="fermer" aria-label="Fermer la fiche">✕</button></div>
    <h3>${esc(f.titre)}</h3><p>${esc(f.texte)}</p>
    <div class="fiche-pied"><span>${reste ? `${reste} autre${reste > 1 ? 's' : ''} à lire` : 'Rangée dans le carnet (onglet Jalons)'}</span><button data-fiche="${reste ? 'suivante' : 'fermer'}">${reste ? 'Suivante' : 'OK'}</button></div>`;
  zone.hidden = false;
  clearTimeout(minuteurFiche);
  minuteurFiche = setTimeout(fermerFiche, 30000);
}
function fermerFiche() {
  clearTimeout(minuteurFiche);
  ficheMontree = null;
  document.querySelector('#fiche').hidden = true;
  if (fileFiches.length) setTimeout(montrerFiche, 300);
}
document.querySelector('#fiche').addEventListener('click', (ev) => {
  if (ev.target.closest('[data-fiche]')) fermerFiche();
});

// --------------------------------------------------------------- Mise en forme
const nf1 = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });
function fmt(n) {
  const a = Math.abs(n);
  if (a >= 1e9) return nf1.format(n / 1e9) + ' G';
  if (a >= 1e6) return nf1.format(n / 1e6) + ' M';
  if (a >= 1e4) return nf1.format(n / 1e3) + ' k';
  return String(Math.floor(n));
}
const fmtTaux = (n) => (n > 0 ? '+' : n < 0 ? '−' : '') + nf1.format(Math.abs(n)) + '/s';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const duree = (s) => (s >= 3600 ? `${Math.floor(s / 3600)} h ${String(Math.floor(s % 3600 / 60)).padStart(2, '0')}` : s >= 60 ? `${Math.floor(s / 60)} min` : `${Math.ceil(s)} s`);

function coutHtml(cout, Mx) {
  const caps = M.capacites(e, Mx);
  return Object.entries(cout).map(([k, v]) => {
    const cls = caps[k] < v ? 'trop' : e.res[k] < v ? 'manque' : '';
    const titre = caps[k] < v ? ' title="Stock maximum trop petit : construisez de quoi stocker"' : '';
    return `<span class="${cls}"${titre}>${RESSOURCES[k].icone} ${fmt(v)}</span>`;
  }).join('');
}
const avertissementStock = (cout, Mx) => (M.stockSuffisant(e, cout, Mx) ? '' : '<span class="texte">⚠️ Stock maximum trop petit : construisez d\'abord de quoi stocker (remise, grenier, entrepôt…).</span>');

// --------------------------------------------------------------- Onglets
const ONGLETS = [
  { id: 'camp', nom: 'Camp', ic: '🔥' },
  { id: 'tribu', nom: 'Tribu', ic: '👥' },
  { id: 'batir', nom: 'Bâtir', ic: '🔨' },
  { id: 'inventer', nom: 'Inventer', ic: '💡' },
  { id: 'projets', nom: 'Projets', ic: '🏛️', visible: () => e.debloque.chantiers || e.debloque.caravanes },
  { id: 'jalons', nom: 'Jalons', ic: '🎯' },
];
let onglet = 'camp';

function pointsOnglets(Mx) {
  const p = {};
  p.batir = Object.keys(BATIMENTS).some((id) => M.estVisible(e, 'batiment', id) && M.peutPayer(e, M.coutBatiment(e, id)));
  p.inventer = Object.keys(INVENTIONS).some((id) => M.inventionVisible(e, id) && M.peutPayer(e, INVENTIONS[id].cout));
  p.tribu = M.libres(e) > 0;
  p.jalons = M.epoqueTerminee(e) && M.prochaineEpoque(e) && !M.prochaineEpoque(e).bientot;
  p.projets = (e.debloque.caravanes && e.caravanes.length < M.placesCaravanes(e) && M.peutPayer(e, M.coutCaravaneActuel(e)))
    || Object.keys(CHANTIERS).some((id) => M.estVisible(e, 'chantier', id) && e.chantiers[id] < TRANCHES && M.peutPayer(e, M.coutTranche(id)));
  return p;
}

let dernierOnglets = '';
function rendreOnglets(Mx) {
  const p = pointsOnglets(Mx);
  const html = '<div class="in">' + ONGLETS.filter((o) => !o.visible || o.visible()).map((o) =>
    `<button class="onglet" data-onglet="${o.id}" ${o.id === onglet ? 'aria-current="page"' : ''}><span class="ic">${o.ic}</span>${o.nom}${p[o.id] ? '<span class="point" aria-label="nouveauté"></span>' : ''}</button>`).join('') + '</div>';
  if (html !== dernierOnglets) { $('#onglets').innerHTML = html; dernierOnglets = html; }
}
$('#onglets').addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-onglet]');
  if (!b) return;
  onglet = b.dataset.onglet;
  Son.clic();
  rendreTout(true);
  $('#panneau').scrollIntoView({ block: 'nearest' });
});

// --------------------------------------------------------------- Barre des ressources et de la tribu
function rendreRessources(Mx) {
  const caps = M.capacites(e, Mx);
  const { net } = M.taux(e, Mx);
  const html = Object.entries(RESSOURCES).filter(([id]) => M.estVisible(e, 'res', id)).map(([id, r]) => {
    const t = net[id] || 0;
    const plein = e.res[id] >= caps[id] - 0.01;
    return `<div class="res${plein ? ' plein' : ''}" title="${r.nom}"><div class="haut-res"><span>${r.icone} ${fmt(e.res[id])}</span><span class="cap">/${fmt(caps[id])}</span></div>
      <div class="taux ${t > 0.001 ? 'pos' : t < -0.001 ? 'neg' : ''}">${plein ? 'plein' : fmtTaux(t)}</div><div class="jauge"><i style="width:${Math.min(100, e.res[id] / caps[id] * 100)}%"></i></div></div>`;
  }).join('');
  $('#ressources').innerHTML = html;

  const loge = M.logement(e, Mx);
  const famine = e.res.nourriture < 1 && (net.nourriture || 0) < 0;
  const parts = [
    `👥 <b>${e.habitants}</b>/${loge} habitants`,
    `<span>${M.libres(e) ? `<b>${M.libres(e)}</b> sans métier` : 'tous au travail'}</span>`,
  ];
  if (e.epoque < 1 || e.feu < FEU.max * 0.5) parts.push(`🔥 feu <span class="jauge-feu"><i style="width:${e.feu}%"></i></span>${e.feu <= 0 ? ' <span class="alerte">éteint !</span>' : ''}`);
  if (e.batiments.usine || e.batiments.parc) {
    const f = M.fumees(e, Mx);
    parts.push(f > 0 ? `<span class="alerte" title="Les fumées ralentissent les naissances ; les parcs les effacent.">🏭 fumées : naissances −${Math.round((1 - 1 / (1 + M.FUMEE_RALENTIT * f)) * 100)} %</span>` : '<span>🌳 air pur</span>');
  }
  if (e.batiments.usine && e.res.charbon <= 0) parts.push('<span class="alerte">Plus de charbon : usines arrêtées</span>');
  if (Mx.courantProd || Mx.courantConso) {
    const fc = M.facteurCourant(Mx);
    parts.push(fc < 1
      ? `<span class="alerte" title="Les centrales ne suffisent pas : bâtissez-en d'autres ou ajoutez des électriciens.">⚡ ${fmt(Mx.courantProd)}/${fmt(Mx.courantConso)} : coupures, production −${Math.round((1 - fc) * 100)} %</span>`
      : `<span title="Courant produit / consommé">⚡ ${fmt(Mx.courantProd)}/${fmt(Mx.courantConso)}</span>`);
  }
  if (famine) parts.push('<span class="alerte">Famine : plus de naissances</span>');
  else if (e.habitants >= loge) parts.push('<span>plus de place</span>');
  $('#tribu-resume').innerHTML = parts.join('');
}

// --------------------------------------------------------------- Événement
// Les effets sont écrits à partir des données : ce qui est affiché est toujours exact.
const effetHtml = (effet, pare) => M.decrireEffet(effet, pare)
  .map((x) => `<span class="${x.bon ? 'bonus' : 'malus'}">${esc(x.texte)}</span>`).join(' ');
let dernierEvenement = null;
function rendreEvenement() {
  const zone = $('#evenement');
  if (e.evenement === dernierEvenement) return;
  dernierEvenement = e.evenement;
  const ev = EVENEMENTS.find((x) => x.id === e.evenement);
  if (!ev) { zone.hidden = true; zone.innerHTML = ''; return; }
  Son.evenement();
  zone.hidden = false;
  const tete = `<h2>${ev.icone || '✨'} ${esc(ev.titre)}</h2><p>${esc(ev.texte)}</p>`;
  if (ev.choix) {
    zone.innerHTML = tete + `<div class="choix">${ev.choix.map((c, i) =>
      `<button class="action secondaire" data-choix="${i}"><span class="lib">${esc(c.texte)}</span><span class="effets-choix">${effetHtml(c.effet)}</span></button>`).join('')}</div>`;
  } else {
    const parade = ev.parade
      ? `<p class="parade">${e.evenementPare ? '🛡️ ' + esc(ev.parade.texte) : '💡 Parade : ' + esc(ev.parade.texte)}</p>` : '';
    zone.innerHTML = tete + `<p class="effets-subis">${effetHtml(ev.effet, e.evenementPare)}</p>${parade}
      <div class="choix"><button class="action" data-fermer="1">D'accord</button></div>`;
  }
}
$('#evenement').addEventListener('click', (ev) => {
  if (ev.target.closest('[data-fermer]')) {
    const id = e.evenement;
    M.fermerEvenement(e);
    decouvrir('evenement:' + id);
    rendreTout(true);
    return;
  }
  const b = ev.target.closest('[data-choix]');
  if (!b) return;
  const idEv = e.evenement;
  const res = M.choisirEvenement(e, +b.dataset.choix);
  setTimeout(() => decouvrir('evenement:' + idEv), 2600);
  Son.achat();
  $('#evenement').innerHTML = `<p>${esc(res || '')}</p>`;
  setTimeout(() => { dernierEvenement = undefined; rendreEvenement(); }, 2500);
  rendreTout(true);
});

// Effets en cours (bonus et malus temporaires), avec compte à rebours.
const ICONE_RES = Object.fromEntries(Object.entries(RESSOURCES).map(([k, v]) => [k, v.icone]));
function rendreEffets() {
  const zone = $('#effets');
  const actifs = e.bonusTemps.filter((b) => b.fin > e.temps);
  zone.hidden = !actifs.length;
  zone.innerHTML = actifs.map((b) => {
    const reste = Math.max(0, Math.ceil(b.fin - e.temps));
    const quoi = b.res === 'naissances' ? 'pas de naissance'
      : `${b.multi > 0 ? '+' : '−'}${Math.round(Math.abs(b.multi) * 100)} % ${b.res === 'tout' ? 'de tout' : ICONE_RES[b.res] || ''}`;
    const bon = b.res !== 'naissances' && b.multi > 0;
    return `<span class="effet ${bon ? 'bonus' : 'malus'}">${b.icone || '✨'} ${esc(b.nom || '')} : ${quoi}, encore ${Math.floor(reste / 60)}:${String(reste % 60).padStart(2, '0')}</span>`;
  }).join('');
}

// --------------------------------------------------------------- Panneaux
function conseil(Mx) {
  const loge = M.logement(e, Mx);
  const { net } = M.taux(e, Mx);
  if (e.cumul.bois < 5 && !e.inventions.outils) return 'Touchez « Ramasser du bois » pour commencer. Il faut aussi de la nourriture pour que la tribu grandisse.';
  if (e.res.nourriture < 1 && (net.nourriture || 0) < 0) return 'Vous manquez de nourriture : ajoutez des cueilleurs dans l\'onglet Tribu.';
  if (e.feu < 25 && !e.metiers.gardien) return 'Le feu faiblit ! Alimentez-le avec du bois, sinon plus aucune naissance.';
  if (!e.inventions.outils) return 'Avec 10 bois, inventez les Outils de pierre (onglet Inventer).';
  if (M.libres(e) > 0) return `${M.libres(e)} habitant${M.libres(e) > 1 ? 's' : ''} sans métier : donnez-leur un travail dans l'onglet Tribu.`;
  if (e.batiments.usine && e.res.charbon <= 0) return 'Les usines sont arrêtées faute de charbon : ajoutez des mineurs de charbon (onglet Tribu).';
  if (M.facteurCourant(Mx) < 1) return 'Le courant manque : les coupures ralentissent tout. Bâtissez des centrales (onglet Bâtir) ou ajoutez des électriciens.';
  if (M.fumees(e, Mx) >= 3) return 'Les fumées des usines ralentissent les naissances : bâtissez des parcs (onglet Bâtir).';
  if (e.habitants >= loge) return 'Plus de place pour de nouveaux habitants : construisez une hutte (onglet Bâtir).';
  if (M.epoqueTerminee(e) && M.prochaineEpoque(e) && !M.prochaineEpoque(e).bientot) return 'Tous les jalons sont atteints : le Grand Bond vous attend dans l\'onglet Jalons !';
  return null;
}

function panneauCamp(Mx) {
  const clic = (res) => CLIC[res] * Mx.clic;
  const boutons = [
    `<button class="gros" data-action="ramasser" data-res="nourriture"><span class="emoji">🫐</span><span class="lib">Cueillir</span><span class="sous">+${fmt(clic('nourriture'))} 🍖</span></button>`,
    `<button class="gros" data-action="ramasser" data-res="bois"><span class="emoji">🪵</span><span class="lib">Ramasser du bois</span><span class="sous">+${fmt(clic('bois'))} 🪵</span></button>`,
  ];
  if (e.debloque['clic:pierre']) boutons.push(`<button class="gros" data-action="ramasser" data-res="pierre"><span class="emoji">🪨</span><span class="lib">Tailler la pierre</span><span class="sous">+${fmt(clic('pierre'))} 🪨</span></button>`);
  boutons.push(`<button class="gros feu" data-action="feu" ${M.peutPayer(e, FEU.alimenterCout) && e.feu < FEU.max ? '' : 'disabled'}><span class="emoji">🔥</span><span class="lib">Alimenter le feu</span><span class="sous">−${FEU.alimenterCout.bois} 🪵 · feu ${Math.round(e.feu)} %</span></button>`);
  const c = conseil(Mx);
  return `${c ? `<div class="prochaine">💬 ${esc(c)}</div><div style="height:10px"></div>` : ''}<div class="gros-boutons">${boutons.join('')}</div>
    <h2>Journal</h2>${journalHtml(6)}`;
}

function journalHtml(n) {
  if (!e.journal.length) return '<p class="vide">Le feu crépite. Rien d\'autre ne s\'est encore passé.</p>';
  return `<ul class="journal">${e.journal.slice(0, n).map((j) => `<li class="j-${j.type}">${esc(j.texte)}</li>`).join('')}</ul>`;
}

function panneauTribu(Mx) {
  const lignes = Object.entries(METIERS).filter(([id]) => M.estVisible(e, 'metier', id)).map(([id, m]) => {
    const mult = 1 + (Mx.multiMetier[id] || 0);
    const prod = Object.entries(m.produit).map(([res, v]) => {
      const mr = res === 'feu' ? 1 : 1 + (Mx.multi[res] || 0) + Mx.multiTout;
      return `+${nf1.format(v * mult * mr)} ${res === 'feu' ? '🔥' : RESSOURCES[res].icone}`;
    }).join(' ');
    const conso = Object.entries(m.consomme || {}).map(([res, v]) => ` −${nf1.format(v)} ${RESSOURCES[res].icone}`).join('');
    const l = M.libres(e);
    const n = e.metiers[id];
    const bouton = (d, txt) => `<button data-action="assigner" data-id="${id}" data-n="${d}" ${(d < 0 ? n : l) ? '' : 'disabled'} aria-label="${d < 0 ? 'Retirer' : 'Ajouter'} ${Math.abs(d)} ${esc(m.nom)}">${txt}</button>`;
    return `<div class="metier"><div><b>${m.icone} ${m.nom}</b><div class="texte">${esc(m.texte)} ${prod}${conso} par seconde chacun.</div></div>
      <div class="compteur">${bouton(-10, '−10')}${bouton(-5, '−5')}${bouton(-1, '−1')}
      <button class="valeur" data-action="saisir" data-id="${id}" aria-label="${esc(m.nom)} : ${n}. Toucher pour taper un nombre">${n}</button>
      ${bouton(1, '+1')}${bouton(5, '+5')}${bouton(10, '+10')}
      <button class="max" data-action="assigner" data-id="${id}" data-n="${l}" ${l ? '' : 'disabled'} aria-label="Tous les habitants sans métier : ${esc(m.nom)}">Max</button></div></div>`;
  }).join('');
  const l = M.libres(e);
  return `<div class="tete-tribu"><h2>${l} habitant${l > 1 ? 's' : ''} sans métier</h2>
    <button class="action secondaire" data-action="repartir" ${l ? '' : 'disabled'}>Répartir les libres</button></div>${e.debloque.automate ? `<label class="interrupteur automate"><input type="checkbox" data-action="automate" ${e.automate ? 'checked' : ''}> 🤖 Automate : les nouveaux habitants reçoivent un métier tout seuls</label>` : ''}
    <div class="cartes">${lignes}</div>
    <p class="vide">Les nouveaux habitants arrivent tant qu'il y a de la place, de la nourriture et un feu allumé. Touche un nombre pour le taper directement.</p>`;
}

// Quantité à bâtir d'un coup (×1, ×5, ×10 ou Max), retenue sur l'appareil.
const CLE_LOT = 'atelier-des-epoques:lot';
let lot = 1;
try { const v = localStorage.getItem(CLE_LOT); if (['1', '5', '10', 'max'].includes(v)) lot = v === 'max' ? 'max' : +v; } catch { /* rien */ }

let ameliorerOuvert = true;
function panneauBatir(Mx) {
  const cartes = Object.entries(BATIMENTS).filter(([id]) => M.constructible(e, id)).map(([id, b]) => {
    const max = M.maxConstructible(e, id);
    const n = lot === 'max' ? Math.max(1, max) : lot;
    const cout = M.coutBatimentN(e, id, n);
    const ok = max >= n;
    return `<div class="carte${ok ? ' dispo' : ''}"><div class="nom">${b.icone} ${b.nom}<span class="nb">×${e.batiments[id]}</span></div>
      <button class="action" data-action="construire" data-id="${id}" data-n="${n}" ${ok ? '' : 'disabled'}>Bâtir${n > 1 ? ' ×' + n : ''}</button>
      <div class="texte">${esc(b.texte)}</div><div class="cout">${coutHtml(cout, Mx)}</div>${avertissementStock(M.coutBatiment(e, id), Mx)}</div>`;
  });
  // Bâtiments d'époques passées, remplacés par un équivalent plus moderne : on peut les améliorer.
  const anciens = Object.keys(BATIMENTS).filter((id) => M.ameliorable(e, id));
  const ameliorations = anciens.map((id) => {
    const b = BATIMENTS[id];
    const s = BATIMENTS[M.successeur(id)];
    const max = M.maxAmeliorable(e, id);
    const n = lot === 'max' ? Math.max(1, max) : Math.min(lot, e.batiments[id]);
    const ok = max >= n;
    return `<div class="carte${ok ? ' dispo' : ''}"><div class="nom">${b.icone} ${b.nom}<span class="nb">×${e.batiments[id]}</span> → ${s.icone} ${s.nom}</div>
      <button class="action" data-action="ameliorer" data-id="${id}" data-n="${n}" ${ok ? '' : 'disabled'}>Améliorer${n > 1 ? ' ×' + n : ''}</button>
      <div class="texte">Chaque ${b.nom.toLowerCase()} devient : ${s.nom.toLowerCase()} (${esc(s.texte.replace(/\.$/, ''))}). Les anciens continuent de servir en attendant.</div>
      <div class="cout">${coutHtml(M.coutAmelioration(id, n), Mx)}</div></div>`;
  });
  const total = anciens.reduce((a, id) => a + e.batiments[id], 0);
  const choix = [[1, '×1'], [5, '×5'], [10, '×10'], ['max', 'Max']].map(([v, t]) =>
    `<button data-action="lot" data-lot="${v}" aria-pressed="${lot === v}">${t}</button>`).join('');
  return `<div class="lot" role="group" aria-label="Quantité à bâtir ou améliorer d'un coup"><span>Bâtir par</span>${choix}</div>
    <div class="cartes">${cartes.join('')}</div>
    ${anciens.length ? `<details class="anciens" ${ameliorerOuvert ? 'open' : ''}><summary data-action="replier">À améliorer (${total} bâtiment${total > 1 ? 's' : ''} d'époques passées)</summary>
      <div class="cartes">${ameliorations.join('')}</div></details>` : ''}`;
}

function panneauInventer(Mx) {
  const dispo = Object.keys(INVENTIONS).filter((id) => M.inventionVisible(e, id));
  const cartes = dispo.map((id) => {
    const inv = INVENTIONS[id];
    const ok = M.peutPayer(e, inv.cout);
    return `<div class="carte${ok ? ' dispo' : ''}"><div class="nom">💡 ${inv.nom}</div>
      <button class="action" data-action="inventer" data-id="${id}" ${ok ? '' : 'disabled'}>Inventer</button>
      <div class="texte">${esc(inv.texte)}</div><div class="cout">${coutHtml(inv.cout, Mx)}</div>${avertissementStock(inv.cout, Mx)}</div>`;
  });
  const faites = Object.keys(e.inventions).map((id) => INVENTIONS[id]?.nom).filter(Boolean);
  const bloquees = Object.entries(INVENTIONS).filter(([id, inv]) => !e.inventions[id] && inv.epoque <= e.epoque && !dispo.includes(id)).length;
  return `${cartes.length ? `<div class="cartes">${cartes.join('')}</div>` : '<p class="vide">Aucune invention disponible pour l\'instant.</p>'}
    ${bloquees ? `<p class="vide">${bloquees} autre${bloquees > 1 ? 's' : ''} invention${bloquees > 1 ? 's' : ''} apparaîtr${bloquees > 1 ? 'ont' : 'a'} après celles-ci.</p>` : ''}
    ${faites.length ? `<h2>Déjà inventé (${faites.length})</h2><p class="texte" style="color:var(--doux);font-size:13px">${faites.map(esc).join(' · ')}</p>` : ''}`;
}

function panneauProjets(Mx) {
  let html = '';
  const chantiers = Object.entries(CHANTIERS).filter(([id]) => M.estVisible(e, 'chantier', id));
  if (chantiers.length) {
    html += '<h2>Grands chantiers</h2><div class="cartes">' + chantiers.map(([id, c]) => {
      const n = e.chantiers[id];
      const fini = n >= TRANCHES;
      const cout = M.coutTranche(id);
      const pret = M.chantierPret(e, id);
      const ok = !fini && pret && M.peutPayer(e, cout);
      return `<div class="carte${fini ? ' fini' : ok ? ' dispo' : ''}"><div class="nom">${c.nom.startsWith('🚀') ? '' : '🏛️ '}${c.nom}</div>
        ${fini ? '<span>✅ Achevé</span>' : `<button class="action" data-action="contribuer" data-id="${id}" ${ok ? '' : 'disabled'}>Financer</button>`}
        <div class="texte">${esc(c.texte)} ${fini ? '' : pret ? `Tranche ${n + 1} sur ${TRANCHES}.` : '<span class="malus">Il faut d\'abord finir les 4 étages.</span>'}</div>
        <div class="progression"><i style="width:${n / TRANCHES * 100}%"></i></div>
        ${fini ? '' : `<div class="cout">${coutHtml(cout, Mx)}</div>${avertissementStock(cout, Mx)}`}</div>`;
    }).join('') + '</div>';
  }
  if (e.debloque.mecenat) {
    const occupe = M.commandeEnCours(e);
    html += `<h2>Mécénat${occupe ? ` · œuvre en cours, encore ${duree(Math.max(0, e.commandeFin - e.temps))}` : ''}</h2><div class="cartes">` +
      Object.entries(MECENAT).map(([id, c]) => {
        const ok = !occupe && M.peutPayer(e, c.cout);
        return `<div class="carte${ok ? ' dispo' : ''}"><div class="nom">${c.icone} Commander ${c.nom.toLowerCase()}</div>
        <button class="action" data-action="oeuvre" data-id="${id}" ${ok ? '' : 'disabled'}>Commander</button>
        <div class="texte">${esc(c.texte)} <span class="bonus">${esc(M.decrireEffet({ bonusTemps: c.bonus }).map((x) => x.texte).join(', '))}</span>. Une œuvre à la fois.</div>
        <div class="cout">${coutHtml(c.cout, Mx)}</div></div>`;
      }).join('') + '</div>';
  }
  if (e.debloque.caravanes) {
    const places = M.placesCaravanes(e);
    const cout = M.coutCaravaneActuel(e);
    const libre = e.caravanes.length < places && M.peutPayer(e, cout);
    const enRoute = e.caravanes.map((c, i) => `<div class="carte"><div class="nom">${c.route ? '⛵ Navire' : '🐪 Caravane'} ${i + 1}${c.route ? ' · ' + esc(EXPEDITIONS.routes[c.route].nom.toLowerCase()) : ''}</div><span class="texte" data-retour="${i}"></span><div class="progression"><i data-caravane="${i}"></i></div></div>`).join('');
    if (e.debloque.expeditions) {
      html += `<h2>Expéditions (${e.caravanes.length}/${places} navires en mer)</h2><div class="cartes">` +
        Object.entries(EXPEDITIONS.routes).map(([id, r]) => {
          const gain = `${Math.round(r.orMin * (1 + Mx.caravaneGain))} à ${Math.round(r.orMax * (1 + Mx.caravaneGain))} or${r.savoir ? `, ${r.savoir} savoir, ${r.oeuvres} œuvres` : ''}`;
          return `<div class="carte${libre ? ' dispo' : ''}"><div class="nom">⛵ ${r.nom}</div>
          <button class="action" data-action="caravane" data-route="${id}" ${libre ? '' : 'disabled'}>Envoyer</button>
          <div class="texte">${esc(r.texte)} Retour en ${duree(r.duree * Mx.caravaneDuree)} avec <span class="bonus">${gain}</span>${r.risque ? ` <span class="malus">(${Math.round(r.risque * 100)} % de risque de naufrage)</span>` : ''}. Revenus : ${e.expeditionsRevenues || 0}.</div>
          <div class="cout">${coutHtml(cout, Mx)}</div></div>`;
        }).join('') + enRoute + '</div>';
    } else {
      html += `<h2>Caravanes (${e.caravanes.length}/${places} en route)</h2><div class="cartes">
      <div class="carte${libre ? ' dispo' : ''}"><div class="nom">🐪 Envoyer une caravane</div>
      <button class="action" data-action="caravane" ${libre ? '' : 'disabled'}>Envoyer</button>
      <div class="texte">Elle revient en ${duree(CARAVANE.duree * Mx.caravaneDuree)} avec ${Math.round(CARAVANE.orMin * (1 + Mx.caravaneGain))} à ${Math.round(CARAVANE.orMax * (1 + Mx.caravaneGain))} or, parfois avec des récits lointains (+${CARAVANE.epicesSavoir} savoir). Revenues : ${e.caravanesRevenues}.</div>
      <div class="cout">${coutHtml(CARAVANE.cout, Mx)}</div></div>${enRoute}</div>`;
    }
  }
  return html || '<p class="vide">Aucun projet pour l\'instant.</p>';
}

function panneauJalons() {
  const ep = EPOQUES[e.epoque];
  const jalons = M.jalonsEpoque(e.epoque);
  const faits = jalons.filter((j) => e.jalons[j.index]).length;
  const lignes = jalons.map((j) => {
    const fait = !!e.jalons[j.index];
    const p = M.progressionJalon(e, j);
    return `<div class="jalon${fait ? ' fait' : ''}"><span class="coche">${fait ? '✅' : '⬜'}</span><span class="nom">${esc(j.nom)}</span>
      <span class="prog">${fait ? '' : p ? `${fmt(Math.min(p.actuel, p.cible))} / ${fmt(p.cible)}` : ''}</span></div>`;
  }).join('');
  const suivante = M.prochaineEpoque(e);
  let bas = '';
  if (M.epoqueTerminee(e) && suivante && !suivante.bientot) {
    bas = `<div class="bond"><button class="action" data-action="bond">🚀 Grand Bond vers : ${suivante.nom}</button></div>`;
  } else if (M.epoqueTerminee(e) && suivante?.bientot) {
    bas = `<div class="prochaine">🎉 Bravo, vous avez bouclé l'époque « ${esc(ep.nom)} » ! La <b>${esc(suivante.nom)}</b> arrive dans une prochaine mise à jour du jeu. Votre partie est sauvegardée : vous la reprendrez là où vous en êtes.</div>`;
  } else if (!suivante && M.fuseeLancee(e)) {
    const g = M.reliquesGagnees(e);
    bas = `<div class="bond"><p>🎉 La fusée a décollé ! Vous pouvez commencer une <b>nouvelle ère</b> : retour au feu de camp, avec <b>${g} Relique${g > 1 ? 's' : ''}</b> de plus (+${Math.round(RELIQUES.bonus * 100)} % de toute la production chacune, pour toujours). Le carnet d'histoire est gardé.</p>
      <p>Choisissez la <b>variante</b> de la nouvelle partie :</p><div class="variantes">${Object.entries(VARIANTES).map(([id, v]) => `<button class="variante" data-action="nouvelleEre" data-id="${id}"><b>${v.icone} ${esc(v.nom)}</b><span>${esc(v.texte)}</span></button>`).join('')}</div></div>`;
  } else if (suivante) {
    bas = `<div class="prochaine">Prochaine époque : <b>${suivante.nom}</b>. ${esc(suivante.resume)}</div>`;
  }
  const v = VARIANTES[e.variante] && e.variante !== 'classique' ? ` · ${VARIANTES[e.variante].icone} ${esc(VARIANTES[e.variante].nom)}` : '';
  const reliques = e.reliques ? `<p class="reliques">🏺 Ère n°${e.ere} · ${e.reliques} Relique${e.reliques > 1 ? 's' : ''} : toute la production +${Math.round(e.reliques * RELIQUES.bonus * 100)} %${v}</p>` : '';
  return `${reliques}<h2>${ep.nom} · ${faits}/${jalons.length} jalons</h2><p style="margin:0 2px 8px;color:var(--doux)">${esc(ep.resume)}</p>
    <div>${lignes}</div>${bas}${carnetHtml()}<h2>Journal</h2>${journalHtml(15)}`;
}

// Carnet d'histoire : toutes les fiches, découvertes ou non.
let carnetOuvert = false;
let ficheLue = null;
function carnetHtml() {
  const cles = Object.keys(FICHES);
  const vues = cles.filter((k) => e.fiches[k]).length;
  const groupes = [['epoque', 'Époques'], ['batiment', 'Bâtiments'], ['invention', 'Inventions'], ['evenement', 'Événements']];
  const contenu = groupes.map(([g, nom]) => {
    const liste = cles.filter((k) => k.startsWith(g + ':'));
    const n = liste.filter((k) => e.fiches[k]).length;
    return `<h3>${nom} · ${n}/${liste.length}</h3><div class="carnet-liste">${liste.map((k) => {
      if (!e.fiches[k]) return '<span class="fiche-verrou">🔒 À découvrir</span>';
      const ouverte = ficheLue === k;
      return `<button class="fiche-titre" data-action="lire" data-id="${k}" aria-expanded="${ouverte}">${esc(FICHES[k].titre)}</button>${ouverte ? `<p class="fiche-texte">${esc(FICHES[k].texte)}</p>` : ''}`;
    }).join('')}</div>`;
  }).join('');
  return `<details class="carnet" ${carnetOuvert ? 'open' : ''}><summary data-action="carnet">📖 Carnet d'histoire · ${vues}/${cles.length} fiches</summary>${contenu}</details>`;
}

const PANNEAUX = { camp: panneauCamp, tribu: panneauTribu, batir: panneauBatir, inventer: panneauInventer, projets: panneauProjets, jalons: panneauJalons };
let dernierPanneau = '';
function rendrePanneau(Mx, force) {
  if (!PANNEAUX[onglet] || (onglet === 'projets' && !ONGLETS[4].visible())) onglet = 'camp';
  const html = PANNEAUX[onglet](Mx);
  if (force || html !== dernierPanneau) {
    // Ne pas remplacer le panneau pendant un appui en cours : le clic serait perdu.
    if (!force && appuiEnCours) return;
    // Ni pendant une saisie au clavier : le champ disparaîtrait.
    if (!force && document.activeElement && document.activeElement.matches('#panneau input')) return;
    $('#panneau').innerHTML = html;
    dernierPanneau = html;
  }
  // Barres des caravanes, mises à jour en continu
  e.caravanes.forEach((c, i) => {
    const p = Math.min(1, (e.temps - c.depart) / (c.fin - c.depart));
    const barre = document.querySelector(`[data-caravane="${i}"]`);
    if (barre) barre.style.width = (p * 100) + '%';
    const t = document.querySelector(`[data-retour="${i}"]`);
    if (t) t.textContent = `retour dans ${duree(Math.max(0, c.fin - e.temps))}`;
  });
}

let appuiEnCours = false;
$('#panneau').addEventListener('pointerdown', () => { appuiEnCours = true; });
window.addEventListener('pointerup', () => { setTimeout(() => { appuiEnCours = false; }, 0); });
window.addEventListener('pointercancel', () => { appuiEnCours = false; });

function flottant(bouton, texte) {
  // Placé sur la page (et non dans le bouton) pour survivre au rafraîchissement du panneau.
  const b = bouton.getBoundingClientRect();
  const s = document.createElement('span');
  s.className = 'flottant';
  s.textContent = texte;
  s.style.position = 'fixed';
  s.style.left = (b.left + b.width * (0.3 + Math.random() * 0.4)) + 'px';
  s.style.top = (b.top + b.height * 0.2) + 'px';
  s.style.zIndex = 20;
  document.body.append(s);
  setTimeout(() => s.remove(), 900);
}

$('#panneau').addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-action]');
  if (!b || b.disabled) return;
  const { action, id, res } = b.dataset;
  let ok = false;
  switch (action) {
    case 'ramasser': {
      const avant = e.res[res];
      ok = M.ramasser(e, res);
      if (ok) { Son.clic(); flottant(b, `+${fmt(e.res[res] - avant) || 0}`); }
      break;
    }
    case 'feu': ok = M.alimenterFeu(e); if (ok) Son.feu(); break;
    case 'assigner': ok = M.assigner(e, id, +b.dataset.n); if (ok) Son.clic(); break;
    case 'repartir': ok = M.repartirLibres(e); if (ok) Son.clic(); break;
    case 'automate': e.automate = !e.automate; ok = true; break;
    case 'nouvelleEre': ok = commencerNouvelleEre(id); break;
    case 'saisir': ouvrirSaisie(b, id); break;
    case 'lot': {
      lot = b.dataset.lot === 'max' ? 'max' : +b.dataset.lot;
      try { localStorage.setItem(CLE_LOT, String(lot)); } catch { /* rien */ }
      ok = true;
      break;
    }
    case 'replier': ev.preventDefault(); ameliorerOuvert = !ameliorerOuvert; ok = true; break;
    case 'carnet': ev.preventDefault(); carnetOuvert = !carnetOuvert; ok = true; break;
    case 'lire': ficheLue = ficheLue === id ? null : id; ok = true; break;
    case 'ameliorer': {
      const n = +b.dataset.n || 1;
      ok = M.ameliorer(e, id, n) > 0;
      if (ok) { Son.achat(); flottant(b, n > 1 ? `↑${n}` : '↑'); }
      break;
    }
    case 'construire': {
      const n = +b.dataset.n || 1;
      ok = n > 1 ? M.construireN(e, id, n) > 0 : M.construire(e, id);
      if (ok) { Son.achat(); if (n > 1) flottant(b, `+${n}`); }
      break;
    }
    case 'inventer': ok = M.inventer(e, id); if (ok) Son.invention(); break;
    case 'contribuer': ok = M.contribuer(e, id); if (ok) Son.achat(); break;
    case 'caravane': ok = M.envoyerCaravane(e, b.dataset.route); if (ok) Son.achat(); break;
    case 'oeuvre': ok = M.commanderOeuvre(e, id); if (ok) Son.invention(); break;
    case 'bond': ok = M.grandBond(e); if (ok) { Son.bond(); montrerBond(); } break;
  }
  if (ok) rendreTout(true);
});

// Saisie directe du nombre d'habitants d'un métier : le chiffre devient un champ.
function ouvrirSaisie(bouton, id) {
  const champ = document.createElement('input');
  champ.type = 'number';
  champ.inputMode = 'numeric';
  champ.min = '0';
  champ.max = String(e.metiers[id] + M.libres(e));
  champ.value = String(e.metiers[id]);
  champ.className = 'valeur';
  champ.setAttribute('aria-label', `Nombre de ${METIERS[id].nom}`);
  let fini = false;
  const valider = (garder) => {
    if (fini) return;
    fini = true;
    if (garder && M.assignerVers(e, id, champ.value)) Son.clic();
    rendreTout(true);
  };
  champ.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') { ev.preventDefault(); valider(true); }
    if (ev.key === 'Escape') valider(false);
  });
  champ.addEventListener('blur', () => valider(true));
  bouton.replaceWith(champ);
  champ.focus();
  champ.select();
}

function commencerNouvelleEre(variante) {
  if (!confirm(`Recommencer au feu de camp avec vos Reliques, en variante « ${VARIANTES[variante].nom} » ? Votre ville actuelle sera remplacée.`)) return false;
  const n = M.nouvelleEre(e, variante);
  if (!n) return false;
  e = n;
  sauvegarder();
  onglet = 'camp';
  $('#bond-contenu').innerHTML = `<div class="grand">🌅</div><h2>Une nouvelle ère</h2><p>Un nouveau peuple allume son premier feu. Les Reliques des anciens lui donnent <b>+${Math.round(e.reliques * RELIQUES.bonus * 100)} %</b> de toute la production.</p><p>${VARIANTES[variante].icone} Variante : <b>${esc(VARIANTES[variante].nom)}</b>. ${esc(VARIANTES[variante].texte)}</p>`;
  $('#bond').showModal();
  rendreTout(true);
  return false;
}

function montrerBond() {
  const ep = EPOQUES[e.epoque];
  $('#bond-contenu').innerHTML = `<div class="grand">🚀</div><h2>${ep.nom}</h2><p>${esc(ep.resume)}</p>
    <p class="petit" style="color:var(--doux)">De nouvelles inventions vous attendent dans l'onglet Inventer.</p>`;
  $('#bond').showModal();
  onglet = 'inventer';
}

// --------------------------------------------------------------- Rendu global
function rendreTout(force = false) {
  const Mx = M.effets(e);
  $('#nom-epoque').textContent = EPOQUES[e.epoque].nom;
  rendreRessources(Mx);
  verifierFiches();
  rendreEffets();
  rendreEvenement();
  rendreOnglets(Mx);
  rendrePanneau(Mx, force);
}

// Sons des nouveautés du journal
let dernierJournal = e.journal[0];
function sonsJournal() {
  if (e.journal[0] === dernierJournal) return;
  const nouveaux = [];
  for (const j of e.journal) { if (j === dernierJournal) break; nouveaux.push(j); }
  dernierJournal = e.journal[0];
  if (nouveaux.some((j) => j.type === 'jalon' || j.type === 'chantier')) Son.jalon();
}

// --------------------------------------------------------------- Boucles
let precedent = performance.now();
setInterval(() => {
  const maintenant = performance.now();
  let dt = (maintenant - precedent) / 1000;
  precedent = maintenant;
  if (dt > 10) { M.rattraper(e, dt); dt = 0; }
  if (dt > 0) M.tick(e, dt);
  sonsJournal();
}, 200);
setInterval(() => rendreTout(false), 300);
setInterval(() => Son.ambiance(e.feu), 700);
setInterval(sauvegarder, 10000);
document.addEventListener('visibilitychange', () => { if (document.hidden) sauvegarder(); else precedent = performance.now() - 0; });
window.addEventListener('pagehide', sauvegarder);

Panorama.initialiser($('#panorama'));
const animer = !matchMedia('(prefers-reduced-motion: reduce)').matches;
function image(t) { Panorama.dessiner(e, t); if (animer) requestAnimationFrame(image); }
requestAnimationFrame(image);
if (!animer) setInterval(() => Panorama.dessiner(e, performance.now()), 1000);

// --------------------------------------------------------------- Options
const options = $('#options');
$('#ouvrir-options').addEventListener('click', () => {
  $('#opt-son').checked = Son.estActif();
  $('#opt-fiches').checked = fichesActives;
  $('#code-export').value = M.exporter(e);
  $('#code-import').value = '';
  options.showModal();
});
$('#opt-fiches').addEventListener('change', (ev) => {
  fichesActives = ev.target.checked;
  try { localStorage.setItem(CLE_FICHES, fichesActives ? '1' : '0'); } catch { /* rien */ }
  if (!fichesActives) { fileFiches.length = 0; fermerFiche(); }
});
$('#opt-son').addEventListener('change', (ev) => {
  Son.activer(ev.target.checked);
  try { localStorage.setItem(CLE_SON, ev.target.checked ? '1' : '0'); } catch { /* rien */ }
  Son.achat();
});
$('#copier-code').addEventListener('click', async () => {
  const t = $('#code-export');
  t.select();
  try { await navigator.clipboard.writeText(t.value); $('#copier-code').textContent = 'Copié !'; } catch { document.execCommand?.('copy'); }
  setTimeout(() => { $('#copier-code').textContent = 'Copier le code'; }, 1500);
});
$('#importer-code').addEventListener('click', () => {
  try {
    const nouvel = M.importer($('#code-import').value);
    if (!confirm('Remplacer la partie actuelle par celle de ce code ?')) return;
    e = nouvel;
    sauvegarder();
    options.close();
    rendreTout(true);
  } catch {
    alert('Ce code de sauvegarde est illisible. Vérifiez qu\'il a été copié en entier.');
  }
});
$('#recommencer').addEventListener('click', () => {
  if (!confirm('Effacer définitivement la partie et recommencer au feu de camp ?')) return;
  e = M.etatInitial();
  sauvegarder();
  options.close();
  onglet = 'camp';
  rendreTout(true);
});

// --------------------------------------------------------------- Retour après une absence
if (rattrapage) {
  const g = Object.entries(rattrapage.gains).filter(([, v]) => v > 0)
    .map(([k, v]) => `<li>${RESSOURCES[k].icone} +${fmt(v)} ${RESSOURCES[k].nom.toLowerCase()}</li>`).join('');
  $('#retour-contenu').innerHTML = `<p>Votre peuple a continué sans vous pendant ${duree(rattrapage.secondes)}${rattrapage.secondes >= M.horsLigneMax(e) ? ' (le maximum)' : ''}.</p>
    ${g ? `<ul>${g}</ul>` : '<p>Pas grand-chose n\'a changé.</p>'}${rattrapage.habitants > 0 ? `<p>👥 +${rattrapage.habitants} habitants</p>` : ''}`;
  $('#retour').showModal();
}

rendreTout(true);

// Appli installable et hors ligne
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
