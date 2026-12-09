// Moteur de L'Atelier des époques : règles du jeu, sans affichage.
// Utilisé par le navigateur (ui.js) et par l'outil de simulation (outils/simulation.mjs).

import {
  EPOQUES, RESSOURCES, POPULATION, FEU, CLIC, METIERS, BATIMENTS, INVENTIONS, CHANTIERS, TRANCHES,
  CARAVANE, EXPEDITIONS, MECENAT, RELIQUES, VARIANTES, JALONS, EVENEMENTS, EVENEMENT_INTERVALLE,
} from './donnees.js';

export const VERSION = 1;
export const HORS_LIGNE_MAX = 8 * 3600;

export function etatInitial() {
  const zero = (obj) => Object.fromEntries(Object.keys(obj).map((k) => [k, 0]));
  return {
    version: VERSION,
    epoque: 0,
    temps: 0,
    res: { ...zero(RESSOURCES), nourriture: 8 },
    cumul: zero(RESSOURCES),
    cumulEpoque: zero(RESSOURCES),
    habitants: 1,
    naissance: 0,
    metiers: zero(METIERS),
    batiments: zero(BATIMENTS),
    inventions: {},
    debloque: {},
    feu: FEU.depart,
    chantiers: zero(CHANTIERS),
    caravanes: [],
    caravanesRevenues: 0,
    jalons: {},
    bonusTemps: [],
    evenement: null,
    evenementsVus: [],
    evenementPare: false,
    fiches: {},
    commandeFin: 0,
    automate: false,
    reliques: 0,
    ere: 1,
    variante: 'classique',
    pauseNaissances: 0,
    prochainEvenement: 150,
    journal: [],
    graine: 12345,
    sauvegardeLe: Date.now(),
  };
}

// --------------------------------------------------------------- Hasard reproductible
function hasard(e) {
  e.graine = (e.graine * 1103515245 + 12345) % 2147483648;
  return e.graine / 2147483648;
}

function noter(e, texte, type = 'info') {
  e.journal.unshift({ t: e.temps, texte, type });
  if (e.journal.length > 40) e.journal.length = 40;
}

// --------------------------------------------------------------- Ce qui est visible
export function estVisible(e, categorie, id) {
  const table = { res: RESSOURCES, metier: METIERS, batiment: BATIMENTS, chantier: CHANTIERS }[categorie];
  const item = table[id];
  if (!item) return false;
  if (categorie === 'chantier') {
    if (!e.debloque.chantiers) return false;
    if (item.epoque > e.epoque) return false;
    return !item.cache || !!e.debloque['chantier:' + id];
  }
  if (!item.cache) return true;
  return !!e.debloque[categorie === 'res' ? 'res:' + id : id];
}

// --------------------------------------------------------------- Évolution des bâtiments
// Le bâtiment qui remplace « id » (celui dont « depuis » le cite), ou null.
export function successeur(id) {
  return Object.keys(BATIMENTS).find((k) => BATIMENTS[k].depuis && BATIMENTS[k].depuis[id]) || null;
}
// Un bâtiment se construit s'il est débloqué et que son remplaçant ne l'est pas encore.
export function constructible(e, id) {
  if (!estVisible(e, 'batiment', id)) return false;
  const s = successeur(id);
  return !(s && estVisible(e, 'batiment', s));
}
// Un bâtiment déjà construit peut-il être amélioré ?
export function ameliorable(e, id) {
  const s = successeur(id);
  return !!(s && e.batiments[id] > 0 && estVisible(e, 'batiment', s));
}
export function coutAmelioration(id, n = 1) {
  const s = successeur(id);
  if (!s) return {};
  return Object.fromEntries(Object.entries(BATIMENTS[s].depuis[id]).map(([k, v]) => [k, v * n]));
}
// Combien d'exemplaires les stocks actuels permettent d'améliorer d'un coup.
export function maxAmeliorable(e, id) {
  if (!ameliorable(e, id)) return 0;
  const un = coutAmelioration(id);
  let n = e.batiments[id];
  for (const [k, v] of Object.entries(un)) if (v > 0) n = Math.min(n, Math.floor(e.res[k] / v));
  return Math.max(0, n);
}
// Améliore n exemplaires d'un coup, seulement si tout est payable. Renvoie le nombre amélioré.
export function ameliorer(e, id, n = 1) {
  if (n < 1 || maxAmeliorable(e, id) < n) return 0;
  const s = successeur(id);
  payer(e, coutAmelioration(id, n));
  e.batiments[id] -= n;
  e.batiments[s] += n;
  return n;
}

