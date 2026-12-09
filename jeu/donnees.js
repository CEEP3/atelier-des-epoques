// Données de jeu de L'Atelier des époques (de la Préhistoire à l'Ère spatiale).
// Tout l'équilibrage se règle ici, sans toucher au moteur. Les nombres sont par seconde.

export const EPOQUES = [
  { id: 0, nom: 'Préhistoire', resume: 'Un feu dans la nuit, quelques silhouettes autour. Tout commence ici.' },
  { id: 1, nom: 'Antiquité', resume: 'L\'écriture, le bronze et les premiers grands chantiers.' },
  { id: 2, nom: 'Moyen Âge', resume: 'Le fer, les moulins, les caravanes et les cathédrales.' },
  { id: 3, nom: 'Renaissance', resume: 'L\'imprimerie, les artistes, les mécènes et les navires vers des terres lointaines.' },
  { id: 4, nom: 'Révolution industrielle', resume: 'Le charbon, la vapeur, les usines et les chemins de fer.' },
  { id: 5, nom: 'Ère électrique', resume: "Les centrales, le réseau électrique, les laboratoires et la radio." },
  { id: 6, nom: 'Ère numérique', resume: "Les ordinateurs, les données, Internet et l'automatisation." },
  { id: 7, nom: 'Ère spatiale', resume: "Les satellites, les alliages légers et une fusée à construire étage par étage." },
];

export const RESSOURCES = {
  nourriture: { nom: 'Nourriture', icone: '🍖', cap: 60 },
  bois: { nom: 'Bois', icone: '🪵', cap: 60 },
  pierre: { nom: 'Pierre', icone: '🪨', cap: 60, cache: true },
  savoir: { nom: 'Savoir', icone: '📜', cap: 40, cache: true },
  bronze: { nom: 'Bronze', icone: '🔶', cap: 60, cache: true },
  fer: { nom: 'Fer', icone: '⚙️', cap: 60, cache: true },
  or: { nom: 'Or', icone: '🪙', cap: 150, cache: true },
  oeuvres: { nom: 'Œuvres d\'art', icone: '🎨', cap: 60, cache: true },
  charbon: { nom: 'Charbon', icone: '⚫', cap: 200, cache: true },
  donnees: { nom: 'Données', icone: '💾', cap: 500, cache: true },
  alliages: { nom: 'Alliages légers', icone: '🛰️', cap: 1600, cache: true },
};

// Population
export const POPULATION = {
  logementDepart: 2,
  consommation: 0.11, // nourriture mangée par habitant et par seconde
  naissanceSecondes: 7, // une naissance toutes les 7 s quand c'est possible
  coutNaissance: 6, // nourriture
};

// Le feu de camp (mécanique de la Préhistoire)
export const FEU = {
  depart: 60, max: 100, decroissance: 0.45, alimenterCout: { bois: 3 }, alimenterGain: 22,
};

export const CLIC = { nourriture: 1, bois: 1, pierre: 1 };

export const METIERS = {
  cueilleur: { nom: 'Cueilleur', icone: '🫐', produit: { nourriture: 0.5 }, texte: 'Cueille des baies et ramène du gibier.' },
  bucheron: { nom: 'Bûcheron', icone: '🪓', produit: { bois: 0.4 }, texte: 'Ramasse et coupe du bois.' },
  tailleur: { nom: 'Tailleur de pierre', icone: '⛏️', produit: { pierre: 0.3 }, cache: true, texte: 'Taille la pierre.' },
  gardien: { nom: 'Gardien du feu', icone: '🔥', produit: { feu: 0.6 }, consomme: { bois: 0.15 }, cache: true, texte: 'Entretient le feu, en brûlant du bois.' },
  ancien: { nom: 'Ancien', icone: '🧓', produit: { savoir: 0.15 }, cache: true, texte: 'Raconte et transmet. Ne travaille que si le feu brûle.', besoinFeu: true },
  paysan: { nom: 'Paysan', icone: '🌾', produit: { nourriture: 1.1 }, cache: true, texte: 'Cultive les champs.' },
  scribe: { nom: 'Scribe', icone: '✍️', produit: { savoir: 0.45 }, cache: true, texte: 'Écrit, compte et archive.' },
  fondeur: { nom: 'Fondeur', icone: '🔶', produit: { bronze: 0.12 }, consomme: { bois: 0.2 }, cache: true, texte: 'Fond le bronze, en brûlant du bois.' },
  mineur: { nom: 'Mineur', icone: '⚒️', produit: { fer: 0.14 }, consomme: { nourriture: 0.1 }, cache: true, texte: 'Extrait le fer. Mange un peu plus.' },
  marchand: { nom: 'Marchand', icone: '🧺', produit: { or: 0.08 }, cache: true, texte: 'Commerce sur le marché.' },
  copiste: { nom: 'Moine copiste', icone: '📖', produit: { savoir: 0.8 }, cache: true, texte: 'Recopie les livres anciens.' },
  artiste: { nom: 'Artiste', icone: '🎨', produit: { oeuvres: 0.1 }, consomme: { or: 0.05 }, cache: true, texte: 'Peint et sculpte, payé en or.' },
  imprimeur: { nom: 'Imprimeur', icone: '🖨️', produit: { savoir: 1.6 }, consomme: { bois: 0.1 }, cache: true, texte: 'Imprime des livres, sur du papier.' },
  houilleur: { nom: 'Mineur de charbon', icone: '⚒️', produit: { charbon: 0.6 }, cache: true, texte: 'Extrait le charbon des mines.' },
  ouvrier: { nom: 'Ouvrier', icone: '👷', produit: { fer: 0.5, pierre: 0.8 }, consomme: { charbon: 0.08 }, cache: true, texte: 'Travaille à la fonderie et à la briqueterie.' },
  ingenieur: { nom: 'Ingénieur', icone: '📐', produit: { savoir: 2.4 }, consomme: { charbon: 0.05 }, cache: true, texte: 'Invente et perfectionne les machines.' },
  electricien: { nom: 'Électricien', icone: '🔌', produit: {}, courant: 1.5, cache: true, texte: 'Entretient le réseau : +1,5 ⚡ de courant.' },
  chercheur: { nom: 'Chercheur', icone: '🔬', produit: { savoir: 5 }, cache: true, texte: 'Fait avancer la science.' },
  programmeur: { nom: 'Programmeur', icone: '💻', produit: { donnees: 0.6, savoir: 3 }, cache: true, texte: 'Écrit des programmes.' },
  technicien: { nom: 'Technicien', icone: '🛠️', produit: { fer: 2, pierre: 2 }, courant: 1, cache: true, texte: 'Répare les machines (+1 ⚡ de courant).' },
  ingenieurSpatial: { nom: 'Ingénieur spatial', icone: '👩‍🚀', produit: { alliages: 0.4 }, consomme: { fer: 0.5 }, cache: true, texte: 'Fabrique des alliages légers.' },
  astronaute: { nom: 'Astronaute', icone: '🧑‍🚀', produit: { savoir: 8, donnees: 0.8 }, cache: true, texte: 'S\'entraîne et mène des expériences.' },
  navigateur: { nom: 'Navigateur', icone: '🧭', produit: { or: 0.16 }, consomme: { nourriture: 0.1 }, cache: true, texte: 'Commerce par la mer.' },
};

