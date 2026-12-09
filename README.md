# L'Atelier des époques

Jeu incrémental du studio : faire grandir une civilisation du feu de camp jusqu'aux étoiles, invention après
invention. Solo, dans le navigateur, sur téléphone comme sur PC ; installable comme une appli et jouable hors
ligne.

**Jouer : <https://ceep3.github.io/atelier-des-epoques/>**

## Le jeu

- **Le camp** : on ramasse du bois, de la nourriture et de la pierre, et on entretient le feu. Sans feu, plus de
  naissances.
- **La tribu** : chaque habitant reçoit un métier (cueilleur, bûcheron, tailleur, gardien du feu, ancien…) et
  produit tout seul.
- **Bâtir** : huttes et maisons pour loger la tribu, remises, greniers et entrepôts pour stocker, champs et
  moulins pour nourrir. Chaque exemplaire coûte un peu plus cher. On peut bâtir par lots (×5, ×10, Max).
  Quand un bâtiment plus moderne est débloqué (la maison en briques après la hutte, l'entrepôt après la remise et
  le grenier…), l'ancien ne se construit plus : ceux déjà bâtis continuent de servir et s'**améliorent** contre un
  peu de la ressource de l'époque (bronze, puis fer).
- **Inventer** : un arbre d'inventions qui débloque métiers, bâtiments et bonus.
- **Les jalons** : chaque époque a ses objectifs ; tous réussis, ils ouvrent le **Grand Bond** vers l'époque
  suivante.
- **Projets** : grands chantiers en 10 tranches (Jardins en terrasses, Grand Phare, Cathédrale) et caravanes.
- **Événements** de temps en temps : un choix à faire (l'effet de chaque option est affiché avant de choisir), ou un
  coup du sort subi (bonne récolte, sécheresse, orage, épidémie…), avec sa parade. Les effets en cours restent
  affichés avec leur compte à rebours. Aucun événement pendant l'absence du joueur.
- **Fiches d'histoire** : au passage d'époque, au premier bâtiment de chaque sorte, à chaque invention et après un
  événement, une courte carte « Le saviez-vous ? » raconte l'histoire vraie qui l'inspire (sans mettre le jeu en
  pause ; désactivable dans les options). Toutes les fiches lues se retrouvent dans le **Carnet d'histoire**
  (onglet Jalons). Textes dans `jeu/histoire.js`.
- **Hors ligne** : la production continue pendant l'absence (8 heures au maximum).

Époques jouables : Préhistoire, Antiquité, Moyen Âge et **Renaissance** (œuvres d'art 🎨, artistes, imprimeurs,
navigateurs, mécénat, expéditions maritimes côtières ou au grand large, Grande Coupole) et **Révolution industrielle**
(charbon ⚫, usines à vapeur arrêtées si le charbon manque, fumées qui ralentissent les naissances, parcs, gares,
Exposition universelle), **Ère électrique** (réseau ⚡ : si les centrales ne couvrent pas la consommation,
coupures et production ralentie ; barrages, laboratoires, radio), **Ère numérique** (données 💾, automate qui donne un
métier aux nouveaux habitants, 12 h hors ligne avec le « nuage », Réseau mondial) et **Ère spatiale** (alliages 🛰️,
fusée en 5 étages). Après le lancement, une **nouvelle ère** recommence au feu de camp avec des **Reliques** :
+5 % de toute la production chacune, pour toujours (3 Reliques, +1 par centaine d'habitants).
  Chaque nouvelle ère se joue dans une **variante** au choix : Classique, Peuple marchand (plus facile), Terre aride,
  Long hiver, Peuple de savants (+1 Relique au lancement) ou Grande épreuve (+3 Reliques).

## Technique

- `jeu/` : le jeu, en HTML, CSS et JavaScript sans dépendance ni étape de construction (publié tel quel).
  - `donnees.js` : **tout l'équilibrage** (ressources, métiers, bâtiments, inventions, jalons, chantiers,
    caravanes, événements).
  - `moteur.js` : les règles, sans affichage. `ui.js` : l'interface. `panorama.js` : le pixel art.
    `son.js` : les sons synthétisés (coupés par défaut).
  - `sw.js` et `manifest.webmanifest` : appli installable et hors ligne. **Changer `VERSION` dans `sw.js` à
    chaque mise à jour.**
- Sauvegarde dans le navigateur (`localStorage`), toutes les 10 secondes et à la fermeture, avec un code
  d'export et d'import dans les options pour changer d'appareil.
- Publication sur GitHub Pages par `.github/workflows/pages.yml` à chaque mise à jour de `main`.

## Outils (Node 20+)

```bash
npm test                      # tests du moteur
npm run sim                   # partie complète par un joueur robot : temps par époque
VARIANTE=hiver npm run sim    # même chose dans une variante
node outils/simulation.mjs --verbeux            # détail jalon par jalon
node outils/simulation.mjs --arret 50 --sortie partie.json   # sauvegarde d'une partie avancée
```

Repères actuels (joueur robot très efficace) : Préhistoire ≈ 11 min, Antiquité ≈ 23 min, Moyen Âge ≈ 24 min, Renaissance ≈ 25 min, Révolution industrielle ≈ 30 min, Ère électrique ≈ 21 min, Ère numérique ≈ 38 min,
Ère spatiale ≈ 20 min (lancement de la fusée vers 3 h 13 de jeu).
Un vrai joueur met nettement plus longtemps.
