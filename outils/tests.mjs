// Tests rapides du moteur : node outils/tests.mjs
import assert from 'node:assert/strict';
import * as M from '../jeu/moteur.js';

let n = 0;
const test = (nom, f) => { f(); n++; console.log('ok -', nom); };

test('état initial cohérent', () => {
  const e = M.etatInitial();
  assert.equal(e.epoque, 0);
  assert.ok(M.logement(e) >= e.habitants);
});

test('ramasser respecte le stock maximum', () => {
  const e = M.etatInitial();
  for (let i = 0; i < 500; i++) M.ramasser(e, 'bois');
  assert.equal(e.res.bois, M.capacites(e).bois);
  assert.equal(M.ramasser(e, 'pierre'), false, 'la pierre est verrouillée au départ');
});

test('inventer débloque et paie', () => {
  const e = M.etatInitial();
  e.res.bois = 50;
  assert.ok(M.inventer(e, 'outils'));
  assert.equal(e.res.bois, 40);
  assert.ok(e.debloque.tailleur && e.debloque['clic:pierre']);
  assert.equal(M.inventer(e, 'outils'), false, 'pas deux fois');
});

test('le feu s\'éteint sans bois, les naissances s\'arrêtent', () => {
  const e = M.etatInitial();
  e.res.nourriture = 50;
  for (let i = 0; i < 400; i++) M.tick(e, 1);
  assert.equal(e.feu, 0);
  const h = e.habitants;
  for (let i = 0; i < 60; i++) M.tick(e, 1);
  assert.equal(e.habitants, h);
});

test('sauvegarde, export et import', () => {
  const e = M.etatInitial();
  e.res.bois = 33; e.inventions.outils = true;
  const e2 = M.importer(M.exporter(e));
  assert.equal(e2.res.bois, 33);
  assert.ok(e2.inventions.outils);
  const e3 = M.charger(JSON.stringify({ res: { bois: 5 } }));
  assert.equal(e3.res.nourriture, M.etatInitial().res.nourriture, 'les clés manquantes sont complétées');
  assert.ok(e3.metiers && e3.batiments);
});

test('rattrapage hors ligne plafonné à 8 h', () => {
  const e = M.etatInitial();
  const r = M.rattraper(e, 20 * 3600);
  assert.equal(r.secondes, M.HORS_LIGNE_MAX);
});

test('Grand Bond seulement quand les jalons sont faits', () => {
  const e = M.etatInitial();
  assert.equal(M.grandBond(e), false);
});

test('affecter plusieurs habitants, taper un nombre, répartir', () => {
  const e = M.etatInitial();
  e.habitants = 12;
  assert.ok(M.assigner(e, 'cueilleur', 10));
  assert.equal(e.metiers.cueilleur, 10);
  assert.ok(M.assigner(e, 'bucheron', 10), 'limité aux habitants libres');
  assert.equal(e.metiers.bucheron, 2);
  assert.ok(M.assigner(e, 'cueilleur', -5));
  assert.equal(e.metiers.cueilleur, 5);
  assert.ok(M.assignerVers(e, 'cueilleur', 99), 'valeur trop grande : on donne ce qu\'on peut');
  assert.equal(e.metiers.cueilleur, 10);
  assert.ok(M.assignerVers(e, 'cueilleur', '3'));
  assert.equal(e.metiers.cueilleur, 3);
  assert.equal(M.libres(e), 7);
  assert.ok(M.repartirLibres(e));
  assert.equal(M.libres(e), 0);
  assert.equal(M.repartirLibres(e), false, 'plus personne à répartir');
});

