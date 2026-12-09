// Simulation d'une partie par un « joueur robot », pour l'équilibrage.
//   node outils/simulation.mjs [--clics 1] [--heures 6] [--verbeux]
// Affiche le temps nécessaire pour chaque époque et chaque jalon.

import * as M from '../jeu/moteur.js';
import { EPOQUES, INVENTIONS, BATIMENTS, CHANTIERS, JALONS, RESSOURCES } from '../jeu/donnees.js';

const arg = (nom, def) => { const i = process.argv.indexOf('--' + nom); return i > 0 ? Number(process.argv[i + 1]) : def; };
const CLICS = arg('clics', 1); // clics par seconde pendant les 10 premières minutes
const HEURES = arg('heures', 8);
const VERBEUX = process.argv.includes('--verbeux');
const ARRET = arg('arret', 0); // minutes : arrête la partie et écrit la sauvegarde
const sortieIdx = process.argv.indexOf('--sortie');
const SORTIE = sortieIdx > 0 ? process.argv[sortieIdx + 1] : null;

const e = M.etatInitial();
if (process.env.VARIANTE) e.variante = process.env.VARIANTE; // essai d'une variante sans Relique (cas le plus dur)
const fmt = (s) => `${Math.floor(s / 60)} min ${String(Math.floor(s % 60)).padStart(2, '0')} s`;
const jalonsVus = new Set();
const epoques = [];

const POIDS = [
  { bucheron: 3, tailleur: 2, ancien: 3 },
  { bucheron: 3, tailleur: 3, scribe: 3, fondeur: 2, ancien: 1 },
  { bucheron: 3, tailleur: 3, scribe: 2, fondeur: 1, mineur: 2, marchand: 2, copiste: 3 },
  { bucheron: 3, tailleur: 3, mineur: 2, marchand: 3, copiste: 1, artiste: 3, imprimeur: 3, navigateur: 2 },
  { bucheron: 2, tailleur: 2, mineur: 2, marchand: 2, imprimeur: 2, navigateur: 2, houilleur: 5, ouvrier: 3, ingenieur: 3 },
  { bucheron: 2, tailleur: 3, mineur: 2, marchand: 2, navigateur: 1, houilleur: 5, ouvrier: 3, ingenieur: 2, electricien: 2, chercheur: 4 },
  { bucheron: 2, tailleur: 3, mineur: 3, marchand: 2, houilleur: 3, ouvrier: 3, electricien: 2, chercheur: 3, programmeur: 4, technicien: 3 },
  { bucheron: 2, tailleur: 3, mineur: 4, marchand: 3, houilleur: 3, ouvrier: 3, electricien: 2, chercheur: 3, programmeur: 3, technicien: 3, ingenieurSpatial: 5, astronaute: 2 },
];

function repartir() {
  for (const k of Object.keys(e.metiers)) e.metiers[k] = 0;
  const visibles = (id) => M.estVisible(e, 'metier', id);
  // Le feu d'abord
  if (visibles('gardien') && e.epoque < 1) M.assigner(e, 'gardien', 1);
  // Assez de nourriture : on vise +0,3/s
  const nourrisseur = visibles('paysan') ? 'paysan' : 'cueilleur';
  while (M.libres(e) > 0 && M.taux(e).net.nourriture < 0.3) M.assigner(e, nourrisseur, 1);
  const poids = Object.entries(POIDS[e.epoque]).filter(([id]) => visibles(id));
  const total = poids.reduce((a, [, p]) => a + p, 0) || 1;
  const reste = M.libres(e);
  for (const [id, p] of poids) M.assigner(e, id, Math.floor(reste * p / total));
  while (M.libres(e) > 0) M.assigner(e, poids.length ? poids[0][0] : nourrisseur, 1);
}

