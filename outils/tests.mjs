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

console.log(`\n${n} tests réussis.`);