// Bâtiments : le coût est multiplié par « facteur » à chaque exemplaire.
// « epoque » : époque du bâtiment. « depuis » : bâtiments plus anciens qu'il remplace, avec le coût d'amélioration
// d'UN exemplaire (fixe, payé surtout avec la ressource de l'époque). Dès que le remplaçant est débloqué, l'ancien
// bâtiment ne se construit plus ; ceux déjà bâtis continuent de servir et peuvent être améliorés.
export const BATIMENTS = {
  // Préhistoire
  hutte: { nom: 'Hutte', icone: '🛖', epoque: 0, cout: { bois: 12 }, facteur: 1.45, effet: { logement: 2 }, texte: '+2 places pour la tribu.' },
  remise: { nom: 'Remise', icone: '🧺', epoque: 0, cout: { bois: 28 }, facteur: 1.3, effet: { cap: { bois: 60, pierre: 60 } }, cache: true, texte: '+60 de stock de bois et de pierre.' },
  grenier: { nom: 'Grenier', icone: '🏚️', epoque: 0, cout: { bois: 24, pierre: 10 }, facteur: 1.3, effet: { cap: { nourriture: 80 } }, cache: true, texte: '+80 de stock de nourriture.' },
  pierreGravee: { nom: 'Pierre gravée', icone: '🗿', epoque: 0, cout: { pierre: 22 }, facteur: 1.35, effet: { cap: { savoir: 40 } }, cache: true, texte: '+40 de savoir conservé.' },
  champ: { nom: 'Champ', icone: '🌱', epoque: 0, cout: { bois: 30, nourriture: 20 }, facteur: 1.25, effet: { produit: { nourriture: 0.35 } }, cache: true, texte: '+0,35 nourriture par seconde.' },
  // Antiquité (amélioration avec du bronze)
  maison: { nom: 'Maison en briques', icone: '🏠', epoque: 1, cout: { bois: 70, pierre: 55 }, facteur: 1.22, effet: { logement: 4 }, cache: true, texte: '+4 places.',
    depuis: { hutte: { pierre: 30, bronze: 2 } } },
  entrepot: { nom: 'Entrepôt', icone: '🏛️', epoque: 1, cout: { bois: 70, pierre: 70 }, facteur: 1.3, effet: { cap: { nourriture: 150, bois: 150, pierre: 150, bronze: 60 } }, cache: true, texte: '+150 de stock (+60 de bronze).',
    depuis: { remise: { pierre: 35, bronze: 4 }, grenier: { pierre: 35, bronze: 4 } } },
  bibliotheque: { nom: 'Bibliothèque', icone: '📚', epoque: 1, cout: { pierre: 90, bronze: 12 }, facteur: 1.35, effet: { cap: { savoir: 200 }, multi: { savoir: 0.05 } }, cache: true, texte: '+200 de savoir conservé et +5 % de savoir.',
    depuis: { pierreGravee: { pierre: 45, bronze: 6 } } },
  champIrrigue: { nom: 'Champ irrigué', icone: '💧', epoque: 1, cout: { bois: 60, pierre: 30, bronze: 10 }, facteur: 1.25, effet: { produit: { nourriture: 0.7 } }, cache: true, texte: '+0,7 nourriture par seconde.',
    depuis: { champ: { bois: 30, bronze: 4 } } },
  // Moyen Âge (amélioration avec du fer)
  maisonPierre: { nom: 'Maison de pierre', icone: '🏘️', epoque: 2, cout: { pierre: 220, bois: 100, fer: 8 }, facteur: 1.2, effet: { logement: 6 }, cache: true, texte: '+6 places.',
    depuis: { maison: { pierre: 90, fer: 3 } } },
  moulin: { nom: 'Moulin', icone: '🌬️', epoque: 2, cout: { bois: 220, pierre: 140, fer: 20 }, facteur: 1.28, effet: { produit: { nourriture: 1.6 } }, cache: true, texte: '+1,6 nourriture par seconde.',
    depuis: { champIrrigue: { bois: 90, fer: 6 } } },
  halle: { nom: 'Halle', icone: '🏬', epoque: 2, cout: { bois: 160, pierre: 160, or: 20 }, facteur: 1.3, effet: { cap: { nourriture: 300, bois: 300, pierre: 300, fer: 120, bronze: 100, or: 200 } }, cache: true, texte: '+300 de stock (+120 de fer, +200 d\'or).',
    depuis: { entrepot: { bois: 60, fer: 6 } } },
  scriptorium: { nom: 'Scriptorium', icone: '✒️', epoque: 2, cout: { pierre: 300, fer: 25, or: 15 }, facteur: 1.35, effet: { cap: { savoir: 400 }, multi: { savoir: 0.08 } }, cache: true, texte: '+400 de savoir conservé et +8 % de savoir.',
    depuis: { bibliotheque: { pierre: 80, fer: 5 } } },
  relais: { nom: 'Relais de caravanes', icone: '🐪', epoque: 2, cout: { bois: 120, or: 35 }, facteur: 1.5, effet: { caravanes: 1 }, cache: true, texte: '+1 caravane en route à la fois.' },
  // Renaissance (amélioration avec des œuvres d'art)
  maisonBourgeoise: { nom: 'Maison bourgeoise', icone: '🏡', epoque: 3, cout: { pierre: 700, bois: 350, oeuvres: 12 }, facteur: 1.2, effet: { logement: 9 }, cache: true, texte: '+9 places.',
    depuis: { maisonPierre: { pierre: 220, oeuvres: 4 } } },
  comptoir: { nom: 'Comptoir', icone: '🏦', epoque: 3, cout: { bois: 500, pierre: 500, or: 120 }, facteur: 1.3, effet: { cap: { nourriture: 700, bois: 700, pierre: 700, fer: 300, bronze: 200, or: 500, oeuvres: 150 } }, cache: true, texte: '+700 de stock (+500 d\'or, +150 d\'œuvres).',
    depuis: { halle: { bois: 200, oeuvres: 6 } } },
  imprimerie: { nom: 'Imprimerie', icone: '🖨️', epoque: 3, cout: { pierre: 800, fer: 80, or: 80 }, facteur: 1.35, effet: { cap: { savoir: 1000 }, multi: { savoir: 0.12 } }, cache: true, texte: '+1 000 de savoir conservé et +12 % de savoir.',
    depuis: { scriptorium: { pierre: 200, oeuvres: 6 } } },
  domaine: { nom: 'Domaine agricole', icone: '🌽', epoque: 3, cout: { bois: 600, pierre: 300, or: 60 }, facteur: 1.28, effet: { produit: { nourriture: 3.4 } }, cache: true, texte: '+3,4 nourriture par seconde.',
    depuis: { moulin: { bois: 250, oeuvres: 5 } } },
  port: { nom: 'Port', icone: '⚓', epoque: 3, cout: { bois: 900, pierre: 400, or: 150 }, facteur: 1.5, effet: { caravanes: 1, cap: { or: 200 } }, cache: true, texte: '+1 navire en mer à la fois et +200 d\'or conservé.',
    depuis: { relais: { bois: 300, oeuvres: 8 } } },
  // Révolution industrielle : les usines brûlent du charbon (arrêtées s'il manque) et font des fumées.
  immeubleOuvrier: { nom: 'Immeuble ouvrier', icone: '🏢', epoque: 4, cout: { pierre: 1800, fer: 250, charbon: 80 }, facteur: 1.2, effet: { logement: 15, fumees: 0.3 }, cache: true, texte: '+15 places.',
    depuis: { maisonBourgeoise: { pierre: 500, charbon: 30 } } },
  docks: { nom: 'Docks', icone: '🏗️', epoque: 4, cout: { pierre: 1500, fer: 300, charbon: 100 }, facteur: 1.3, effet: { cap: { nourriture: 1500, bois: 1500, pierre: 1500, fer: 800, bronze: 300, or: 800, oeuvres: 200, charbon: 600 } }, cache: true, texte: '+1 500 de stock (+600 de charbon).',
    depuis: { comptoir: { pierre: 400, charbon: 40 } } },
  ecole: { nom: 'École', icone: '🏫', epoque: 4, cout: { pierre: 1600, bois: 800, charbon: 60 }, facteur: 1.35, effet: { cap: { savoir: 5000 }, multi: { savoir: 0.1 } }, cache: true, texte: '+5 000 de savoir conservé et +10 % de savoir.',
    depuis: { imprimerie: { pierre: 400, charbon: 30 } } },
  fermeMecanisee: { nom: 'Ferme mécanisée', icone: '🚜', epoque: 4, cout: { bois: 1200, fer: 200, charbon: 60 }, facteur: 1.28, effet: { produit: { nourriture: 7 }, consomme: { charbon: 0.1 } }, cache: true, texte: '+7 nourriture par seconde (brûle 0,1 charbon/s).',
    depuis: { domaine: { fer: 80, charbon: 30 } } },
  gare: { nom: 'Gare', icone: '🚂', epoque: 4, cout: { pierre: 2000, fer: 500, charbon: 150 }, facteur: 1.5, effet: { caravanes: 1, cap: { or: 400 }, multi: { or: 0.08 }, fumees: 0.5 }, cache: true, texte: '+1 navire ou convoi à la fois, +400 d\'or conservé et +8 % d\'or.',
    depuis: { port: { fer: 200, charbon: 60 } } },
  usine: { nom: 'Usine à vapeur', icone: '🏭', epoque: 4, cout: { pierre: 1200, fer: 300, charbon: 50 }, facteur: 1.3, effet: { produit: { fer: 1.2, bois: 2.5, pierre: 2.5 }, consomme: { charbon: 0.5 }, fumees: 1 }, cache: true, texte: 'Fer +1,2, bois et pierre +2,5 par seconde. Brûle 0,5 charbon/s : sans charbon, elle s\'arrête.' },
  parc: { nom: 'Parc', icone: '🌳', epoque: 4, cout: { bois: 600, pierre: 300 }, facteur: 1.25, effet: { fumees: -2.5 }, cache: true, texte: 'Efface les fumées de 2,5 usines.' },
  // Ère électrique : ⚡ le courant des centrales doit couvrir la consommation, sinon coupures.
  immeubleModerne: { nom: 'Immeuble moderne', icone: '🏬', epoque: 5, cout: { pierre: 6000, fer: 1500, charbon: 300 }, facteur: 1.2, effet: { logement: 25, courant: -1 }, cache: true, texte: '+25 places (consomme 1 ⚡).',
    depuis: { immeubleOuvrier: { pierre: 1500, fer: 300 } } },
  entrepotFrigo: { nom: 'Entrepôt frigorifique', icone: '❄️', epoque: 5, cout: { pierre: 5000, fer: 1500, charbon: 300 }, facteur: 1.3, effet: { cap: { nourriture: 5000, bois: 4000, pierre: 4000, fer: 2500, bronze: 500, or: 2500, oeuvres: 300, charbon: 2000, donnees: 500 }, courant: -1 }, cache: true, texte: '+5 000 de nourriture et +4 000 de stock (consomme 1 ⚡).',
    depuis: { docks: { fer: 400, charbon: 100 } } },
  laboratoire: { nom: 'Laboratoire', icone: '🧪', epoque: 5, cout: { pierre: 5000, fer: 1200, or: 1500 }, facteur: 1.35, effet: { cap: { savoir: 20000 }, multi: { savoir: 0.12 }, courant: -1.5 }, cache: true, texte: '+20 000 de savoir conservé et +12 % de savoir (consomme 1,5 ⚡).',
    depuis: { ecole: { fer: 400, or: 300 } } },
  centrale: { nom: 'Centrale au charbon', icone: '🏭', epoque: 5, cout: { pierre: 4000, fer: 1500, charbon: 400 }, facteur: 1.3, effet: { courant: 6, consomme: { charbon: 0.8 }, fumees: 1 }, cache: true, texte: '+6 ⚡ de courant. Brûle 0,8 charbon/s et fume.' },
  barrage: { nom: 'Barrage', icone: '🌊', epoque: 5, cout: { pierre: 12000, fer: 3000, or: 2500 }, facteur: 1.45, effet: { courant: 12 }, cache: true, texte: '+12 ⚡ de courant, sans charbon ni fumée.' },
  // Ère numérique
  tour: { nom: "Tour d'habitation", icone: '🏙️', epoque: 6, cout: { pierre: 20000, fer: 6000, donnees: 100 }, facteur: 1.2, effet: { logement: 45, courant: -2 }, cache: true, texte: '+45 places (consomme 2 ⚡).',
    depuis: { immeubleModerne: { pierre: 5000, donnees: 30 } } },
  centreLogistique: { nom: 'Centre logistique', icone: '📦', epoque: 6, cout: { pierre: 15000, fer: 5000, donnees: 120 }, facteur: 1.3, effet: { cap: { nourriture: 15000, bois: 12000, pierre: 12000, fer: 8000, bronze: 1000, or: 8000, charbon: 5000, donnees: 2000, oeuvres: 500 }, courant: -1.5 }, cache: true, texte: '+12 000 de stock, +2 000 de données (consomme 1,5 ⚡).',
    depuis: { entrepotFrigo: { fer: 1200, donnees: 40 } } },
  centreDonnees: { nom: 'Centre de données', icone: '🖥️', epoque: 6, cout: { pierre: 12000, fer: 6000, or: 5000 }, facteur: 1.35, effet: { cap: { savoir: 60000, donnees: 3000 }, produit: { donnees: 1.5 }, courant: -3 }, cache: true, texte: '+1,5 données/s, +60 000 de savoir et +3 000 de données conservés (consomme 3 ⚡).',
    depuis: { laboratoire: { fer: 1500, or: 1000 } } },
  serreAuto: { nom: 'Serre automatisée', icone: '🌱', epoque: 6, cout: { pierre: 8000, fer: 3000, donnees: 80 }, facteur: 1.28, effet: { produit: { nourriture: 16 }, courant: -1 }, cache: true, texte: '+16 nourriture par seconde (consomme 1 ⚡).',
    depuis: { fermeMecanisee: { fer: 800, donnees: 25 } } },
  solaire: { nom: 'Champ solaire', icone: '☀️', epoque: 6, cout: { pierre: 8000, fer: 5000, donnees: 150 }, facteur: 1.35, effet: { courant: 10 }, cache: true, texte: '+10 ⚡ de courant, propre.' },
  // Ère spatiale
  habitatOrbital: { nom: 'Habitat orbital', icone: '🪐', epoque: 7, cout: { fer: 25000, alliages: 300, donnees: 1500 }, facteur: 1.2, effet: { logement: 70, courant: -2 }, cache: true, texte: '+70 places (consomme 2 ⚡).',
    depuis: { tour: { fer: 6000, alliages: 80 } } },
  moduleStockage: { nom: 'Module de stockage', icone: '🧰', epoque: 7, cout: { fer: 20000, alliages: 300, donnees: 1500 }, facteur: 1.3, effet: { cap: { nourriture: 40000, bois: 30000, pierre: 40000, fer: 30000, bronze: 2000, or: 20000, oeuvres: 1000, charbon: 10000, donnees: 6000, alliages: 1500 }, courant: -1.5 }, cache: true, texte: '+30 000 de stock, +1 500 d\'alliages (consomme 1,5 ⚡).',
    depuis: { centreLogistique: { fer: 5000, alliages: 80 } } },
  observatoireSpatial: { nom: 'Observatoire spatial', icone: '🔭', epoque: 7, cout: { fer: 20000, alliages: 400, or: 6000 }, facteur: 1.35, effet: { cap: { savoir: 150000, donnees: 8000 }, produit: { donnees: 3 }, multi: { savoir: 0.1 }, courant: -3 }, cache: true, texte: '+3 données/s, +10 % de savoir, beaucoup de savoir conservé (consomme 3 ⚡).',
    depuis: { centreDonnees: { fer: 5000, alliages: 100 } } },
  serreHydro: { nom: 'Serre hydroponique', icone: '🥬', epoque: 7, cout: { fer: 12000, alliages: 200, donnees: 1000 }, facteur: 1.28, effet: { produit: { nourriture: 35 }, courant: -1 }, cache: true, texte: '+35 nourriture par seconde (consomme 1 ⚡).',
    depuis: { serreAuto: { fer: 3000, alliages: 50 } } },
  fusion: { nom: 'Centrale à fusion', icone: '⚛️', epoque: 7, cout: { fer: 30000, alliages: 800, donnees: 3000 }, facteur: 1.4, effet: { courant: 30 }, cache: true, texte: '+30 ⚡ de courant.' },
};