export function inventionVisible(e, id) {
  const inv = INVENTIONS[id];
  if (e.inventions[id]) return false;
  if (inv.epoque > e.epoque) return false;
  return (inv.requis || []).every((r) => e.inventions[r]);
}

// --------------------------------------------------------------- Effets cumulés
export function effets(e) {
  const M = {
    multi: {}, multiMetier: {}, multiBatiment: {}, clic: 1, feu: 1, logementHutte: 0, cap: {}, conso: 1,
    caravaneDuree: 1, caravaneGain: 0, multiTout: 0, fumees: 0, caravanes: 0,
    courantProd: 0, courantConso: 0, horsLigne: 8,
  };
  const appliquer = (eff, fois = 1) => {
    if (!eff) return;
    for (const [k, v] of Object.entries(eff.multi || {})) M.multi[k] = (M.multi[k] || 0) + v * fois;
    for (const [k, v] of Object.entries(eff.multiMetier || {})) M.multiMetier[k] = (M.multiMetier[k] || 0) + v * fois;
    for (const [k, v] of Object.entries(eff.multiBatiment || {})) M.multiBatiment[k] = (M.multiBatiment[k] || 0) + v * fois;
    for (const [k, v] of Object.entries(eff.cap || {})) M.cap[k] = (M.cap[k] || 0) + v * fois;
    if (eff.clic) M.clic *= eff.clic;
    if (eff.feu) M.feu *= eff.feu;
    if (eff.logementHutte) M.logementHutte += eff.logementHutte;
    if (eff.conso) M.conso *= eff.conso;
    if (eff.caravaneDuree) M.caravaneDuree *= eff.caravaneDuree;
    if (eff.caravaneGain) M.caravaneGain += eff.caravaneGain;
    if (eff.multiTout) M.multiTout += eff.multiTout * fois;
    if (eff.fumees) M.fumees += eff.fumees * fois;
    if (eff.caravanes) M.caravanes += eff.caravanes * fois;
    if (eff.courant > 0) M.courantProd += eff.courant * fois;
    if (eff.courant < 0) M.courantConso -= eff.courant * fois;
    if (eff.horsLigne) M.horsLigne = Math.max(M.horsLigne, eff.horsLigne);
  };
  for (const id of Object.keys(e.inventions)) appliquer(INVENTIONS[id]?.effet);
  for (const [id, n] of Object.entries(e.chantiers)) if (n >= TRANCHES) appliquer(CHANTIERS[id].effet);
  for (const [id, n] of Object.entries(e.batiments)) {
    if (!n) continue;
    const b = BATIMENTS[id];
    // Sans combustible, une usine ou une centrale ne produit rien (ni courant, ni fumée).
    if (Object.keys(b.effet.consomme || {}).some((c) => e.res[c] <= 0)) continue;
    appliquer(b.effet, n);
  }
  for (const [id, n] of Object.entries(e.metiers)) if (n && METIERS[id]?.courant) M.courantProd += METIERS[id].courant * n;
  M.multiTout += RELIQUES.bonus * (e.reliques || 0);
  if (e.variante && VARIANTES[e.variante]) appliquer(VARIANTES[e.variante].effet);
  return M;
}

export function capacites(e, M = effets(e)) {
  const caps = {};
  for (const [id, r] of Object.entries(RESSOURCES)) caps[id] = r.cap + (M.cap[id] || 0);
  return caps;
}

export function logement(e, M = effets(e)) {
  let n = POPULATION.logementDepart + e.batiments.hutte * M.logementHutte;
  for (const [id, b] of Object.entries(BATIMENTS)) if (b.effet.logement) n += e.batiments[id] * b.effet.logement;
  return n;
}

export const occupes = (e) => Object.values(e.metiers).reduce((a, b) => a + b, 0);
export const libres = (e) => Math.max(0, e.habitants - occupes(e));