function acheter() {
  const Mx = M.effets(e);
  // Inventions
  for (const id of Object.keys(INVENTIONS)) if (M.inventionVisible(e, id)) M.inventer(e, id);
  // Chantiers
  for (const id of Object.keys(CHANTIERS)) M.contribuer(e, id);
  // Logement
  const loge = M.logement(e, Mx);
  if (e.habitants >= loge - 1) {
    for (const id of ['habitatOrbital', 'tour', 'immeubleModerne', 'immeubleOuvrier', 'maisonBourgeoise', 'maisonPierre', 'maison', 'hutte']) if (M.estVisible(e, 'batiment', id) && M.construire(e, id)) break;
  }
  // Améliorer les bâtiments d'époques passées dès que possible
  for (const id of Object.keys(BATIMENTS)) if (M.ameliorable(e, id)) M.ameliorer(e, id, 1);
  // Stockage si un coût visible dépasse les stocks
  const couts = [
    ...Object.keys(INVENTIONS).filter((id) => M.inventionVisible(e, id)).map((id) => INVENTIONS[id].cout),
    ...Object.keys(BATIMENTS).filter((id) => M.constructible(e, id)).map((id) => M.coutBatiment(e, id)),
    ...Object.keys(CHANTIERS).filter((id) => M.estVisible(e, 'chantier', id)).map((id) => M.coutTranche(id)),
  ];
  const caps = M.capacites(e, Mx);
  const manque = new Set();
  for (const c of couts) for (const [k, v] of Object.entries(c)) if (v > caps[k] * 0.9) manque.add(k);
  const stockeurs = { alliages: ['moduleStockage'], donnees: ['moduleStockage', 'centreLogistique', 'observatoireSpatial', 'centreDonnees'], charbon: ['moduleStockage', 'centreLogistique', 'entrepotFrigo', 'docks'], bois: ['moduleStockage', 'centreLogistique', 'entrepotFrigo', 'docks', 'comptoir', 'halle', 'entrepot', 'remise'], pierre: ['moduleStockage', 'centreLogistique', 'entrepotFrigo', 'docks', 'comptoir', 'halle', 'entrepot', 'remise'], nourriture: ['moduleStockage', 'centreLogistique', 'entrepotFrigo', 'docks', 'comptoir', 'halle', 'entrepot', 'grenier'], savoir: ['observatoireSpatial', 'centreDonnees', 'laboratoire', 'ecole', 'imprimerie', 'scriptorium', 'bibliotheque', 'pierreGravee'], bronze: ['comptoir', 'halle', 'entrepot'], fer: ['moduleStockage', 'centreLogistique', 'entrepotFrigo', 'docks', 'comptoir', 'halle'], or: ['moduleStockage', 'centreLogistique', 'entrepotFrigo', 'docks', 'comptoir', 'port', 'halle'], oeuvres: ['comptoir'] };
  for (const r of manque) for (const id of stockeurs[r] || []) if (M.estVisible(e, 'batiment', id) && M.construire(e, id)) break;
  // Production de nourriture
  for (const id of ['serreHydro', 'serreAuto', 'fermeMecanisee', 'domaine', 'moulin', 'champIrrigue', 'champ']) if (M.estVisible(e, 'batiment', id) && e.batiments[id] < 4 + e.epoque * 3) M.construire(e, id);
  if (M.estVisible(e, 'batiment', 'relais') && e.batiments.relais < 2) M.construire(e, 'relais');
  if (M.constructible(e, 'port') && e.batiments.port < 3) M.construire(e, 'port');
  if (M.constructible(e, 'gare') && e.batiments.gare < 3) M.construire(e, 'gare');
  if (M.constructible(e, 'ecole') && e.batiments.ecole < 3) M.construire(e, 'ecole');
  // Usines tant que le charbon suit, et des parcs contre les fumées
  if (M.constructible(e, 'usine') && e.batiments.usine < 10 && (M.taux(e, Mx).net.charbon || 0) > 0.6) M.construire(e, 'usine');
  if (M.constructible(e, 'parc') && M.fumees(e, Mx) > 1.5) M.construire(e, 'parc');
  // Courant : une centrale de plus dès que la marge devient faible
  if (Mx.courantConso && Mx.courantProd < Mx.courantConso + 3) {
    for (const id of ['fusion', 'solaire', 'barrage', 'centrale']) if (M.constructible(e, id) && M.construire(e, id)) break;
  }
  for (const id of ['laboratoire', 'centreDonnees', 'observatoireSpatial']) if (M.constructible(e, id) && e.batiments[id] < 4) M.construire(e, id);
  if (e.debloque.automate) e.automate = true;
  if (M.constructible(e, 'imprimerie') && e.batiments.imprimerie < 4) M.construire(e, 'imprimerie');
  if (e.epoque >= 1 && M.estVisible(e, 'batiment', 'bibliotheque') && e.batiments.bibliotheque < 3) M.construire(e, 'bibliotheque');
  if (e.batiments.hutte < 6) M.construire(e, 'hutte');
  if (e.batiments.maison < 5 && M.estVisible(e, 'batiment', 'maison')) M.construire(e, 'maison');
  if (e.batiments.moulin < 3 && M.estVisible(e, 'batiment', 'moulin')) M.construire(e, 'moulin');
  M.envoyerCaravane(e, 'cotiere');
  for (const id of ['fresque', 'portrait', 'statue']) if (M.commanderOeuvre(e, id)) break;
}

for (let s = 0; s < (ARRET ? ARRET * 60 : HEURES * 3600); s++) {
  if (s < 600) {
    for (let c = 0; c < CLICS; c++) {
      const besoin = e.res.nourriture < 20 ? 'nourriture' : e.res.bois < e.res.pierre || !e.debloque['clic:pierre'] ? 'bois' : 'pierre';
      M.ramasser(e, besoin);
    }
  }
  if (e.feu < 35 && !e.metiers.gardien) M.alimenterFeu(e);
  if (e.evenement && !M.choisirEvenement(e, 0)) M.fermerEvenement(e);
  if (s % 5 === 0) repartir();
  acheter();
  M.tick(e, 1);
  JALONS.forEach((j, i) => {
    if (e.jalons[i] && !jalonsVus.has(i)) {
      jalonsVus.add(i);
      if (VERBEUX) console.log(`  ${fmt(e.temps).padStart(12)}  jalon « ${j.nom} »`);
    }
  });
  if (M.epoqueTerminee(e)) {
    const ep = EPOQUES[e.epoque].nom;
    if (!epoques.find((x) => x.ep === ep)) {
      epoques.push({ ep, t: e.temps });
      console.log(`${EPOQUES[e.epoque].nom.padEnd(12)} terminée à ${fmt(e.temps)}  (habitants ${e.habitants})`);
    }
    if (!M.grandBond(e) && M.prochaineEpoque(e)?.bientot) break;
  }
}
if (SORTIE) { const fs = await import('node:fs'); fs.writeFileSync(SORTIE, M.serialiser(e)); console.log('Sauvegarde écrite :', SORTIE); }
console.log(`\nFin : ${fmt(e.temps)} — époque ${EPOQUES[e.epoque].nom}, ${e.habitants} habitants, ${Object.keys(e.inventions).length} inventions.`);
if (VERBEUX) console.log('Stocks :', Object.fromEntries(Object.entries(e.res).map(([k, v]) => [k, Math.floor(v)])), '\nBâtiments :', e.batiments, '\nMétiers :', e.metiers);
const manquants = JALONS.map((j, i) => (!e.jalons[i] && j.epoque <= e.epoque ? j.nom : null)).filter(Boolean);
if (manquants.length) console.log('Jalons non atteints :', manquants.join(', '));