// Inventions. « requis » : inventions nécessaires. « epoque » : époque à partir de laquelle on la voit.
export const INVENTIONS = {
  // Préhistoire
  outils: { nom: 'Outils de pierre', epoque: 0, cout: { bois: 10 }, effet: { debloque: ['tailleur', 'clic:pierre', 'res:pierre'], clic: 2 }, texte: 'On peut tailler la pierre. Ramasser rapporte deux fois plus.' },
  foyer: { nom: 'Foyer de pierres', epoque: 0, requis: ['outils'], cout: { pierre: 12 }, effet: { debloque: ['gardien'], feu: 0.7 }, texte: 'Un gardien peut entretenir le feu. Le feu baisse moins vite.' },
  paniers: { nom: 'Paniers tressés', epoque: 0, cout: { bois: 22 }, effet: { debloque: ['remise', 'grenier'] }, texte: 'On peut stocker davantage.' },
  contes: { nom: 'Contes au coin du feu', epoque: 0, requis: ['foyer'], cout: { nourriture: 35 }, effet: { debloque: ['ancien', 'res:savoir', 'pierreGravee'] }, texte: 'Les anciens transmettent le savoir, tant que le feu brûle.' },
  lances: { nom: 'Lances de chasse', epoque: 0, requis: ['outils'], cout: { bois: 30, pierre: 20, savoir: 5 }, effet: { multiMetier: { cueilleur: 0.5 } }, texte: 'Cueilleurs +50 %.' },
  haches: { nom: 'Haches polies', epoque: 0, requis: ['outils'], cout: { pierre: 35, savoir: 10 }, effet: { multiMetier: { bucheron: 0.5 } }, texte: 'Bûcherons +50 %.' },
  peintures: { nom: 'Peintures rupestres', epoque: 0, requis: ['contes'], cout: { pierre: 20, savoir: 18 }, effet: { multi: { savoir: 0.25 } }, texte: 'Savoir +25 %.' },
  peaux: { nom: 'Vêtements de peau', epoque: 0, requis: ['lances'], cout: { nourriture: 50, savoir: 15 }, effet: { logementHutte: 1 }, texte: 'Chaque hutte accueille une personne de plus.' },
  agriculture: { nom: 'Agriculture', epoque: 0, requis: ['peintures', 'paniers'], cout: { nourriture: 90, savoir: 35 }, effet: { debloque: ['paysan', 'champ'] }, texte: 'Les paysans cultivent. On peut semer des champs.' },
  // Antiquité
  ecriture: { nom: 'Écriture', epoque: 1, cout: { savoir: 195, pierre: 165 }, effet: { debloque: ['scribe'], cap: { savoir: 100 } }, texte: 'Les scribes produisent du savoir. +100 de savoir conservé.' },
  bronze: { nom: 'Bronze', epoque: 1, cout: { pierre: 230, bois: 230, savoir: 150 }, effet: { debloque: ['fondeur', 'res:bronze'] }, texte: 'Les fondeurs coulent le bronze.' },
  briques: { nom: 'Briques cuites', epoque: 1, cout: { bois: 300, pierre: 165, savoir: 135 }, effet: { debloque: ['maison'] }, texte: 'Des maisons plus grandes.' },
  lampes: { nom: 'Lampes à huile', epoque: 1, cout: { nourriture: 260, bronze: 20 }, effet: { feu: 0.25 }, texte: 'Le feu ne baisse presque plus.' },
  roue: { nom: 'La roue', epoque: 1, requis: ['bronze'], cout: { bois: 400, bronze: 50, savoir: 195 }, effet: { multi: { bois: 0.25, pierre: 0.25 } }, texte: 'Bois et pierre +25 %.' },
  mathematiques: { nom: 'Mathématiques', epoque: 1, requis: ['ecriture'], cout: { savoir: 495 }, effet: { multi: { savoir: 0.3 }, debloque: ['entrepot'] }, texte: 'Savoir +30 %. On peut bâtir des entrepôts.' },
  irrigation: { nom: 'Irrigation', epoque: 1, requis: ['bronze'], cout: { savoir: 360, bronze: 80 }, effet: { multiMetier: { paysan: 0.5 }, multiBatiment: { champ: 0.5, champIrrigue: 0.5 }, debloque: ['champIrrigue'] }, texte: 'Paysans et champs +50 %. On peut irriguer les champs.' },
  lois: { nom: 'Code de lois', epoque: 1, requis: ['ecriture'], cout: { savoir: 430, bronze: 70 }, effet: { conso: 0.8 }, texte: 'Les habitants mangent 20 % de moins.' },
  architecture: { nom: 'Architecture', epoque: 1, requis: ['briques', 'mathematiques'], cout: { pierre: 495, bronze: 100, savoir: 400 }, effet: { debloque: ['chantiers'] }, texte: 'Les grands chantiers deviennent possibles.' },
  philosophie: { nom: 'Philosophie', epoque: 1, requis: ['mathematiques'], cout: { savoir: 855 }, effet: { debloque: ['bibliotheque'], multi: { savoir: 0.2 } }, texte: 'Savoir +20 %. On peut bâtir des bibliothèques.' },
  // Moyen Âge
  fer: { nom: 'Le fer', epoque: 2, cout: { pierre: 550, bois: 500, savoir: 500 }, effet: { debloque: ['mineur', 'res:fer', 'maisonPierre'] }, texte: 'Les mineurs extraient le fer.' },
  moulinEau: { nom: 'Moulin à eau', epoque: 2, requis: ['fer'], cout: { bois: 500, fer: 45, savoir: 400 }, effet: { debloque: ['moulin'] }, texte: 'On peut bâtir des moulins.' },
  monnaie: { nom: 'Monnaie', epoque: 2, cout: { bronze: 125, savoir: 500 }, effet: { debloque: ['marchand', 'res:or', 'halle'] }, texte: 'Les marchands rapportent de l\'or.' },
  routes: { nom: 'Routes commerciales', epoque: 2, requis: ['monnaie'], cout: { or: 75, nourriture: 500, savoir: 600 }, effet: { debloque: ['caravanes', 'relais'] }, texte: 'On peut envoyer des caravanes.' },
  charrue: { nom: 'Charrue lourde', epoque: 2, requis: ['fer'], cout: { fer: 125, bois: 500 }, effet: { multiMetier: { paysan: 0.5 } }, texte: 'Paysans +50 %.' },
  assolement: { nom: 'Assolement triennal', epoque: 2, requis: ['charrue'], cout: { savoir: 800, fer: 75 }, effet: { multi: { nourriture: 0.4 } }, texte: 'Nourriture +40 %.' },
  monasteres: { nom: 'Monastères', epoque: 2, requis: ['monnaie'], cout: { pierre: 750, savoir: 750, or: 100 }, effet: { debloque: ['copiste', 'scriptorium'] }, texte: 'Les moines copistes produisent beaucoup de savoir. On peut bâtir des scriptoriums.' },
  boussole: { nom: 'Boussole', epoque: 2, requis: ['routes'], cout: { fer: 100, savoir: 875, or: 150 }, effet: { caravaneDuree: 0.7, caravaneGain: 0.3 }, texte: 'Caravanes plus rapides et plus rentables.' },
  voutes: { nom: 'Voûtes gothiques', epoque: 2, requis: ['fer', 'monasteres'], cout: { pierre: 1125, fer: 150, or: 200, savoir: 1000 }, effet: { debloque: ['chantier:cathedrale'] }, texte: 'Le chantier de la cathédrale peut commencer.' },
  universites: { nom: 'Universités', epoque: 2, requis: ['monasteres'], cout: { savoir: 1625, or: 300 }, effet: { multi: { savoir: 0.5 } }, texte: 'Savoir +50 %.' },
  // Renaissance
  perspective: { nom: 'La perspective', epoque: 3, cout: { savoir: 3300, or: 450 }, effet: { debloque: ['artiste', 'res:oeuvres'] }, texte: 'Les artistes créent des œuvres d\'art.' },
  imprimerieInv: { nom: 'L\'imprimerie', epoque: 3, cout: { savoir: 3900, fer: 300, bois: 1800 }, effet: { debloque: ['imprimeur', 'imprimerie'] }, texte: 'Les imprimeurs produisent beaucoup de savoir. On peut bâtir des imprimeries.' },
  banque: { nom: 'La banque', epoque: 3, cout: { or: 900, savoir: 3600 }, effet: { debloque: ['comptoir', 'maisonBourgeoise'], multi: { or: 0.3 } }, texte: 'Or +30 %. Les marchands enrichis bâtissent comptoirs et maisons bourgeoises.' },
  mecenat: { nom: 'Le mécénat', epoque: 3, requis: ['perspective'], cout: { or: 750, oeuvres: 75 }, effet: { debloque: ['mecenat'] }, texte: 'On peut commander des œuvres à des artistes, contre de beaux bonus.' },
  caravelle: { nom: 'La caravelle', epoque: 3, requis: ['banque'], cout: { bois: 3750, fer: 375, savoir: 3750 }, effet: { debloque: ['navigateur', 'expeditions', 'port'] }, texte: 'Les caravanes deviennent des navires : expéditions sur la côte ou au grand large.' },
  nouvellesCultures: { nom: 'Nouvelles cultures', epoque: 3, requis: ['caravelle'], cout: { nourriture: 4500, or: 600 }, effet: { debloque: ['domaine'], multi: { nourriture: 0.3 } }, texte: 'Nourriture +30 %. On peut bâtir des domaines agricoles.' },
  humanisme: { nom: 'L\'humanisme', epoque: 3, requis: ['imprimerieInv'], cout: { savoir: 6750, oeuvres: 120 }, effet: { multi: { savoir: 0.4 } }, texte: 'Savoir +40 %.' },
  anatomie: { nom: 'L\'anatomie', epoque: 3, requis: ['perspective'], cout: { savoir: 5250, oeuvres: 90 }, effet: { conso: 0.85 }, texte: 'On soigne mieux : les habitants mangent 15 % de moins.' },
  lunette: { nom: 'La lunette astronomique', epoque: 3, requis: ['humanisme', 'caravelle'], cout: { savoir: 9000, fer: 600, or: 750 }, effet: { multi: { savoir: 0.3 }, debloque: ['chantier:coupole'] }, texte: 'Savoir +30 %. Le chantier de la Grande Coupole peut commencer.' },
  // Révolution industrielle
  houille: { nom: 'Les mines de houille', epoque: 4, cout: { savoir: 9000, fer: 800 }, effet: { debloque: ['houilleur', 'res:charbon'] }, texte: 'Les mineurs de charbon extraient la houille.' },
  machineVapeur: { nom: 'La machine à vapeur', epoque: 4, requis: ['houille'], cout: { savoir: 10000, fer: 1200, charbon: 300 }, effet: { debloque: ['usine', 'ouvrier', 'parc'] }, texte: 'On peut bâtir des usines à vapeur (et des parcs contre les fumées). Les ouvriers y travaillent.' },
  filature: { nom: 'La filature mécanique', epoque: 4, requis: ['machineVapeur'], cout: { savoir: 10000, charbon: 600 }, effet: { multiBatiment: { usine: 0.4 } }, texte: 'Usines +40 %.' },
  cheminFer: { nom: 'Le chemin de fer', epoque: 4, requis: ['machineVapeur'], cout: { fer: 3000, charbon: 800, savoir: 10000 }, effet: { debloque: ['gare'], caravaneDuree: 0.8 }, texte: 'On peut bâtir des gares. Navires et convois reviennent 20 % plus vite.' },
  urbanisme: { nom: 'L\'urbanisme', epoque: 4, requis: ['houille'], cout: { savoir: 10000, pierre: 4000 }, effet: { debloque: ['immeubleOuvrier', 'docks'] }, texte: 'On peut bâtir des immeubles ouvriers et des docks.' },
  engrais: { nom: 'Les engrais', epoque: 4, requis: ['houille'], cout: { savoir: 10000, nourriture: 6000 }, effet: { debloque: ['fermeMecanisee'], multi: { nourriture: 0.25 } }, texte: 'Nourriture +25 %. On peut bâtir des fermes mécanisées.' },
  ecoleInv: { nom: 'L\'école pour tous', epoque: 4, requis: ['urbanisme'], cout: { savoir: 11000, or: 1500 }, effet: { debloque: ['ecole', 'ingenieur'] }, texte: 'On peut bâtir des écoles. Les ingénieurs produisent beaucoup de savoir.' },
  vaccin: { nom: 'La vaccination', epoque: 4, requis: ['ecoleInv'], cout: { savoir: 16000, nourriture: 8000 }, effet: { conso: 0.9, multi: { naissances: 0.3 } }, texte: 'Les habitants mangent 10 % de moins et les naissances vont 30 % plus vite.' },
  acier: { nom: 'L\'acier', epoque: 4, requis: ['filature'], cout: { savoir: 11000, fer: 5000, charbon: 1500 }, effet: { multi: { fer: 0.4, pierre: 0.2 } }, texte: 'Fer +40 % et pierre +20 %.' },
  telegraphe: { nom: 'Le télégraphe', epoque: 4, requis: ['cheminFer', 'ecoleInv'], cout: { savoir: 20000, fer: 3000, or: 2000 }, effet: { multi: { savoir: 0.3, or: 0.2 }, debloque: ['chantier:exposition'] }, texte: 'Savoir +30 %, or +20 %. Le chantier de l\'Exposition universelle peut commencer.' },
  // Ère électrique
  electricite: { nom: "L'électricité", epoque: 5, cout: { savoir: 30000, fer: 4000, charbon: 2000 }, effet: { debloque: ['centrale', 'electricien', 'reseau'] }, texte: 'On peut bâtir des centrales. Attention : le courant doit couvrir la consommation.' },
  ampoule: { nom: "L'ampoule électrique", epoque: 5, requis: ['electricite'], cout: { savoir: 32000, fer: 3000 }, effet: { multiTout: 0.1 }, texte: 'On travaille aussi le soir : toute la production +10 %.' },
  moteurElectrique: { nom: 'Le moteur électrique', epoque: 5, requis: ['electricite'], cout: { savoir: 36000, fer: 6000 }, effet: { multiBatiment: { usine: 0.5, fermeMecanisee: 0.5 } }, texte: 'Usines et fermes mécanisées +50 %.' },
  betonArme: { nom: 'Le béton armé', epoque: 5, requis: ['electricite'], cout: { savoir: 34000, pierre: 15000, fer: 4000 }, effet: { debloque: ['immeubleModerne'], multi: { pierre: 0.3 } }, texte: 'Pierre +30 %. On peut bâtir des immeubles modernes.' },
  refrigeration: { nom: 'La réfrigération', epoque: 5, requis: ['electricite'], cout: { savoir: 36000, nourriture: 20000 }, effet: { debloque: ['entrepotFrigo'], conso: 0.9 }, texte: 'On gaspille moins : les habitants mangent 10 % de moins. On peut bâtir des entrepôts frigorifiques.' },
  telephone: { nom: 'Le téléphone', epoque: 5, requis: ['ampoule'], cout: { savoir: 42000, fer: 5000, or: 4000 }, effet: { multi: { savoir: 0.2, or: 0.3 } }, texte: 'Savoir +20 %, or +30 %.' },
  laboratoireInv: { nom: 'La recherche scientifique', epoque: 5, requis: ['telephone'], cout: { savoir: 50000, or: 5000 }, effet: { debloque: ['laboratoire', 'chercheur'] }, texte: 'On peut bâtir des laboratoires. Les chercheurs produisent beaucoup de savoir.' },
  hydroelectricite: { nom: "L'hydroélectricité", epoque: 5, requis: ['moteurElectrique', 'betonArme'], cout: { savoir: 55000, pierre: 25000, fer: 8000 }, effet: { debloque: ['barrage'] }, texte: 'On peut bâtir des barrages : beaucoup de courant, sans charbon.' },
  radio: { nom: 'La radio', epoque: 5, requis: ['laboratoireInv', 'hydroelectricite'], cout: { savoir: 70000, fer: 8000, or: 8000 }, effet: { multi: { savoir: 0.3 }, debloque: ['chantier:grandBarrage'] }, texte: 'Savoir +30 %. Le chantier du Grand Barrage peut commencer.' },
  // Ère numérique
  transistor: { nom: 'Le transistor', epoque: 6, cout: { savoir: 140000, fer: 15000 }, effet: { debloque: ['programmeur', 'res:donnees', 'technicien'], multi: { or: 0.5 } }, texte: 'Or +50 %. Les programmeurs produisent des données ; les techniciens réparent les machines.' },
  ordinateur: { nom: "L'ordinateur", epoque: 6, requis: ['transistor'], cout: { savoir: 150000, donnees: 200 }, effet: { debloque: ['centreDonnees'], multi: { savoir: 0.2 } }, texte: 'Savoir +20 %. On peut bâtir des centres de données.' },
  gratteCiel: { nom: 'Les gratte-ciel', epoque: 6, requis: ['transistor'], cout: { savoir: 140000, pierre: 50000, fer: 15000 }, effet: { debloque: ['tour'] }, texte: "On peut bâtir des tours d'habitation." },
  logistique: { nom: 'Le conteneur', epoque: 6, requis: ['transistor'], cout: { savoir: 140000, fer: 20000, or: 3000 }, effet: { debloque: ['centreLogistique'], caravaneGain: 0.5, multi: { or: 0.5 } }, texte: 'Or +50 % et expéditions +50 % de gains. On peut bâtir des centres logistiques.' },
  agricultureAuto: { nom: "L'agriculture de précision", epoque: 6, requis: ['ordinateur'], cout: { savoir: 160000, nourriture: 60000, donnees: 300 }, effet: { debloque: ['serreAuto'] }, texte: 'On peut bâtir des serres automatisées.' },
  solaireInv: { nom: 'Le panneau solaire', epoque: 6, requis: ['transistor'], cout: { savoir: 160000, fer: 20000, donnees: 200 }, effet: { debloque: ['solaire'] }, texte: 'On peut bâtir des champs solaires : du courant propre.' },
  automatisation: { nom: "L'automatisation", epoque: 6, requis: ['ordinateur'], cout: { savoir: 180000, donnees: 600 }, effet: { debloque: ['automate'] }, texte: 'Un programme peut donner tout seul un métier aux nouveaux habitants (bouton dans l\'onglet Tribu).' },
  internet: { nom: 'Internet', epoque: 6, requis: ['ordinateur', 'logistique'], cout: { savoir: 220000, donnees: 1200, or: 8000 }, effet: { multi: { savoir: 0.3, donnees: 0.3, or: 0.3 }, debloque: ['chantier:reseauMondial'] }, texte: 'Savoir, données et or +30 %. Le chantier du Réseau mondial peut commencer.' },
  cloud: { nom: "L'informatique en nuage", epoque: 6, requis: ['internet', 'automatisation'], cout: { savoir: 260000, donnees: 2000 }, effet: { horsLigne: 12 }, texte: 'Votre peuple continue jusqu\'à 12 heures sans vous (au lieu de 8).' },
  // Ère spatiale
  fusees: { nom: 'Les fusées', epoque: 7, cout: { savoir: 500000, fer: 60000, donnees: 4000 }, effet: { debloque: ['ingenieurSpatial', 'res:alliages'] }, texte: 'Les ingénieurs spatiaux fabriquent des alliages légers.' },
  satellites: { nom: 'Les satellites', epoque: 7, requis: ['fusees'], cout: { savoir: 520000, alliages: 300, donnees: 4000 }, effet: { multi: { donnees: 0.4, or: 0.2 }, debloque: ['observatoireSpatial'] }, texte: 'Données +40 %, or +20 %. On peut bâtir des observatoires spatiaux.' },
  alliagesLegers: { nom: 'Les alliages de titane', epoque: 7, requis: ['fusees'], cout: { savoir: 520000, alliages: 400, fer: 50000 }, effet: { multi: { alliages: 0.5 } }, texte: 'Alliages +50 %.' },
  stationSpatiale: { nom: 'La station spatiale', epoque: 7, requis: ['satellites'], cout: { savoir: 600000, alliages: 800, donnees: 6000 }, effet: { debloque: ['habitatOrbital', 'moduleStockage', 'astronaute'] }, texte: 'On peut bâtir des habitats orbitaux et des modules de stockage. Les astronautes s\'entraînent.' },
  hydroponie: { nom: "L'hydroponie", epoque: 7, requis: ['satellites'], cout: { savoir: 560000, alliages: 500, nourriture: 150000 }, effet: { debloque: ['serreHydro'] }, texte: 'On peut bâtir des serres hydroponiques.' },
  fusionInv: { nom: 'La fusion nucléaire', epoque: 7, requis: ['alliagesLegers'], cout: { savoir: 700000, alliages: 1200, donnees: 8000 }, effet: { debloque: ['fusion'] }, texte: 'On peut bâtir des centrales à fusion : énormément de courant.' },
  programmeSpatial: { nom: 'Le programme spatial', epoque: 7, requis: ['stationSpatiale', 'fusionInv'], cout: { savoir: 800000, alliages: 1500, donnees: 10000 }, effet: { debloque: ['chantier:moteurs', 'chantier:reservoirs', 'chantier:navigation', 'chantier:capsule', 'chantier:lancement'] }, texte: 'La fusée peut se construire : 5 étages, le dernier est le lancement.' },
};