function bonusTemporaire(e, res) {
  let b = 0;
  for (const x of e.bonusTemps) if (x.res === res || x.res === 'tout') b += x.multi;
  return b;
}

// Taux par seconde : production brute, consommation, et net, pour chaque ressource (et le feu).
export function taux(e, M = effets(e)) {
  const prod = {}, conso = {};
  const ajouter = (t, k, v) => { t[k] = (t[k] || 0) + v; };
  const fc = facteurCourant(M);
  const multiRes = (res) => Math.max(0, 1 + (M.multi[res] || 0) + (res === 'feu' ? 0 : M.multiTout) + bonusTemporaire(e, res)) * (res === 'feu' ? 1 : fc);
  for (const [id, m] of Object.entries(METIERS)) {
    const n = e.metiers[id];
    if (!n) continue;
    if (m.besoinFeu && e.feu <= 0) continue;
    const manque = Object.keys(m.consomme || {}).some((c) => e.res[c] <= 0);
    if (manque) continue;
    for (const [res, v] of Object.entries(m.produit)) ajouter(prod, res, v * n * (1 + (M.multiMetier[id] || 0)) * multiRes(res));
    for (const [res, v] of Object.entries(m.consomme || {})) ajouter(conso, res, v * n);
  }
  for (const [id, b] of Object.entries(BATIMENTS)) {
    const n = e.batiments[id];
    if (!n || !b.effet.produit) continue;
    // Une usine (ou une ferme mécanisée) s'arrête si son combustible manque.
    if (Object.keys(b.effet.consomme || {}).some((c) => e.res[c] <= 0)) continue;
    for (const [res, v] of Object.entries(b.effet.consomme || {})) ajouter(conso, res, v * n);
    for (const [res, v] of Object.entries(b.effet.produit)) ajouter(prod, res, v * n * (1 + (M.multiBatiment[id] || 0)) * multiRes(res));
  }
  ajouter(conso, 'nourriture', e.habitants * POPULATION.consommation * M.conso);
  ajouter(conso, 'feu', FEU.decroissance * M.feu);
  const net = {};
  for (const k of new Set([...Object.keys(prod), ...Object.keys(conso)])) net[k] = (prod[k] || 0) - (conso[k] || 0);
  return { prod, conso, net };
}

// --------------------------------------------------------------- Coûts
export function coutBatiment(e, id) {
  const b = BATIMENTS[id];
  const f = Math.pow(b.facteur, e.batiments[id]);
  return Object.fromEntries(Object.entries(b.cout).map(([k, v]) => [k, Math.ceil(v * f)]));
}
export function coutTranche(id) {
  return Object.fromEntries(Object.entries(CHANTIERS[id].cout).map(([k, v]) => [k, Math.ceil(v / TRANCHES)]));
}
export function coutCaravane() { return CARAVANE.cout; }

export const peutPayer = (e, cout) => Object.entries(cout).every(([k, v]) => e.res[k] >= v);
function payer(e, cout) { for (const [k, v] of Object.entries(cout)) e.res[k] -= v; }
// Un coût est-il atteignable avec les stocks maximum actuels ?
export const stockSuffisant = (e, cout, M = effets(e)) => {
  const caps = capacites(e, M);
  return Object.entries(cout).every(([k, v]) => caps[k] >= v);
};

function cumuler(e, res, n) {
  e.cumul[res] = (e.cumul[res] || 0) + n;
  e.cumulEpoque[res] = (e.cumulEpoque[res] || 0) + n;
}

function gagner(e, res, n, caps) {
  if (n > 0) cumuler(e, res, n);
  e.res[res] = Math.min(caps[res], Math.max(0, e.res[res] + n));
}

// --------------------------------------------------------------- Actions du joueur
export function ramasser(e, res) {
  if (!(res in CLIC)) return false;
  if (res === 'pierre' && !e.debloque['clic:pierre']) return false;
  const M = effets(e);
  gagner(e, res, CLIC[res] * M.clic * Math.max(0, 1 + bonusTemporaire(e, res)), capacites(e, M));
  return true;
}

export function alimenterFeu(e) {
  if (!peutPayer(e, FEU.alimenterCout) || e.feu >= FEU.max) return false;
  payer(e, FEU.alimenterCout);
  e.feu = Math.min(FEU.max, e.feu + FEU.alimenterGain);
  return true;
}