test('bâtir par lots : coût total, maximum et tout ou rien', () => {
  const e = M.etatInitial();
  const un = M.coutBatiment(e, 'hutte').bois;
  const trois = M.coutBatimentN(e, 'hutte', 3).bois;
  assert.ok(trois > 3 * un - 1, 'les suivantes coûtent plus cher');
  e.res.bois = trois;
  assert.equal(M.maxConstructible(e, 'hutte'), 3);
  assert.equal(M.construireN(e, 'hutte', 5), 0, 'pas assez pour 5 : rien n\'est bâti');
  assert.equal(e.batiments.hutte, 0);
  assert.equal(M.construireN(e, 'hutte', 3), 3);
  assert.equal(e.batiments.hutte, 3);
  assert.equal(e.res.bois, 0);
});

test('évolution des bâtiments : remplacement et amélioration', () => {
  const e = M.etatInitial();
  e.batiments.hutte = 4;
  e.res.bois = 500; e.res.pierre = 500; e.res.bronze = 50;
  assert.ok(M.constructible(e, 'hutte'), 'la hutte se bâtit tant que la maison est verrouillée');
  assert.equal(M.ameliorable(e, 'hutte'), false);
  e.debloque.maison = true;
  assert.equal(M.constructible(e, 'hutte'), false, 'remplacée par la maison en briques');
  assert.equal(M.construire(e, 'hutte'), false);
  assert.ok(M.ameliorable(e, 'hutte'));
  assert.equal(M.successeur('hutte'), 'maison');
  const loge = M.logement(e);
  assert.equal(M.maxAmeliorable(e, 'hutte'), 4);
  assert.equal(M.ameliorer(e, 'hutte', 5), 0, 'pas plus que les huttes bâties');
  assert.equal(M.ameliorer(e, 'hutte', 3), 3);
  assert.equal(e.batiments.hutte, 1);
  assert.equal(e.batiments.maison, 3);
  assert.equal(e.res.bronze, 50 - 3 * 2);
  assert.ok(M.logement(e) > loge, 'plus de place après amélioration');
  e.res.bronze = 0;
  assert.equal(M.ameliorer(e, 'hutte', 1), 0, 'sans bronze, pas d\'amélioration');
});

test('chaque amélioration garde au moins l\'effet de l\'ancien bâtiment', async () => {
  const { BATIMENTS } = await import('../jeu/donnees.js');
  for (const [id, b] of Object.entries(BATIMENTS)) {
    for (const ancien of Object.keys(b.depuis || {})) {
      const a = BATIMENTS[ancien].effet;
      if (a.logement) assert.ok(b.effet.logement > a.logement, `${id} loge plus que ${ancien}`);
      for (const [r, v] of Object.entries(a.cap || {})) assert.ok((b.effet.cap || {})[r] >= v, `${id} stocke au moins autant de ${r} que ${ancien}`);
      for (const [r, v] of Object.entries(a.produit || {})) assert.ok((b.effet.produit || {})[r] > v, `${id} produit plus de ${r} que ${ancien}`);
      assert.ok(BATIMENTS[ancien].epoque < b.epoque, `${ancien} vient d'une époque précédente`);
    }
  }
});

test('événements subis : effet immédiat, parade, texte exact', () => {
  const e = M.etatInitial();
  e.res.bois = 40;
  e.prochainEvenement = 0;
  e.graine = 1;
  // Force l'orage : seul événement possible
  e.evenementsVus = ['comete', 'voyageur', 'cueillette'];
  M.tick(e, 1);
  assert.equal(e.evenement, 'orage');
  assert.ok(Math.abs(e.res.bois - 30) < 1, 'un quart du bois perdu');
  assert.ok(M.fermerEvenement(e));
  assert.equal(e.evenement, null);
  // Avec un gardien du feu, la perte est réduite de moitié
  const f = M.etatInitial();
  f.res.bois = 40; f.prochainEvenement = 0; f.debloque.gardien = true; f.metiers.gardien = 1; f.habitants = 2;
  f.evenementsVus = ['comete', 'voyageur', 'cueillette'];
  M.tick(f, 1);
  assert.equal(f.evenement, 'orage');
  assert.ok(f.evenementPare);
  assert.ok(Math.abs(f.res.bois - 35) < 1.5, 'seulement un huitième perdu');
  // Descriptions
  assert.deepEqual(M.decrireEffet({ bonusTemps: { res: 'nourriture', multi: -0.2, secondes: 180 } }).map((x) => x.texte), ['−20 % 🍖 pendant 3 min']);
  assert.deepEqual(M.decrireEffet({ gain: { nourriture: -15 } }, true).map((x) => x.texte), ['−8 🍖']);
  assert.equal(M.decrireEffet({ gain: { savoir: 15 } })[0].bon, true);
});