// Grands chantiers : payés en 10 tranches, ils donnent un bonus permanent une fois achevés.
export const CHANTIERS = {
  jardins: { nom: 'Les Jardins en terrasses', epoque: 1, cout: { pierre: 720, bois: 720, nourriture: 720 }, effet: { multi: { nourriture: 0.3 } }, texte: 'Nourriture +30 %.' },
  phare: { nom: 'Le Grand Phare', epoque: 1, cout: { pierre: 960, bronze: 140, savoir: 285 }, effet: { multi: { savoir: 0.25 }, cap: { savoir: 200 } }, texte: 'Savoir +25 % et +200 de savoir conservé.' },
  cathedrale: { nom: 'La Cathédrale', epoque: 2, cache: true, cout: { pierre: 1920, fer: 160, or: 240 }, effet: { multiTout: 0.15 }, texte: 'Toute la production +15 %.' },
  exposition: { nom: 'L\'Exposition universelle', epoque: 4, cache: true, cout: { fer: 4000, pierre: 6000, charbon: 1200, or: 2500 }, effet: { multiTout: 0.25 }, texte: 'Toute la production +25 %.' },
  grandBarrage: { nom: 'Le Grand Barrage', epoque: 5, cache: true, cout: { pierre: 60000, fer: 20000, or: 15000 }, effet: { multiTout: 0.25, courant: 25 }, texte: 'Toute la production +25 % et +25 ⚡ de courant.' },
  reseauMondial: { nom: 'Le Réseau mondial', epoque: 6, cache: true, cout: { fer: 80000, donnees: 15000, or: 20000 }, effet: { multiTout: 0.3 }, texte: 'Toute la production +30 %.' },
  // La fusée, en 5 étages : le lancement vient en dernier.
  moteurs: { nom: '🚀 Fusée : les moteurs', epoque: 7, cache: true, cout: { fer: 120000, alliages: 3000 }, effet: { multi: { alliages: 0.1 } }, texte: 'Premier étage de la fusée. Alliages +10 %.' },
  reservoirs: { nom: '🚀 Fusée : les réservoirs', epoque: 7, cache: true, cout: { fer: 100000, alliages: 2500, nourriture: 200000 }, effet: { multi: { alliages: 0.1 } }, texte: 'Deuxième étage. Alliages +10 %.' },
  navigation: { nom: '🚀 Fusée : la navigation', epoque: 7, cache: true, cout: { donnees: 30000, alliages: 1500, savoir: 400000 }, effet: { multi: { donnees: 0.2 } }, texte: 'Les ordinateurs de bord. Données +20 %.' },
  capsule: { nom: '🚀 Fusée : la capsule', epoque: 7, cache: true, cout: { alliages: 3500, or: 40000 }, effet: { multiTout: 0.1 }, texte: 'Là où voyageront les astronautes. Toute la production +10 %.' },
  lancement: { nom: '🚀 Le lancement', epoque: 7, cache: true, requis: ['moteurs', 'reservoirs', 'navigation', 'capsule'], cout: { alliages: 8000, donnees: 60000, savoir: 1200000 }, effet: {}, texte: 'Après les 4 étages : le compte à rebours. La fusée décolle et une nouvelle ère commence.' },
  coupole: { nom: 'La Grande Coupole', epoque: 3, cache: true, cout: { pierre: 6000, oeuvres: 400, or: 1500 }, effet: { multiTout: 0.2 }, texte: 'Toute la production +20 %.' },
};
export const TRANCHES = 10;