export function assigner(e, id, delta) {
  if (!estVisible(e, 'metier', id)) return false;
  if (delta > 0 && libres(e) < delta) delta = libres(e);
  if (delta < 0 && e.metiers[id] < -delta) delta = -e.metiers[id];
  if (!delta) return false;
  e.metiers[id] += delta;
  return true;
}

// Donne exactement « valeur » habitants à un métier (dans la limite du possible).
export function assignerVers(e, id, valeur) {
  const v = Math.max(0, Math.floor(Number(valeur) || 0));
  return assigner(e, id, v - e.metiers[id]);
}

// Répartit les habitants sans métier entre les métiers visibles, chacun son tour. Si la nourriture baisse,
// les métiers qui en produisent passent en premier.
export function repartirLibres(e) {
  const ids = Object.keys(METIERS).filter((id) => estVisible(e, 'metier', id));
  if (!ids.length || !libres(e)) return false;
  if ((taux(e).net.nourriture || 0) < 0) {
    ids.sort((a, b) => (METIERS[b].produit.nourriture || 0) - (METIERS[a].produit.nourriture || 0));
  }
  let i = 0;
  while (libres(e) > 0) { e.metiers[ids[i % ids.length]] += 1; i++; }
  return true;
}

// Coût total de n exemplaires d'un bâtiment, à partir du nombre déjà construit.
export function coutBatimentN(e, id, n) {
  const b = BATIMENTS[id];
  const total = {};
  for (let i = 0; i < n; i++) {
    const f = Math.pow(b.facteur, e.batiments[id] + i);
    for (const [k, v] of Object.entries(b.cout)) total[k] = (total[k] || 0) + Math.ceil(v * f);
  }
  return total;
}

// Nombre d'exemplaires que les stocks actuels permettent de bâtir d'un coup.
export function maxConstructible(e, id, limite = 500) {
  if (!constructible(e, id)) return 0;
  const b = BATIMENTS[id];
  const reste = { ...e.res };
  let n = 0;
  while (n < limite) {
    const f = Math.pow(b.facteur, e.batiments[id] + n);
    const cout = Object.entries(b.cout).map(([k, v]) => [k, Math.ceil(v * f)]);
    if (!cout.every(([k, v]) => reste[k] >= v)) break;
    for (const [k, v] of cout) reste[k] -= v;
    n++;
  }
  return n;
}

// Bâtit n exemplaires d'un coup, seulement si tout est payable. Renvoie le nombre bâti.
export function construireN(e, id, n) {
  if (n < 1 || maxConstructible(e, id, n) < n) return 0;
  for (let i = 0; i < n; i++) construire(e, id);
  return n;
}

export function construire(e, id) {
  if (!constructible(e, id)) return false;
  const cout = coutBatiment(e, id);
  if (!peutPayer(e, cout)) return false;
  payer(e, cout);
  e.batiments[id] += 1;
  return true;
}

export function inventer(e, id) {
  const inv = INVENTIONS[id];
  if (!inv || !inventionVisible(e, id) || !peutPayer(e, inv.cout)) return false;
  payer(e, inv.cout);
  e.inventions[id] = true;
  for (const d of inv.effet.debloque || []) e.debloque[d] = true;
  noter(e, `Invention : ${inv.nom}`, 'invention');
  return true;
}

// Un chantier qui en demande d'autres (le lancement de la fusée) attend qu'ils soient finis.
export const chantierPret = (e, id) => (CHANTIERS[id].requis || []).every((r) => e.chantiers[r] >= TRANCHES);

export function contribuer(e, id) {
  if (!estVisible(e, 'chantier', id) || e.chantiers[id] >= TRANCHES) return false;
  if (!chantierPret(e, id)) return false;
  const cout = coutTranche(id);
  if (!peutPayer(e, cout)) return false;
  payer(e, cout);
  e.chantiers[id] += 1;
  if (e.chantiers[id] >= TRANCHES) noter(e, `${CHANTIERS[id].nom} est achevé !`, 'chantier');
  return true;
}

export const placesCaravanes = (e, M = effets(e)) => (e.debloque.caravanes ? 1 + M.caravanes : 0);
// Après la caravelle, les caravanes deviennent des expéditions maritimes, avec deux routes.
export const coutCaravaneActuel = (e) => (e.debloque.expeditions ? EXPEDITIONS.cout : CARAVANE.cout);

