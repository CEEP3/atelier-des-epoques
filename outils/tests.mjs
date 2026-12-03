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

console.log(`\n${n} tests réussis.`);