// Caravanes (Moyen Âge)
export const CARAVANE = {
  cout: { nourriture: 60, bois: 40 }, duree: 90, orMin: 14, orMax: 26, chanceEpices: 0.3, epicesSavoir: 45,
};

// Expéditions maritimes (Renaissance, après la caravelle) : elles remplacent les caravanes.
export const EXPEDITIONS = {
  cout: { nourriture: 250, bois: 200 },
  routes: {
    cotiere: { nom: 'Route côtière', duree: 120, orMin: 45, orMax: 70, texte: 'Sûre : le navire revient toujours.' },
    large: { nom: 'Grand large', duree: 200, orMin: 130, orMax: 200, savoir: 200, oeuvres: 25, risque: 0.3, texte: 'Risquée : 3 chances sur 10 de perdre le navire, mais un butin bien plus riche.' },
  },
};

// Mécénat (Renaissance) : commander une œuvre, une à la fois, contre un bonus temporaire.
export const MECENAT = {
  portrait: { nom: 'Un portrait', icone: '🖼️', cout: { or: 150, oeuvres: 20 }, bonus: { res: 'savoir', multi: 0.4, secondes: 240 }, texte: 'Les savants viennent admirer le portrait du mécène.' },
  fresque: { nom: 'Une fresque', icone: '🎨', cout: { or: 250, oeuvres: 35 }, bonus: { res: 'tout', multi: 0.2, secondes: 180 }, texte: 'Toute la ville est fière de sa fresque.' },
  statue: { nom: 'Une statue', icone: '🗽', cout: { or: 200, pierre: 500, oeuvres: 30 }, bonus: { res: 'or', multi: 0.6, secondes: 240 }, texte: 'Les voyageurs affluent pour voir la statue.' },
};