export function envoyerCaravane(e, route = 'cotiere') {
  const cout = coutCaravaneActuel(e);
  if (!e.debloque.caravanes || e.caravanes.length >= placesCaravanes(e) || !peutPayer(e, cout)) return false;
  payer(e, cout);
  const M = effets(e);
  if (e.debloque.expeditions) {
    const r = EXPEDITIONS.routes[route] || EXPEDITIONS.routes.cotiere;
    e.caravanes.push({ depart: e.temps, fin: e.temps + r.duree * M.caravaneDuree, route: EXPEDITIONS.routes[route] ? route : 'cotiere' });
  } else {
    e.caravanes.push({ depart: e.temps, fin: e.temps + CARAVANE.duree * M.caravaneDuree });
  }
  return true;
}

// Mécénat : une commande à la fois ; l'œuvre donne un bonus temporaire.
export const commandeEnCours = (e) => (e.commandeFin || 0) > e.temps;
export function commanderOeuvre(e, id) {
  const c = MECENAT[id];
  if (!c || !e.debloque.mecenat || commandeEnCours(e) || !peutPayer(e, c.cout)) return false;
  payer(e, c.cout);
  e.bonusTemps.push({ res: c.bonus.res, multi: c.bonus.multi, fin: e.temps + c.bonus.secondes, nom: c.nom, icone: c.icone });
  e.commandeFin = e.temps + c.bonus.secondes;
  noter(e, `Mécénat : ${c.nom.toLowerCase()} est achevée. ${c.texte}`, 'chantier');
  return true;
}

// Réseau électrique : si les centrales ne couvrent pas la consommation, coupures (production ralentie jusqu'à −50 %).
export function facteurCourant(M) {
  if (!M.courantConso) return 1;
  return 0.5 + 0.5 * Math.min(1, M.courantProd / M.courantConso);
}
export const horsLigneMax = (e) => effets(e).horsLigne * 3600;

// Fumées des usines (moins les parcs) : elles ralentissent les naissances.
export const FUMEE_RALENTIT = 0.08; // par usine non compensée
export function fumees(e, M = effets(e)) { return Math.max(0, M.fumees); }
export function vitesseNaissances(e, M = effets(e)) {
  return Math.max(0, 1 + (M.multi.naissances || 0)) / (1 + FUMEE_RALENTIT * fumees(e, M));
}

// --------------------------------------------------------------- Événements
const MALUS_PARE = 0.5; // une parade réduit un malus de moitié

// La parade d'un événement joue-t-elle ? (un bâtiment ou un métier qui protège)
export function paradeActive(e, parade) {
  if (!parade) return false;
  if (parade.batiments && parade.batiments.some((id) => e.batiments[id] > 0)) return true;
  if (parade.metier && e.metiers[parade.metier] > 0) return true;
  return false;
}

// Applique l'effet d'un événement. Les malus sont réduits de moitié si la parade joue.
function appliquerEffet(e, effet, ev, pare) {
  const r = (v) => (pare && v < 0 ? v * MALUS_PARE : v);
  const caps = capacites(e);
  for (const [k, v] of Object.entries(effet.gain || {})) gagner(e, k, r(v), caps);
  for (const [k, f] of Object.entries(effet.perte || {})) e.res[k] = Math.max(0, e.res[k] * (1 - (pare ? f * MALUS_PARE : f)));
  if (effet.habitants) e.habitants += effet.habitants;
  if (effet.bonusTemps) {
    const b = effet.bonusTemps;
    const multi = r(b.multi);
    e.bonusTemps.push({ res: b.res, multi, fin: e.temps + b.secondes, nom: ev.titre, icone: ev.icone || '✨' });
  }
  if (effet.pauseNaissances) {
    const d = pare ? effet.pauseNaissances * MALUS_PARE : effet.pauseNaissances;
    e.pauseNaissances = Math.max(e.pauseNaissances || 0, e.temps + d);
    e.bonusTemps.push({ res: 'naissances', multi: 0, fin: e.temps + d, nom: ev.titre, icone: ev.icone || '✨' });
  }
}