test('malus temporaire et pause des naissances', () => {
  const e = M.etatInitial();
  e.epoque = 2; e.habitants = 1; e.batiments.hutte = 3; e.feu = 100;
  const vus = new Set();
  // On fait défiler les événements jusqu'à l'épidémie (le hasard du jeu est reproductible).
  for (let i = 0; i < 300 && e.evenement !== 'epidemie'; i++) {
    if (e.evenement && !M.choisirEvenement(e, 0)) M.fermerEvenement(e);
    e.prochainEvenement = 0;
    M.tick(e, 1);
    if (e.evenement) vus.add(e.evenement);
  }
  assert.equal(e.evenement, 'epidemie');
  assert.ok(vus.has('famine') || vus.size > 3);
  e.res.nourriture = 50; e.feu = 100;
  const h = e.habitants;
  for (let i = 0; i < 60; i++) { M.tick(e, 1); e.feu = 100; }
  assert.equal(e.habitants, h, 'pas de naissance pendant l\'épidémie');
  for (let i = 0; i < 120; i++) { M.tick(e, 1); e.feu = 100; e.res.nourriture = 50; }
  assert.ok(e.habitants > h, 'les naissances reprennent ensuite');
});

test('aucun événement pendant l\'absence', () => {
  const e = M.etatInitial();
  e.res.nourriture = 50;
  M.rattraper(e, 3600);
  assert.equal(e.evenement, null);
});

test('Renaissance : expéditions et mécénat', () => {
  const e = M.etatInitial();
  e.epoque = 3; e.debloque.caravanes = true; e.debloque.expeditions = true; e.debloque.mecenat = true;
  e.res.nourriture = 1000; e.res.bois = 1000; e.res.or = 500; e.res.oeuvres = 60; e.res.pierre = 1000;
  assert.ok(M.envoyerCaravane(e, 'large'));
  assert.equal(e.caravanes[0].route, 'large');
  assert.equal(M.envoyerCaravane(e, 'cotiere'), false, 'un seul navire sans port');
  for (let i = 0; i < 210; i++) M.tick(e, 1);
  assert.equal(e.caravanes.length, 0, 'le navire est revenu ou a sombré');
  assert.ok(M.commanderOeuvre(e, 'portrait'));
  assert.ok(e.bonusTemps.some((b) => b.res === 'savoir' && b.multi > 0));
  assert.equal(M.commanderOeuvre(e, 'fresque'), false, 'une œuvre à la fois');
});

test('Révolution industrielle : usines au charbon et fumées', () => {
  const e = M.etatInitial();
  e.epoque = 4; e.batiments.usine = 2; e.res.charbon = 50;
  assert.ok(M.taux(e).prod.fer > 2, 'les usines produisent');
  assert.ok(M.taux(e).conso.charbon >= 1, 'et brûlent du charbon');
  const lent = M.vitesseNaissances(e);
  assert.ok(lent < 1, 'les fumées ralentissent les naissances');
  e.batiments.parc = 1;
  assert.equal(M.vitesseNaissances(e), 1, 'un parc efface les fumées');
  e.res.charbon = 0;
  assert.ok(!(M.taux(e).prod.fer > 0), 'sans charbon, les usines s\'arrêtent');
});