// Jalons : tous ceux d'une époque débloquent le Grand Bond.
// Types : habitants, batiment, metier, invention, stock (quantité à un instant), cumul (total produit),
// chantier, caravanes (nombre revenues), expeditions (navires revenus).
export const JALONS = [
  { epoque: 0, nom: 'Une petite tribu', type: 'habitants', n: 6 },
  { epoque: 0, nom: 'Le feu ne s\'éteint jamais', type: 'metier', id: 'gardien', n: 1 },
  { epoque: 0, nom: 'Les premières histoires', type: 'invention', id: 'contes' },
  { epoque: 0, nom: 'Un vrai campement', type: 'batiment', id: 'hutte', n: 6 },
  { epoque: 0, nom: 'Des réserves pour l\'hiver', type: 'stock', res: 'nourriture', n: 120 },
  { epoque: 0, nom: 'Les premiers champs', type: 'invention', id: 'agriculture' },

  { epoque: 1, nom: 'Une cité', type: 'habitants', n: 35 },
  { epoque: 1, nom: 'Les premiers écrits', type: 'invention', id: 'ecriture' },
  { epoque: 1, nom: 'L\'âge du bronze', type: 'cumul', res: 'bronze', n: 200 },
  { epoque: 1, nom: 'Des rues de briques', type: 'batiment', id: 'maison', n: 5 },
  { epoque: 1, nom: 'Une merveille', type: 'chantier', n: 1 },
  { epoque: 1, nom: 'Les savants', type: 'cumul', res: 'savoir', n: 6000 },
  { epoque: 1, nom: 'L\'amour de la sagesse', type: 'invention', id: 'philosophie' },

  { epoque: 2, nom: 'Un royaume', type: 'habitants', n: 70 },
  { epoque: 2, nom: 'L\'âge du fer', type: 'invention', id: 'fer' },
  { epoque: 2, nom: 'Des routes lointaines', type: 'caravanes', n: 6 },
  { epoque: 2, nom: 'Un trésor', type: 'cumul', res: 'or', n: 600 },
  { epoque: 2, nom: 'Le pain de tous', type: 'batiment', id: 'moulin', n: 3 },
  { epoque: 2, nom: 'Vers le ciel', type: 'chantier', id: 'cathedrale' },
  { epoque: 2, nom: 'Le savoir partagé', type: 'invention', id: 'universites' },

  { epoque: 3, nom: 'Une grande ville', type: 'habitants', n: 130 },
  { epoque: 3, nom: 'Les livres pour tous', type: 'invention', id: 'imprimerieInv' },
  { epoque: 3, nom: 'Un âge d\'or des arts', type: 'cumul', res: 'oeuvres', n: 1200 },
  { epoque: 3, nom: 'Des presses partout', type: 'batiment', id: 'imprimerie', n: 4 },
  { epoque: 3, nom: 'Vers des terres lointaines', type: 'expeditions', n: 12 },
  { epoque: 3, nom: 'La Grande Coupole', type: 'chantier', id: 'coupole' },
  { epoque: 3, nom: 'Regarder le ciel', type: 'invention', id: 'lunette' },

  { epoque: 4, nom: 'Une ville industrielle', type: 'habitants', n: 190 },
  { epoque: 4, nom: 'La force de la vapeur', type: 'invention', id: 'machineVapeur' },
  { epoque: 4, nom: 'Le pays noir', type: 'cumul', res: 'charbon', n: 40000 },
  { epoque: 4, nom: 'Des cheminées partout', type: 'batiment', id: 'usine', n: 6 },
  { epoque: 4, nom: 'Le train arrive', type: 'batiment', id: 'gare', n: 2 },
  { epoque: 4, nom: 'L\'Exposition universelle', type: 'chantier', id: 'exposition' },
  { epoque: 4, nom: 'Les nouvelles vont vite', type: 'invention', id: 'telegraphe' },

  { epoque: 5, nom: 'La fée électricité', type: 'invention', id: 'electricite' },
  { epoque: 5, nom: 'Une métropole', type: 'habitants', n: 280 },
  { epoque: 5, nom: 'Le réseau tient', type: 'courant', n: 30 },
  { epoque: 5, nom: 'Des savants partout', type: 'batiment', id: 'laboratoire', n: 3 },
  { epoque: 5, nom: 'Sur les ondes', type: 'invention', id: 'radio' },
  { epoque: 5, nom: 'Le Grand Barrage', type: 'chantier', id: 'grandBarrage' },

  { epoque: 6, nom: 'Le premier ordinateur', type: 'invention', id: 'ordinateur' },
  { epoque: 6, nom: 'Une mégapole', type: 'habitants', n: 420 },
  { epoque: 6, nom: 'Des montagnes de données', type: 'cumul', res: 'donnees', n: 20000 },
  { epoque: 6, nom: 'Le monde en ligne', type: 'invention', id: 'internet' },
  { epoque: 6, nom: 'Les machines travaillent seules', type: 'invention', id: 'automatisation' },
  { epoque: 6, nom: 'Le Réseau mondial', type: 'chantier', id: 'reseauMondial' },

  { epoque: 7, nom: 'Premier satellite', type: 'invention', id: 'satellites' },
  { epoque: 7, nom: 'Une ville dans le ciel', type: 'habitants', n: 600 },
  { epoque: 7, nom: 'Les moteurs', type: 'chantier', id: 'moteurs' },
  { epoque: 7, nom: 'Les réservoirs', type: 'chantier', id: 'reservoirs' },
  { epoque: 7, nom: 'La navigation', type: 'chantier', id: 'navigation' },
  { epoque: 7, nom: 'La capsule', type: 'chantier', id: 'capsule' },
  { epoque: 7, nom: 'Décollage !', type: 'chantier', id: 'lancement' },
];