const ICONES = () => Object.fromEntries(Object.entries(RESSOURCES).map(([k, v]) => [k, v.icone]));
const minutes = (s) => (s % 60 ? `${Math.floor(s / 60)} min ${s % 60} s` : `${s / 60} min`);
const pct = (x) => Math.round(Math.abs(x) * 100) + ' %';

// Décrit un effet en morceaux lisibles : [{ texte, bon }]. « pare » : la parade réduit déjà les malus.
export function decrireEffet(effet, pare = false) {
  const ic = ICONES();
  const r = (v) => (pare && v < 0 ? v * MALUS_PARE : v);
  const out = [];
  for (const [k, v0] of Object.entries(effet.gain || {})) {
    const v = Math.sign(r(v0)) * Math.round(Math.abs(r(v0)));
    out.push({ texte: `${v > 0 ? '+' : '−'}${Math.abs(v)} ${ic[k]}`, bon: v > 0 });
  }
  for (const [k, f] of Object.entries(effet.perte || {})) out.push({ texte: `−${pct(pare ? f * MALUS_PARE : f)} du ${ic[k]} en stock`, bon: false });
  if (effet.habitants) out.push({ texte: `+${effet.habitants} habitant${effet.habitants > 1 ? 's' : ''}`, bon: true });
  if (effet.bonusTemps) {
    const b = effet.bonusTemps;
    const m = r(b.multi);
    const quoi = b.res === 'tout' ? 'toute la production' : ic[b.res];
    out.push({ texte: `${m > 0 ? '+' : '−'}${pct(m)} ${b.res === 'tout' ? 'de ' + quoi : quoi} pendant ${minutes(b.secondes)}`, bon: m > 0 });
  }
  if (effet.pauseNaissances) out.push({ texte: `aucune naissance pendant ${minutes(pare ? effet.pauseNaissances * MALUS_PARE : effet.pauseNaissances)}`, bon: false });
  return out;
}

export function choisirEvenement(e, index) {
  const ev = EVENEMENTS.find((x) => x.id === e.evenement);
  if (!ev || !ev.choix) return null;
  const choix = ev.choix[index];
  if (!choix) return null;
  appliquerEffet(e, choix.effet, ev, false);
  e.evenement = null;
  noter(e, `${ev.titre} : ${choix.resultat}`, 'evenement');
  return choix.resultat;
}

// Événement subi (sans choix) : son effet est déjà appliqué, le joueur le referme.
export function fermerEvenement(e) {
  const ev = EVENEMENTS.find((x) => x.id === e.evenement);
  if (!ev || ev.choix) return false;
  e.evenement = null;
  return true;
}

// --------------------------------------------------------------- Jalons et époques
export function jalonAtteint(e, j) {
  switch (j.type) {
    case 'habitants': return e.habitants >= j.n;
    case 'batiment': return e.batiments[j.id] >= j.n;
    case 'metier': return e.metiers[j.id] >= j.n;
    case 'invention': return !!e.inventions[j.id];
    case 'stock': return e.res[j.res] >= j.n;
    case 'cumul': return (e.cumulEpoque[j.res] || 0) >= j.n;
    case 'chantier': return j.id ? e.chantiers[j.id] >= TRANCHES : Object.values(e.chantiers).filter((n) => n >= TRANCHES).length >= j.n;
    case 'caravanes': return e.caravanesRevenues >= j.n;
    case 'courant': return effets(e).courantProd >= j.n;
    case 'expeditions': return (e.expeditionsRevenues || 0) >= j.n;
    default: return false;
  }
}
export function progressionJalon(e, j) {
  const v = {
    habitants: e.habitants, batiment: e.batiments[j.id], metier: e.metiers[j.id], stock: e.res[j.res],
    cumul: e.cumulEpoque[j.res] || 0, caravanes: e.caravanesRevenues, expeditions: e.expeditionsRevenues || 0,
    courant: j.type === 'courant' ? effets(e).courantProd : undefined,
  }[j.type];
  if (j.type === 'chantier' && j.id) return { actuel: e.chantiers[j.id], cible: TRANCHES };
  return v === undefined ? null : { actuel: Math.floor(v), cible: j.n };
}
export const jalonsEpoque = (ep) => JALONS.map((j, i) => ({ ...j, index: i })).filter((j) => j.epoque === ep);
export const epoqueTerminee = (e) => jalonsEpoque(e.epoque).every((j) => e.jalons[j.index]);
export const prochaineEpoque = (e) => EPOQUES[e.epoque + 1];