test('Ère électrique : coupures si le courant manque', () => {
  const e = M.etatInitial();
  e.epoque = 5; e.metiers.bucheron = 2; e.habitants = 2; e.batiments.laboratoire = 4;
  const sans = M.taux(e).prod.bois;
  assert.ok(M.facteurCourant(M.effets(e)) < 1, 'déficit de courant');
  e.batiments.barrage = 1;
  assert.equal(M.facteurCourant(M.effets(e)), 1, 'le barrage couvre la consommation');
  assert.ok(M.taux(e).prod.bois > sans, 'plus de coupure');
});

test('Ère numérique : automate et 12 h hors ligne', () => {
  const e = M.etatInitial();
  e.habitants = 5; e.debloque.automate = true; e.automate = true;
  M.tick(e, 1);
  assert.equal(M.libres(e), 0, 'les habitants ont reçu un métier');
  assert.equal(M.horsLigneMax(e), 8 * 3600);
  e.inventions.cloud = true;
  assert.equal(M.horsLigneMax(e), 12 * 3600);
});

test('Ère spatiale : le lancement attend les 4 étages, puis nouvelle ère avec Reliques', () => {
  const e = M.etatInitial();
  e.epoque = 7; e.debloque.chantiers = true; e.debloque['chantier:lancement'] = true;
  for (const k of Object.keys(e.res)) e.res[k] = 1e7;
  assert.equal(M.contribuer(e, 'lancement'), false, 'pas avant les étages');
  for (const id of ['moteurs', 'reservoirs', 'navigation', 'capsule']) e.chantiers[id] = 10;
  e.chantiers.lancement = 10; e.habitants = 450; e.fiches = { 'epoque:0': 1 };
  const n = M.nouvelleEre(e);
  assert.equal(n.epoque, 0); assert.equal(n.ere, 2);
  assert.equal(n.reliques, 3 + 4);
  assert.deepEqual(n.fiches, { 'epoque:0': 1 }, 'le carnet est gardé');
  assert.ok(Math.abs(M.effets(n).multiTout - 0.35) < 1e-9, '+5 % par Relique');
});

test('Variantes de nouvelle ère', () => {
  const e = M.etatInitial();
  e.chantiers.lancement = 10; e.habitants = 250;
  assert.equal(M.nouvelleEre(e, 'inconnue'), null);
  const n = M.nouvelleEre(e, 'hiver');
  assert.equal(n.variante, 'hiver');
  assert.equal(M.effets(n).feu, 2, 'le feu s\'éteint plus vite');
  n.chantiers.lancement = 10; n.habitants = 250;
  assert.equal(M.reliquesGagnees(n), 3 + 2 + 1, 'Relique en plus pour une variante dure');
  const c = M.charger(M.serialiser(M.etatInitial()));
  assert.equal(c.variante, 'classique');
});

const D = await import('../jeu/donnees.js');
const { FICHES } = await import('../jeu/histoire.js');
test('une fiche d\'histoire pour chaque époque, bâtiment, invention et événement', () => {
  const attendues = [
    ...D.EPOQUES.filter((x) => !x.bientot).map((x) => 'epoque:' + x.id),
    ...Object.keys(D.BATIMENTS).map((id) => 'batiment:' + id),
    ...Object.keys(D.INVENTIONS).map((id) => 'invention:' + id),
    ...D.EVENEMENTS.map((x) => 'evenement:' + x.id),
  ];
  const manquantes = attendues.filter((k) => !FICHES[k]);
  assert.deepEqual(manquantes, [], 'fiches manquantes');
  for (const [k, f] of Object.entries(FICHES)) {
    assert.ok(attendues.includes(k), `fiche sans objet : ${k}`);
    assert.ok(f.titre && f.texte.length > 60 && f.texte.length < 420, `longueur de ${k}`);
  }
});

test('anciennes sauvegardes : fiches à ranger', () => {
  const e = M.etatInitial();
  const brut = JSON.parse(M.serialiser(e));
  delete brut.fiches;
  assert.equal(M.charger(JSON.stringify(brut)).fiches, null);
  assert.deepEqual(M.charger(M.serialiser(e)).fiches, {});
});

console.log(`\n${n} tests réussis.`);