// Les Reliques : après le lancement de la fusée, on recommence une nouvelle ère avec des bonus permanents.
export const RELIQUES = { base: 3, parCentHabitants: 1, bonus: 0.05 }; // +5 % de toute la production par Relique

// Variantes de partie, au choix au début de chaque nouvelle ère. Les plus dures rapportent des Reliques en plus
// au prochain lancement de fusée.
export const VARIANTES = {
  classique: { nom: 'Classique', icone: '🔥', effet: {}, reliques: 0, texte: 'La partie habituelle.' },
  marchands: { nom: 'Peuple marchand', icone: '🪙', effet: { multi: { or: 0.5 }, caravanes: 1 }, reliques: 0, texte: 'Or +50 % et une caravane de plus à la fois. Plus facile.' },
  aride: { nom: 'Terre aride', icone: '🏜️', effet: { multi: { nourriture: -0.3, savoir: 0.2 } }, reliques: 1, texte: 'Nourriture −30 %, mais savoir +20 %. +1 Relique au lancement.' },
  hiver: { nom: 'Long hiver', icone: '❄️', effet: { feu: 2, multi: { bois: 0.25 } }, reliques: 1, texte: 'Le feu s\'éteint deux fois plus vite, bois +25 %. +1 Relique au lancement.' },
  savants: { nom: 'Peuple de savants', icone: '📚', effet: { multi: { savoir: 0.4 }, conso: 1.25 }, reliques: 1, texte: 'Savoir +40 %, mais les habitants mangent 25 % de plus. +1 Relique au lancement.' },
  epreuve: { nom: 'Grande épreuve', icone: '⚔️', effet: { multiTout: -0.2, feu: 1.5 }, reliques: 3, texte: 'Toute la production −20 % et feu plus fragile. +3 Reliques au lancement.' },
};