export function grandBond(e) {
  const suivante = prochaineEpoque(e);
  if (!suivante || suivante.bientot || !epoqueTerminee(e)) return false;
  e.epoque += 1;
  e.cumulEpoque = Object.fromEntries(Object.keys(e.cumulEpoque).map((k) => [k, 0]));
  noter(e, `Grand Bond : bienvenue dans l'époque « ${suivante.nom} » !`, 'epoque');
  return true;
}

function retourExpedition(e, c, M, caps) {
  const r = EXPEDITIONS.routes[c.route] || EXPEDITIONS.routes.cotiere;
  if (r.risque && hasard(e) < r.risque) {
    noter(e, `Un navire parti au ${r.nom.toLowerCase()} ne reviendra pas : perdu en mer.`, 'caravane');
    return;
  }
  const or = Math.round((r.orMin + hasard(e) * (r.orMax - r.orMin)) * (1 + M.caravaneGain));
  gagner(e, 'or', or, caps);
  let texte = `Un navire revient (${r.nom.toLowerCase()}) avec ${or} or`;
  if (r.savoir) { gagner(e, 'savoir', r.savoir, caps); texte += `, ${r.savoir} savoir`; }
  if (r.oeuvres) { gagner(e, 'oeuvres', r.oeuvres, caps); texte += ` et ${r.oeuvres} œuvres venues de loin`; }
  noter(e, texte + '.', 'caravane');
  e.caravanesRevenues += 1;
  e.expeditionsRevenues = (e.expeditionsRevenues || 0) + 1;
}

// --------------------------------------------------------------- Le temps qui passe
export function tick(e, dt, horsLigne = false) {
  const M = effets(e);
  const caps = capacites(e, M);
  const { prod, conso } = taux(e, M);
  for (const res of Object.keys(RESSOURCES)) {
    const p = (prod[res] || 0) * dt, c = (conso[res] || 0) * dt;
    if (p) cumuler(e, res, p);
    e.res[res] = Math.min(caps[res], Math.max(0, e.res[res] + p - c));
  }
  e.feu = Math.min(FEU.max, Math.max(0, e.feu + ((prod.feu || 0) - (conso.feu || 0)) * dt));

  // Automatisation : les habitants sans métier en reçoivent un tout seuls.
  if (e.automate && e.debloque.automate && libres(e) > 0) repartirLibres(e);

  // Naissances
  const pause = e.pauseNaissances && e.temps < e.pauseNaissances;
  if (!pause && e.habitants < logement(e, M) && e.feu > 0 && e.res.nourriture >= POPULATION.coutNaissance) {
    e.naissance += (dt * vitesseNaissances(e, M)) / POPULATION.naissanceSecondes;
    while (e.naissance >= 1 && e.habitants < logement(e, M) && e.res.nourriture >= POPULATION.coutNaissance) {
      e.naissance -= 1;
      e.habitants += 1;
      e.res.nourriture -= POPULATION.coutNaissance;
    }
  } else {
    e.naissance = Math.min(e.naissance, 0.9);
  }

  // Caravanes de retour
  for (const c of e.caravanes.filter((x) => x.fin <= e.temps + dt)) {
    if (c.route) { retourExpedition(e, c, M, caps); continue; }
    const or = Math.round((CARAVANE.orMin + hasard(e) * (CARAVANE.orMax - CARAVANE.orMin)) * (1 + M.caravaneGain));
    gagner(e, 'or', or, caps);
    let texte = `Une caravane revient avec ${or} or`;
    if (hasard(e) < CARAVANE.chanceEpices) {
      gagner(e, 'savoir', CARAVANE.epicesSavoir, caps);
      texte += ` et des récits lointains (+${CARAVANE.epicesSavoir} savoir)`;
    }
    noter(e, texte + '.', 'caravane');
    e.caravanesRevenues += 1;
  }
  e.caravanes = e.caravanes.filter((x) => x.fin > e.temps + dt);

  e.bonusTemps = e.bonusTemps.filter((b) => b.fin > e.temps + dt);

  // Événements
  // Pas de nouvel événement pendant l'absence du joueur (gains hors ligne) : il ne subit rien sans le voir.
  if (!e.evenement && !horsLigne && e.temps + dt >= e.prochainEvenement) {
    const possibles = EVENEMENTS.filter((x) => x.epoque <= e.epoque && !e.evenementsVus.slice(-3).includes(x.id));
    if (possibles.length) {
      const ev = possibles[Math.floor(hasard(e) * possibles.length)];
      e.evenement = ev.id;
      e.evenementsVus.push(ev.id);
      if (e.evenementsVus.length > 10) e.evenementsVus.shift();
      if (!ev.choix) {
        const pare = paradeActive(e, ev.parade);
        appliquerEffet(e, ev.effet, ev, pare);
        e.evenementPare = pare;
        noter(e, `${ev.titre} : ${decrireEffet(ev.effet, pare).map((x) => x.texte).join(', ')}${pare ? ' (malus réduit)' : ''}.`, 'evenement');
      }
    }
    const [a, b] = EVENEMENT_INTERVALLE;
    e.prochainEvenement = e.temps + dt + a + hasard(e) * (b - a);
  }

  e.temps += dt;

  // Jalons
  JALONS.forEach((j, i) => {
    if (!e.jalons[i] && j.epoque <= e.epoque && jalonAtteint(e, j)) {
      e.jalons[i] = true;
      noter(e, `Jalon atteint : ${j.nom}`, 'jalon');
    }
  });
}

