// Fiches d'histoire de L'Atelier des époques : de courts textes, vrais et simples, qui apparaissent au fil de la
// partie (passage d'époque, premier bâtiment, invention, événement). Textes seulement, rédigés par le studio ;
// faits vérifiés sur Wikipédia, dates arrondies et prudentes.
// Clés : « epoque:<n> », « batiment:<id> », « invention:<id> », « evenement:<id> ».

export const FICHES = {
  // ------------------------------------------------------------------ Époques
  'epoque:0': {
    titre: 'La Préhistoire',
    texte: 'La Préhistoire est l\'immense période qui précède l\'écriture : plus de deux millions d\'années pour le genre humain. Les humains vivent de chasse, de pêche et de cueillette, en petits groupes qui se déplacent. La maîtrise du feu, il y a plusieurs centaines de milliers d\'années, change tout : chaleur, protection, cuisson des aliments.',
  },
  'epoque:1': {
    titre: 'L\'Antiquité',
    texte: 'L\'Antiquité commence avec l\'invention de l\'écriture, vers 3300 avant notre ère en Mésopotamie, et se termine en Occident avec la chute de l\'Empire romain d\'Occident, en 476. C\'est le temps des premières cités, des grands empires (Égypte, Perse, Grèce, Rome, Chine) et des monuments géants. Le bronze, puis le fer, remplacent la pierre.',
  },
  'epoque:2': {
    titre: 'Le Moyen Âge',
    texte: 'Le Moyen Âge dure environ mille ans, de 476 à la fin du XVe siècle. En Europe, la plupart des gens sont des paysans qui cultivent la terre d\'un seigneur. Moulins, charrue lourde et nouvelles façons de cultiver augmentent les récoltes ; les villes et le commerce renaissent, les cathédrales et les premières universités apparaissent.',
  },

  // ------------------------------------------------------------------ Bâtiments
  'batiment:hutte': {
    titre: 'Les premières maisons',
    texte: 'Les premières habitations étaient des huttes de branches, de peaux ou même d\'os, autour d\'un foyer. En Ukraine, à Mejyritch, on a retrouvé des huttes vieilles d\'environ 18 000 ans, construites avec des os de mammouths.',
  },
  'batiment:remise': {
    titre: 'Mettre à l\'abri',
    texte: 'Avant les poteries, on gardait ses réserves dans des fosses creusées dans le sol, des paniers ou des sacs en peau. Avoir des provisions permettait de passer l\'hiver ou la saison sèche.',
  },
  'batiment:grenier': {
    titre: 'Les plus vieux greniers',
    texte: 'À Dhra\', en Jordanie, des archéologues ont découvert des greniers vieux d\'environ 11 000 ans. Ils sont plus anciens que les premières plantes vraiment cultivées : on stockait déjà des céréales sauvages.',
  },
  'batiment:pierreGravee': {
    titre: 'Des signes avant l\'écriture',
    texte: 'Bien avant l\'écriture, les humains gravaient des signes sur la pierre et l\'os. En Afrique du Sud, dans la grotte de Blombos, des morceaux d\'ocre gravés de lignes croisées ont plus de 70 000 ans.',
  },
  'batiment:champ': {
    titre: 'Les premiers champs',
    texte: 'Les premiers champs de blé et d\'orge apparaissent il y a environ 11 000 ans dans le Croissant fertile (actuels Irak, Syrie, Turquie, Israël, Jordanie…). Cultiver la terre oblige à rester au même endroit : les villages deviennent permanents.',
  },
  'batiment:maison': {
    titre: 'Les maisons en briques',
    texte: 'Les briques de terre, d\'abord séchées au soleil puis cuites au four, sont parmi les plus anciens matériaux de construction. La Mésopotamie et la vallée de l\'Indus en ont bâti des villes entières.',
  },
  'batiment:entrepot': {
    titre: 'Les entrepôts de Rome',
    texte: 'À Ostie, le port de Rome, d\'immenses entrepôts appelés horrea gardaient le blé venu d\'Égypte et d\'Afrique du Nord. Ce blé nourrissait le million d\'habitants de la capitale.',
  },
  'batiment:bibliotheque': {
    titre: 'La bibliothèque d\'Alexandrie',
    texte: 'Fondée au IIIe siècle avant notre ère en Égypte, la bibliothèque d\'Alexandrie voulait réunir tous les livres du monde connu. Elle conservait sans doute des dizaines de milliers de rouleaux de papyrus.',
  },
  'batiment:champIrrigue': {
    titre: 'Le chadouf',
    texte: 'En Égypte, les paysans creusaient des canaux depuis le Nil et utilisaient le chadouf, un long balancier muni d\'un seau, pour monter l\'eau jusqu\'aux champs. Cet outil est encore utilisé par endroits.',
  },
  'batiment:maisonPierre': {
    titre: 'Pierre, bois et torchis',
    texte: 'Au Moyen Âge, la pierre coûte cher : elle est surtout réservée aux châteaux, aux églises et aux maisons des riches. La plupart des maisons sont en bois et en torchis, un mélange de terre et de paille.',
  },
  'batiment:moulin': {
    titre: 'L\'âge des moulins',
    texte: 'Le moulin à eau était connu dès l\'Antiquité, mais il se répand partout au Moyen Âge. En 1086, le Domesday Book, grand recensement de l\'Angleterre, compte déjà plus de 5 600 moulins.',
  },
  'batiment:halle': {
    titre: 'Les halles',
    texte: 'Les halles sont de grands bâtiments couverts où se tient le marché, à l\'abri de la pluie. Certaines halles en charpente de bois, vieilles de plusieurs siècles, existent toujours dans des villages de France.',
  },
  'batiment:scriptorium': {
    titre: 'Le scriptorium',
    texte: 'Le scriptorium est la salle d\'un monastère où les moines recopient les livres à la main, sur du parchemin fait de peau d\'animal. Copier un grand livre pouvait demander des mois, parfois des années.',
  },
  'batiment:relais': {
    titre: 'Les caravansérails',
    texte: 'Sur les routes de la soie, les caravanes s\'arrêtaient dans des caravansérails : des auberges fortifiées, autour d\'une cour, où bêtes et marchands passaient la nuit en sécurité.',
  },

  // ------------------------------------------------------------------ Inventions : Préhistoire
  'invention:outils': {
    titre: 'Les premiers outils',
    texte: 'Les plus anciens outils de pierre connus, trouvés à Lomekwi, au Kenya, ont environ 3,3 millions d\'années. Une pierre frappée contre une autre donne un bord tranchant, parfait pour couper.',
  },
  'invention:foyer': {
    titre: 'Le foyer',
    texte: 'Entourer le feu de pierres le protège du vent et garde la chaleur. Le feu permet aussi de cuire les aliments, plus faciles à digérer, et d\'éloigner les animaux sauvages la nuit.',
  },
  'invention:paniers': {
    titre: 'La vannerie',
    texte: 'Tresser des fibres végétales pour faire des paniers est un savoir très ancien. Mais les paniers pourrissent et laissent peu de traces : on retrouve parfois seulement leur empreinte dans l\'argile.',
  },
  'invention:contes': {
    titre: 'La parole des anciens',
    texte: 'Avant l\'écriture, tout le savoir passait par la parole : chants, contes, récits des anciens. Cette transmission orale a permis de garder des connaissances pendant des générations.',
  },
  'invention:lances': {
    titre: 'Les lances de Schöningen',
    texte: 'En Allemagne, à Schöningen, on a retrouvé des lances en bois vieilles d\'environ 200 000 ans (d\'après une datation de 2025). Elles montrent que les chasseurs de cette époque savaient déjà chasser de grands animaux.',
  },
  'invention:haches': {
    titre: 'La hache polie',
    texte: 'Au Néolithique, on polit les haches de pierre en les frottant longuement sur une roche dure. Plus solides, elles servent à abattre les arbres pour dégager de la place pour les champs.',
  },
  'invention:peintures': {
    titre: 'La grotte Chauvet',
    texte: 'Les peintures de la grotte Chauvet, en Ardèche, ont environ 36 000 ans. Chevaux, lions et rhinocéros y sont dessinés au charbon et à l\'ocre, à la lueur des torches.',
  },
  'invention:peaux': {
    titre: 'Coudre pour avoir chaud',
    texte: 'Pour supporter le froid des périodes glaciaires, les humains cousaient des vêtements de peau. On a retrouvé des aiguilles en os, avec un chas, vieilles de plusieurs dizaines de milliers d\'années.',
  },
  'invention:agriculture': {
    titre: 'La naissance de l\'agriculture',
    texte: 'L\'agriculture naît il y a environ 11 000 ans au Proche-Orient, puis, sans lien, en Chine, en Amérique et ailleurs. Blé, orge, riz, maïs : chaque région domestique ses propres plantes.',
  },

  // ------------------------------------------------------------------ Inventions : Antiquité
  'invention:ecriture': {
    titre: 'L\'écriture',
    texte: 'Les premières écritures, en Mésopotamie vers 3300 avant notre ère, servaient surtout à compter des sacs de grain et des têtes de bétail. On écrivait avec un roseau taillé sur des tablettes d\'argile : c\'est l\'écriture cunéiforme.',
  },
  'invention:bronze': {
    titre: 'Le bronze',
    texte: 'Le bronze est un mélange de cuivre et d\'étain, plus dur que le cuivre seul. L\'étain étant rare, il fallait le faire venir de loin : le bronze a fait grandir le commerce entre régions éloignées.',
  },
  'invention:briques': {
    titre: 'Les briques cuites',
    texte: 'Cuites au four, les briques résistent à l\'eau. Elles ont permis de bâtir des villes comme Mohenjo-daro, dans la vallée de l\'Indus (actuel Pakistan), il y a plus de 4 000 ans.',
  },
  'invention:lampes': {
    titre: 'Les lampes à huile',
    texte: 'Les lampes à huile, en terre cuite, brûlaient de l\'huile d\'olive grâce à une mèche. Les Romains en fabriquaient en immenses quantités, souvent décorées de scènes de la vie quotidienne.',
  },
  'invention:roue': {
    titre: 'La roue',
    texte: 'Le tour du potier apparaît en Mésopotamie, puis, il y a environ 5 500 ans, la roue des chariots, en Mésopotamie et en Europe. Les premières roues de chariot étaient pleines, taillées dans des planches.',
  },
  'invention:mathematiques': {
    titre: 'Compter par 60',
    texte: 'Les Babyloniens comptaient en base 60 : c\'est pour cela qu\'une heure compte 60 minutes et un cercle 360 degrés. Ils savaient déjà résoudre des problèmes de géométrie et suivre le mouvement des astres.',
  },
  'invention:irrigation': {
    titre: 'L\'irrigation',
    texte: 'Irriguer, c\'est amener l\'eau jusqu\'aux champs. En Mésopotamie, entre le Tigre et l\'Euphrate, un réseau de canaux permettait de cultiver une terre où il pleut très peu.',
  },
  'invention:lois': {
    titre: 'Le Code de Hammurabi',
    texte: 'Le Code de Hammurabi, roi de Babylone vers 1750 avant notre ère, est l\'un des plus anciens recueils de lois connus. Il est gravé sur une grande stèle de pierre, aujourd\'hui au musée du Louvre.',
  },
  'invention:architecture': {
    titre: 'Bâtir pour l\'éternité',
    texte: 'Les bâtisseurs de l\'Antiquité ont élevé des monuments encore debout : pyramides d\'Égypte, Parthénon d\'Athènes, Colisée de Rome. Les Romains utilisaient un béton si solide que certains de leurs ports tiennent encore.',
  },
  'invention:philosophie': {
    titre: 'L\'amour de la sagesse',
    texte: '« Philosophie » vient du grec et veut dire « amour de la sagesse ». À Athènes, aux Ve et IVe siècles avant notre ère, Socrate, Platon et Aristote posent des questions qu\'on se pose encore : qu\'est-ce que la justice ? le bonheur ?',
  },

  // ------------------------------------------------------------------ Inventions : Moyen Âge
  'invention:fer': {
    titre: 'Le fer',
    texte: 'Le fer est bien plus abondant que le cuivre et l\'étain, mais il faut un feu très chaud pour l\'extraire du minerai. Une fois maîtrisé, il donne des outils solides et bon marché.',
  },
  'invention:moulinEau': {
    titre: 'La force de la rivière',
    texte: 'Dans un moulin à eau, la rivière fait tourner une roue qui entraîne les meules : il fait le travail de dizaines de personnes. On s\'en sert pour moudre le grain, mais aussi pour forger le fer ou fouler le drap.',
  },
  'invention:monnaie': {
    titre: 'Les premières pièces',
    texte: 'Les premières pièces de monnaie connues ont été frappées en Lydie, dans l\'actuelle Turquie, vers le VIIe siècle avant notre ère, dans un mélange naturel d\'or et d\'argent appelé électrum.',
  },
  'invention:routes': {
    titre: 'Les routes de la soie',
    texte: 'Les routes de la soie reliaient la Chine à la Méditerranée. On y échangeait soie, épices, papier et pierres précieuses, mais aussi des idées, des religions… et des maladies.',
  },
  'invention:charrue': {
    titre: 'La charrue lourde',
    texte: 'La charrue lourde, avec son soc en fer, tirée par des bœufs ou des chevaux, retourne profondément la terre. Elle permet de cultiver les sols lourds et humides du nord de l\'Europe.',
  },
  'invention:assolement': {
    titre: 'L\'assolement triennal',
    texte: 'Les terres sont divisées en trois parts : céréales d\'hiver, céréales de printemps et repos (la jachère), qui tournent chaque année. Le sol s\'épuise moins et les récoltes augmentent.',
  },
  'invention:monasteres': {
    titre: 'Les monastères',
    texte: 'Un monastère est une communauté de moines qui vivent selon une règle, comme celle de saint Benoît. Les moines défrichent des terres, accueillent les voyageurs et conservent les livres anciens.',
  },
  'invention:boussole': {
    titre: 'La boussole',
    texte: 'La boussole, une aiguille aimantée qui indique le nord, a été inventée en Chine. Les marins s\'en servent à partir du XIe ou du XIIe siècle, puis elle arrive en Europe.',
  },
  'invention:voutes': {
    titre: 'L\'art gothique',
    texte: 'La croisée d\'ogives et les arcs-boutants permettent de bâtir des églises très hautes, aux murs percés de grands vitraux. La basilique de Saint-Denis, rebâtie vers 1140, est souvent présentée comme la première église gothique.',
  },
  'invention:universites': {
    titre: 'Les premières universités',
    texte: 'Les premières universités d\'Europe naissent à partir de la fin du XIe siècle : Bologne d\'abord, puis Paris et Oxford. On y étudie en latin la théologie, le droit, la médecine et les « arts ».',
  },

  // ------------------------------------------------------------------ Événements
  'evenement:comete': {
    titre: 'Les comètes',
    texte: 'Une comète est une boule de glace et de poussière. La comète de Halley revient tous les 76 ans environ ; elle est même brodée sur la tapisserie de Bayeux, pour son passage de 1066.',
  },
  'evenement:voyageur': {
    titre: 'Des échanges très anciens',
    texte: 'Dès la Préhistoire, des objets voyageaient très loin. L\'obsidienne, une pierre volcanique très tranchante, passait de main en main sur des centaines de kilomètres.',
  },
  'evenement:crue': {
    titre: 'La terre noire',
    texte: 'Chaque été, la crue du Nil déposait un limon noir très fertile. Les Égyptiens appelaient leur pays Kemet, « la terre noire ».',
  },
  'evenement:philosophe': {
    titre: 'L\'agora',
    texte: 'À Athènes, l\'agora était la grande place de la cité : on y faisait le marché, on y rendait la justice et on y débattait. Socrate y discutait avec tous ceux qu\'il croisait.',
  },
  'evenement:foire': {
    titre: 'Les foires de Champagne',
    texte: 'Au Moyen Âge, les foires de Champagne, à Troyes ou à Provins, attiraient des marchands de toute l\'Europe. On y échangeait draps, épices et monnaies de tous les pays.',
  },
  'evenement:manuscrit': {
    titre: 'Les palimpsestes',
    texte: 'Le parchemin coûtait cher : on grattait parfois un vieux texte pour écrire par-dessus. Ces manuscrits s\'appellent des palimpsestes ; aujourd\'hui, on arrive à y relire le texte effacé.',
  },
  'evenement:cueillette': {
    titre: 'Les cueilleurs',
    texte: 'Les chasseurs-cueilleurs connaissaient des centaines de plantes : baies, noix, racines, champignons. Ils savaient aussi lesquelles étaient dangereuses.',
  },
  'evenement:orage': {
    titre: 'Garder le feu',
    texte: 'Un bois humide brûle mal et fume beaucoup. Pour allumer un feu, on frottait deux morceaux de bois ou on frappait des pierres pour faire jaillir des étincelles.',
  },
  'evenement:famine': {
    titre: 'Tenir les mauvaises années',
    texte: 'Une sécheresse pouvait ruiner les récoltes d\'une région entière. Les réserves de grain des greniers et des entrepôts servaient justement à tenir pendant les mauvaises années.',
  },
  'evenement:fete': {
    titre: 'Les fêtes des moissons',
    texte: 'Partout dans le monde, la fin des moissons était célébrée par des repas, des chants et des danses, pour remercier la nature ou les dieux.',
  },
  'evenement:epidemie': {
    titre: 'La peste noire',
    texte: 'La peste noire, arrivée en Europe en 1347, a tué en quelques années entre un tiers et la moitié de la population européenne.',
  },
  'evenement:filon': {
    titre: 'Les mineurs',
    texte: 'Au Moyen Âge, les mineurs creusaient à la main, à la lueur des lampes. L\'eau qui envahissait les galeries était l\'un de leurs plus grands dangers.',
  },

  // ------------------------------------------------------------------ Renaissance
  'epoque:3': {
    titre: 'La Renaissance',
    texte: 'La Renaissance commence en Italie au XIVe siècle et gagne l\'Europe aux XVe et XVIe siècles. On redécouvre les textes de l\'Antiquité, les artistes inventent de nouvelles façons de peindre et de sculpter, l\'imprimerie diffuse les livres et les navigateurs européens traversent les océans.',
  },
  'batiment:maisonBourgeoise': {
    titre: 'Les maisons des marchands',
    texte: 'Enrichis par le commerce, les marchands et les banquiers se font bâtir de grandes maisons en ville, parfois de vrais palais, comme ceux des Médicis à Florence.',
  },
  'batiment:comptoir': {
    titre: 'Les comptoirs',
    texte: 'Un comptoir est un établissement de commerce installé loin de chez soi, souvent dans un port. Les marchands italiens, puis portugais et hollandais, en ont ouvert tout autour du monde.',
  },
  'batiment:imprimerie': {
    titre: 'L\'atelier d\'imprimerie',
    texte: 'Dans un atelier d\'imprimerie, on assemble des lettres en métal, on les encre et on les presse sur le papier. Une presse pouvait imprimer des centaines de feuilles par jour, bien plus qu\'un copiste.',
  },
  'batiment:domaine': {
    titre: 'Les grands domaines',
    texte: 'À la Renaissance, de grands propriétaires améliorent leurs terres : drainage, nouvelles cultures, élevage. Certains écrivent même des livres pour enseigner l\'agriculture.',
  },
  'batiment:port': {
    titre: 'Les grands ports',
    texte: 'Venise, Gênes, Lisbonne, Séville puis Anvers deviennent de grands ports où arrivent épices, soie, sucre et métaux précieux venus de très loin.',
  },
  'invention:perspective': {
    titre: 'La perspective',
    texte: 'Au début du XVe siècle, à Florence, l\'architecte Brunelleschi met au point la perspective : une méthode pour dessiner l\'espace en profondeur, comme l\'œil le voit. Les peintres l\'adoptent très vite.',
  },
  'invention:imprimerieInv': {
    titre: 'Gutenberg',
    texte: 'Vers 1450, à Mayence, Gutenberg imprime avec des caractères mobiles en métal. Sa Bible, imprimée vers 1455, est l\'un des premiers grands livres imprimés en Europe. En Asie, on imprimait déjà depuis des siècles.',
  },
  'invention:banque': {
    titre: 'Les banquiers',
    texte: 'Les banquiers italiens, comme les Médicis de Florence, prêtent de l\'argent aux marchands, aux princes et même aux papes. Le mot « banque » vient de l\'italien banca, le banc où l\'on changeait les monnaies.',
  },
  'invention:mecenat': {
    titre: 'Le mécénat',
    texte: 'Un mécène est une personne riche qui paie des artistes pour créer. Laurent de Médicis, à Florence, a soutenu de nombreux artistes. Le mot vient de Mécène, un ami de l\'empereur romain Auguste.',
  },
  'invention:caravelle': {
    titre: 'La caravelle',
    texte: 'La caravelle est un navire léger et rapide, capable de naviguer contre le vent. Les Portugais longent l\'Afrique sur des caravelles, et deux des trois navires de Christophe Colomb, en 1492, en sont : la Niña et la Pinta.',
  },
  'invention:nouvellesCultures': {
    titre: 'Des plantes venues d\'Amérique',
    texte: 'Après 1492, maïs, pomme de terre, tomate, haricot et cacao arrivent d\'Amérique en Europe. Il faudra du temps pour que la pomme de terre soit vraiment adoptée, mais elle finira par nourrir des millions de gens.',
  },
  'invention:humanisme': {
    titre: 'L\'humanisme',
    texte: 'Les humanistes, comme Érasme, étudient les textes grecs et latins et placent l\'être humain au centre de leur réflexion. Ils pensent que l\'éducation peut rendre les gens meilleurs.',
  },
  'invention:anatomie': {
    titre: 'L\'anatomie',
    texte: 'En 1543, le médecin André Vésale publie un grand livre d\'anatomie illustré, fondé sur l\'observation du corps humain. Léonard de Vinci, lui, a rempli des carnets de dessins du corps.',
  },
  'invention:lunette': {
    titre: 'La lunette de Galilée',
    texte: 'En 1609 et 1610, Galilée tourne sa lunette vers le ciel : il découvre les montagnes de la Lune et quatre satellites de Jupiter. Ses observations soutiennent l\'idée que la Terre tourne autour du Soleil.',
  },
  'evenement:peintre': {
    titre: 'Les ateliers d\'artistes',
    texte: 'À la Renaissance, un jeune artiste apprenait dans l\'atelier d\'un maître. Léonard de Vinci a ainsi été l\'apprenti du peintre et sculpteur Verrocchio, à Florence.',
  },
  'evenement:plantes': {
    titre: 'Les échanges entre continents',
    texte: 'Les voyages entre l\'Europe et l\'Amérique ont fait passer des plantes, des animaux, mais aussi des maladies d\'un continent à l\'autre. On appelle cela l\'échange colombien.',
  },
  'evenement:incendie': {
    titre: 'Le feu dans les villes',
    texte: 'Dans les villes aux maisons serrées, souvent en bois, un incendie pouvait détruire des quartiers entiers. Les œuvres d\'art aussi en étaient victimes.',
  },
  'evenement:heritage': {
    titre: 'Les fortunes de la Renaissance',
    texte: 'Certaines familles de marchands et de banquiers, comme les Fugger en Allemagne, étaient plus riches que des rois. Jakob Fugger a même fait construire des logements pour les pauvres à Augsbourg, qui existent encore.',
  },

  // ------------------------------------------------------------------ Révolution industrielle
  'epoque:4': {
    titre: 'La Révolution industrielle',
    texte: 'Elle commence en Grande-Bretagne vers 1760, puis gagne l\'Europe et l\'Amérique au XIXe siècle. Les machines, mues par la vapeur et le charbon, remplacent peu à peu le travail à la main. Les usines attirent les paysans vers les villes, qui grandissent très vite.',
  },
  'batiment:immeubleOuvrier': {
    titre: 'Les quartiers ouvriers',
    texte: 'Pour loger les ouvriers venus des campagnes, on construit vite des rangées de logements serrés près des usines. Souvent humides et surpeuplés, ils manquent d\'eau propre, ce qui favorise les maladies.',
  },
  'batiment:docks': {
    titre: 'Les docks',
    texte: 'Les docks sont de grands bassins entourés d\'entrepôts, où les navires chargent et déchargent à l\'abri. Ceux de Londres, creusés au début du XIXe siècle, voyaient arriver des marchandises du monde entier.',
  },
  'batiment:ecole': {
    titre: 'L\'école pour tous',
    texte: 'Au XIXe siècle, de nombreux pays rendent l\'école obligatoire. En France, les lois Jules Ferry de 1881 et 1882 rendent l\'école primaire gratuite, obligatoire et laïque.',
  },
  'batiment:fermeMecanisee': {
    titre: 'Les machines agricoles',
    texte: 'Au XIXe siècle apparaissent les moissonneuses tirées par des chevaux, puis les batteuses à vapeur. Moins de paysans suffisent pour nourrir des villes de plus en plus grandes.',
  },
  'batiment:gare': {
    titre: 'Les gares',
    texte: 'Les gares deviennent de véritables palais de fer et de verre au cœur des villes. Le train permet de voyager en quelques heures là où il fallait des jours à cheval.',
  },
  'batiment:usine': {
    titre: 'Les usines',
    texte: 'Dans une usine, une seule machine à vapeur fait tourner, par des courroies, des dizaines de machines. Le travail y est long et dur : on travaillait souvent plus de 12 heures par jour, enfants compris.',
  },
  'batiment:parc': {
    titre: 'Les parcs publics',
    texte: 'Pour donner de l\'air aux habitants des villes enfumées, on crée de grands parcs publics au XIXe siècle : Central Park à New York, les Buttes-Chaumont à Paris…',
  },
  'invention:houille': {
    titre: 'Le charbon',
    texte: 'La houille, ou charbon de terre, brûle bien plus fort que le bois. Les mines descendent de plus en plus profond ; des régions entières, comme le Nord de la France ou la Ruhr en Allemagne, vivent du charbon.',
  },
  'invention:machineVapeur': {
    titre: 'La machine à vapeur',
    texte: 'Vers 1712, Thomas Newcomen construit une machine à vapeur pour pomper l\'eau des mines. James Watt l\'améliore beaucoup à partir de 1769 : elle consomme moins de charbon et peut faire tourner des machines.',
  },
  'invention:filature': {
    titre: 'La filature mécanique',
    texte: 'Le travail du coton est le premier à être mécanisé, en Angleterre, au XVIIIe siècle. Une seule machine à filer fait le travail de dizaines de fileuses à la main.',
  },
  'invention:cheminFer': {
    titre: 'Le chemin de fer',
    texte: 'En 1830, la ligne Liverpool-Manchester, en Angleterre, est l\'une des premières lignes de chemin de fer pour les voyageurs, avec des locomotives à vapeur. En quelques dizaines d\'années, les rails couvrent l\'Europe.',
  },
  'invention:urbanisme': {
    titre: 'Rebâtir les villes',
    texte: 'À Paris, sous le Second Empire, le préfet Haussmann fait percer de larges avenues, construire des égouts et des immeubles alignés. D\'autres grandes villes se transforment aussi.',
  },
  'invention:engrais': {
    titre: 'Les engrais',
    texte: 'Au XIXe siècle, on comprend mieux ce dont les plantes ont besoin pour pousser. On apporte au sol du guano (des fientes d\'oiseaux de mer) importé d\'Amérique du Sud, puis des engrais fabriqués en usine.',
  },
  'invention:ecoleInv': {
    titre: 'Apprendre à lire',
    texte: 'Au début du XIXe siècle, beaucoup d\'Européens ne savent ni lire ni écrire. Avec l\'école obligatoire, presque tous les enfants apprennent à lire, écrire et compter.',
  },
  'invention:vaccin': {
    titre: 'Le premier vaccin',
    texte: 'En 1796, le médecin anglais Edward Jenner protège un enfant de la variole grâce à la vaccine, une maladie des vaches. Le mot « vaccin » vient du latin vacca, la vache. Plus tard, Louis Pasteur met au point le vaccin contre la rage, en 1885.',
  },
  'invention:acier': {
    titre: 'L\'acier',
    texte: 'L\'acier est un fer contenant un peu de carbone, plus solide et plus souple. En 1856, le procédé Bessemer permet d\'en produire beaucoup et à bas prix : rails, ponts, navires et gratte-ciel en profiteront.',
  },
  'invention:telegraphe': {
    titre: 'Le télégraphe électrique',
    texte: 'Le télégraphe envoie des messages par un fil électrique, en code Morse. En 1844, Samuel Morse envoie un message entre Washington et Baltimore. En 1866, un câble sous l\'Atlantique relie l\'Europe à l\'Amérique.',
  },
  'evenement:greve': {
    titre: 'Les grèves',
    texte: 'Au XIXe siècle, les ouvriers s\'unissent pour réclamer de meilleurs salaires et des journées moins longues. En France, la grève n\'est plus interdite à partir de 1864 et les syndicats sont autorisés en 1884.',
  },
  'evenement:grisou': {
    titre: 'Le grisou',
    texte: 'Le grisou est un gaz qui se dégage du charbon et peut exploser au contact d\'une flamme. En 1815, Humphry Davy invente une lampe de sûreté pour les mineurs. En 1906, la catastrophe de Courrières, dans le Nord, a fait plus de 1 000 morts.',
  },
  'evenement:cholera': {
    titre: 'Le choléra et l\'eau propre',
    texte: 'Le choléra se transmet par l\'eau sale. En 1854, à Londres, le médecin John Snow montre qu\'une épidémie vient d\'une pompe à eau contaminée. Les villes construisent alors des égouts et des réseaux d\'eau potable.',
  },
  'evenement:brevet': {
    titre: 'Les brevets',
    texte: 'Un brevet protège une invention : pendant quelques années, seul l\'inventeur peut l\'exploiter. James Watt a déposé un célèbre brevet pour sa machine à vapeur en 1769.',
  },
};