// Événements : de temps en temps, un choix à faire, ou un coup du sort (bonus ou malus) à encaisser.
export const EVENEMENTS = [
  {
    id: 'comete', icone: '☄️', epoque: 0, titre: 'Une comète traverse le ciel',
    texte: 'La tribu est fascinée par cette lumière qui file dans la nuit.',
    choix: [
      { texte: 'L\'observer toute la nuit', effet: { gain: { savoir: 15 } }, resultat: '+15 savoir : les anciens en tirent une légende.' },
      { texte: 'Y voir un signe : on fête !', effet: { gain: { nourriture: -15 }, bonusTemps: { res: 'tout', multi: 0.25, secondes: 120 } }, resultat: '−15 nourriture, mais tout le monde travaille 25 % plus vite pendant 2 minutes.' },
    ],
  },
  {
    id: 'voyageur', icone: '🧳', epoque: 0, titre: 'Un voyageur s\'approche du feu',
    texte: 'Il porte un sac de pierres taillées et a l\'air affamé.',
    choix: [
      { texte: 'Partager le repas', effet: { gain: { nourriture: -10, pierre: 25 } }, resultat: '−10 nourriture, +25 pierre.' },
      { texte: 'Lui demander de rester', effet: { habitants: 1 }, resultat: 'Il s\'installe avec vous : +1 habitant.' },
    ],
  },
  {
    id: 'crue', icone: '🌊', epoque: 1, titre: 'Le fleuve sort de son lit',
    texte: 'Les champs sont inondés, mais la terre sera plus fertile ensuite.',
    choix: [
      { texte: 'Sauver les récoltes', effet: { gain: { nourriture: -40, bois: -20 } }, resultat: '−40 nourriture et −20 bois, mais les réserves sont à l\'abri.' },
      { texte: 'Laisser faire la nature', effet: { bonusTemps: { res: 'nourriture', multi: 0.6, secondes: 240 } }, resultat: 'Nourriture +60 % pendant 4 minutes, une fois l\'eau retirée.' },
    ],
  },
  {
    id: 'philosophe', icone: '🏛️', epoque: 1, titre: 'Un débat enflammé sur la place',
    texte: 'Deux penseurs s\'affrontent devant la foule.',
    choix: [
      { texte: 'Écouter jusqu\'au bout', effet: { gain: { savoir: 60 } }, resultat: '+60 savoir.' },
      { texte: 'Organiser des jeux à la place', effet: { bonusTemps: { res: 'tout', multi: 0.2, secondes: 180 } }, resultat: 'Toute la production +20 % pendant 3 minutes.' },
    ],
  },
  {
    id: 'foire', icone: '🎪', epoque: 2, titre: 'Une grande foire s\'installe',
    texte: 'Marchands et jongleurs arrivent de tout le royaume.',
    choix: [
      { texte: 'Vendre nos surplus', effet: { gain: { nourriture: -80, or: 40 } }, resultat: '−80 nourriture, +40 or.' },
      { texte: 'Inviter les artisans à rester', effet: { habitants: 3 }, resultat: '+3 habitants.' },
    ],
  },
  {
    id: 'manuscrit', icone: '📜', epoque: 2, titre: 'Un manuscrit oublié',
    texte: 'Des moines découvrent un vieux texte au fond d\'une crypte.',
    choix: [
      { texte: 'Le recopier', effet: { gain: { savoir: 150 } }, resultat: '+150 savoir.' },
      { texte: 'Le vendre à un riche seigneur', effet: { gain: { or: 50 } }, resultat: '+50 or.' },
    ],
  },
  // Événements subis (sans choix) : l'effet s'applique tout de suite. Une « parade » (bâtiment ou métier)
  // réduit les malus de moitié.
  {
    id: 'cueillette', icone: '🫐', epoque: 0, titre: 'Une cueillette abondante',
    texte: 'Les buissons croulent sous les baies cette saison.',
    effet: { bonusTemps: { res: 'nourriture', multi: 0.3, secondes: 180 } },
  },
  {
    id: 'orage', icone: '⛈️', epoque: 0, titre: 'Un orage sur le camp',
    texte: 'La pluie a trempé une partie du bois entassé près des huttes.',
    effet: { perte: { bois: 0.25 } },
    parade: { metier: 'gardien', texte: 'Un gardien du feu fait sécher le bois : perte réduite de moitié.' },
  },
  {
    id: 'famine', icone: '🥀', epoque: 1, titre: 'La sécheresse frappe les champs',
    texte: 'Pas une goutte de pluie depuis des semaines : les récoltes sont maigres.',
    effet: { bonusTemps: { res: 'nourriture', multi: -0.2, secondes: 180 } },
    parade: { batiments: ['entrepot', 'halle'], texte: 'Les réserves d\'un entrepôt amortissent la disette : malus réduit de moitié.' },
  },
  {
    id: 'fete', icone: '🎉', epoque: 1, titre: 'La fête des moissons',
    texte: 'Musique, danses et banquets : toute la cité reprend des forces.',
    effet: { bonusTemps: { res: 'tout', multi: 0.15, secondes: 120 } },
  },
  {
    id: 'epidemie', icone: '🤒', epoque: 2, titre: 'Une épidémie se répand',
    texte: 'Une fièvre gagne les rues étroites du bourg. On évite de se rassembler.',
    effet: { pauseNaissances: 120 },
    parade: { metier: 'copiste', texte: 'Les moines soignent les malades : la pause dure deux fois moins longtemps.' },
  },
  {
    id: 'filon', icone: '⛏️', epoque: 2, titre: 'Un filon de fer découvert',
    texte: 'En creusant un puits, des paysans tombent sur une veine de minerai.',
    effet: { gain: { fer: 40 } },
  },
  // Renaissance
  {
    id: 'peintre', icone: '🧑‍🎨', epoque: 3, titre: 'Un jeune peintre frappe à la porte',
    texte: 'Il a du talent et cherche un atelier où travailler.',
    choix: [
      { texte: 'Lui offrir un atelier', effet: { gain: { or: -80, oeuvres: 40 } }, resultat: '−80 or, +40 œuvres : ses tableaux font sensation.' },
      { texte: 'Lui confier des apprentis', effet: { bonusTemps: { res: 'oeuvres', multi: 0.5, secondes: 240 } }, resultat: 'Œuvres +50 % pendant 4 minutes.' },
    ],
  },
  {
    id: 'plantes', icone: '🌽', epoque: 3, titre: 'Des plantes venues d\'ailleurs',
    texte: 'Des marins rapportent des graines inconnues : maïs, pomme de terre, tomate…',
    choix: [
      { texte: 'Les planter', effet: { bonusTemps: { res: 'nourriture', multi: 0.5, secondes: 240 } }, resultat: 'Nourriture +50 % pendant 4 minutes.' },
      { texte: 'Les étudier', effet: { gain: { savoir: 400 } }, resultat: '+400 savoir.' },
    ],
  },
  {
    id: 'incendie', icone: '🔥', epoque: 3, titre: 'Un incendie dans le quartier des ateliers',
    texte: 'Le feu prend dans une rue d\'artistes : toiles et statues partent en fumée.',
    effet: { perte: { oeuvres: 0.3 } },
    parade: { batiments: ['comptoir'], texte: 'Une partie des œuvres était à l\'abri dans un comptoir : perte réduite de moitié.' },
  },
  {
    id: 'heritage', icone: '💰', epoque: 3, titre: 'Un riche marchand lègue sa fortune',
    texte: 'Sans enfant, il laisse tout à la ville qui l\'a vu réussir.',
    effet: { gain: { or: 200 } },
  },
  // Révolution industrielle
  {
    id: 'greve', icone: '✊', epoque: 4, titre: 'Les ouvriers se mettent en grève',
    texte: 'Journées de 14 heures, salaires trop bas : les ouvriers arrêtent le travail.',
    choix: [
      { texte: 'Augmenter les salaires', effet: { gain: { or: -400 }, bonusTemps: { res: 'fer', multi: 0.3, secondes: 240 } }, resultat: '−400 or, mais les ouvriers reprennent avec ardeur : fer +30 % pendant 4 minutes.' },
      { texte: 'Attendre', effet: { bonusTemps: { res: 'fer', multi: -0.5, secondes: 180 } }, resultat: 'Fer −50 % pendant 3 minutes, le temps que la grève s\'essouffle.' },
    ],
  },
  {
    id: 'grisou', icone: '💥', epoque: 4, titre: 'Coup de grisou à la mine',
    texte: 'Un gaz explosif s\'enflamme au fond d\'une galerie.',
    effet: { perte: { charbon: 0.4 }, bonusTemps: { res: 'charbon', multi: -0.5, secondes: 120 } },
    parade: { batiments: ['ecole'], texte: 'Des ingénieurs formés à l\'école avaient installé une lampe de sûreté : dégâts réduits de moitié.' },
  },
  {
    id: 'cholera', icone: '🤒', epoque: 4, titre: 'Le choléra dans les quartiers ouvriers',
    texte: 'L\'eau sale des quartiers trop serrés répand la maladie.',
    effet: { pauseNaissances: 150 },
    parade: { batiments: ['parc'], texte: 'Les parcs et l\'air plus sain limitent la maladie : la pause dure deux fois moins longtemps.' },
  },
  {
    id: 'brevet', icone: '💡', epoque: 4, titre: 'Un inventeur dépose un brevet',
    texte: 'Une machine plus économe en charbon : on se l\'arrache.',
    effet: { gain: { savoir: 1500, charbon: 150 } },
  },
  // Ère électrique
  { id: 'panne', icone: '🔌', epoque: 5, titre: 'Panne générale', texte: 'Un orage abat des lignes électriques : la ville est plongée dans le noir.',
    effet: { bonusTemps: { res: 'tout', multi: -0.3, secondes: 120 } },
    parade: { batiments: ['barrage'], texte: 'Le barrage reprend le relais : la panne est deux fois moins grave.' } },
  { id: 'krach', icone: '📉', epoque: 5, titre: 'Krach à la Bourse', texte: 'Les cours s\'effondrent : les banques ferment, les usines licencient.',
    choix: [
      { texte: 'Lancer de grands travaux', effet: { gain: { or: -3000 }, bonusTemps: { res: 'tout', multi: 0.2, secondes: 240 } }, resultat: '−3 000 or, mais tout le monde a du travail : production +20 % pendant 4 minutes.' },
      { texte: 'Attendre que ça passe', effet: { bonusTemps: { res: 'or', multi: -0.5, secondes: 300 } }, resultat: 'Or −50 % pendant 5 minutes.' },
    ] },
  { id: 'grippe', icone: '🤧', epoque: 5, titre: 'Une grippe redoutable', texte: 'Une épidémie de grippe fait le tour du monde.',
    effet: { pauseNaissances: 180 },
    parade: { batiments: ['laboratoire'], texte: 'Les laboratoires aident à soigner : la pause dure deux fois moins longtemps.' } },
  { id: 'expoElec', icone: '💡', epoque: 5, titre: "Une exposition d'électricité", texte: 'Tout le monde vient admirer les ampoules, les moteurs et les téléphones.',
    effet: { gain: { savoir: 8000, or: 2000 } } },
  // Ère numérique
  { id: 'an2000', icone: '📅', epoque: 6, titre: 'Le bogue de l\'an 2000', texte: 'Les vieux programmes risquent de confondre 2000 avec 1900.',
    choix: [
      { texte: 'Tout vérifier', effet: { gain: { donnees: -300, savoir: 20000 } }, resultat: '−300 données, mais les programmes sont réparés et on apprend beaucoup : +20 000 savoir.' },
      { texte: 'Croiser les doigts', effet: { bonusTemps: { res: 'donnees', multi: -0.5, secondes: 180 } }, resultat: 'Quelques pannes : données −50 % pendant 3 minutes.' },
    ] },
  { id: 'virus', icone: '🦠', epoque: 6, titre: 'Un virus informatique', texte: 'Un programme malveillant se répand d\'ordinateur en ordinateur.',
    effet: { perte: { donnees: 0.4 } },
    parade: { metier: 'technicien', texte: 'Les techniciens avaient fait des sauvegardes : perte réduite de moitié.' } },
  { id: 'startup', icone: '🚀', epoque: 6, titre: 'Une jeune pousse', texte: 'Deux amis lancent une entreprise dans un garage. Elle grandit à toute vitesse.',
    effet: { gain: { or: 15000, donnees: 500 } } },
  { id: 'blackout', icone: '🌑', epoque: 6, titre: 'Coupure géante', texte: 'Une surcharge fait tomber le réseau électrique de toute une région.',
    effet: { bonusTemps: { res: 'tout', multi: -0.3, secondes: 120 } },
    parade: { batiments: ['solaire'], texte: 'Les champs solaires tiennent bon : la coupure est deux fois moins grave.' } },
  // Ère spatiale
  { id: 'meteorite', icone: '☄️', epoque: 7, titre: 'Une pluie de micrométéorites', texte: 'Des grains de poussière filent à toute allure et abîment les panneaux.',
    effet: { perte: { alliages: 0.3 } },
    parade: { batiments: ['observatoireSpatial'], texte: 'L\'observatoire les avait vues venir : perte réduite de moitié.' } },
  { id: 'eclipse', icone: '🌘', epoque: 7, titre: 'Une éclipse de Soleil', texte: 'La Lune passe devant le Soleil : un moment rare pour les savants.',
    effet: { gain: { savoir: 60000 } } },
  { id: 'tempeteSolaire', icone: '🌞', epoque: 7, titre: 'Une tempête solaire', texte: 'Le Soleil projette des particules qui perturbent les satellites.',
    choix: [
      { texte: 'Mettre les satellites à l\'abri', effet: { bonusTemps: { res: 'donnees', multi: -0.4, secondes: 120 } }, resultat: 'Données −40 % pendant 2 minutes, mais rien de cassé.' },
      { texte: 'Continuer les mesures', effet: { gain: { alliages: -300, savoir: 80000 } }, resultat: '−300 alliages (un satellite abîmé), +80 000 savoir.' },
    ] },
  { id: 'eau', icone: '💧', epoque: 7, titre: 'De la glace sur la Lune', texte: 'Les sondes confirment de la glace d\'eau au fond de cratères toujours à l\'ombre.',
    effet: { gain: { donnees: 3000 }, bonusTemps: { res: 'alliages', multi: 0.3, secondes: 240 } } },
];
export const EVENEMENT_INTERVALLE = [240, 420]; // secondes entre deux événements