// Rattrape le temps passé hors du jeu (plafonné), par pas d'une seconde.
export function rattraper(e, secondes) {
  const s = Math.min(horsLigneMax(e), Math.max(0, Math.floor(secondes)));
  if (s < 5) return null;
  const avant = { ...e.res };
  const habitantsAvant = e.habitants;
  for (let i = 0; i < s; i++) tick(e, 1, true);
  const gains = {};
  for (const k of Object.keys(e.res)) {
    const d = Math.floor(e.res[k] - avant[k]);
    if (d) gains[k] = d;
  }
  return { secondes: s, gains, habitants: e.habitants - habitantsAvant };
}

// --------------------------------------------------------------- Nouvelle ère (après le lancement)
export const fuseeLancee = (e) => e.chantiers.lancement >= TRANCHES;
export const reliquesGagnees = (e) => RELIQUES.base + Math.floor(e.habitants / 100) * RELIQUES.parCentHabitants + (VARIANTES[e.variante]?.reliques || 0);
// On recommence à la Préhistoire, avec les Reliques (bonus permanents) ; le carnet d'histoire est gardé.
export function nouvelleEre(e, variante = 'classique') {
  if (!fuseeLancee(e) || !VARIANTES[variante]) return null;
  const n = etatInitial();
  n.variante = variante;
  n.reliques = (e.reliques || 0) + reliquesGagnees(e);
  n.ere = (e.ere || 1) + 1;
  n.fiches = e.fiches || {};
  noter(n, `Une nouvelle ère commence (ère n°${n.ere}) : ${n.reliques} Relique${n.reliques > 1 ? 's' : ''}, toute la production +${Math.round(n.reliques * RELIQUES.bonus * 100)} %. Variante : ${VARIANTES[variante].nom}.`, 'epoque');
  return n;
}

// --------------------------------------------------------------- Sauvegarde
export function serialiser(e) {
  return JSON.stringify({ ...e, sauvegardeLe: Date.now() });
}

export function charger(texte) {
  const brut = JSON.parse(texte);
  if (!brut || typeof brut !== 'object' || !brut.res) throw new Error('Sauvegarde illisible');
  const base = etatInitial();
  const e = { ...base, ...brut };
  for (const k of ['res', 'cumul', 'cumulEpoque', 'metiers', 'batiments', 'chantiers']) e[k] = { ...base[k], ...(brut[k] || {}) };
  // Partie d'avant les fiches d'histoire : null = à ranger sans les afficher (voir ui.js)
  if (!brut.fiches) e.fiches = null;
  return e;
}

export const exporter = (e) => btoa(unescape(encodeURIComponent(serialiser(e))));
export const importer = (code) => charger(decodeURIComponent(escape(atob(code.trim()))));
