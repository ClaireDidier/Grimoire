# Base de Données : Personnages de Disney Dreamlight Valley (VF)

Ce document est structuré sous forme de **tables relationnelles normalisées en Markdown** afin de faciliter l'extraction et l'importation directe dans ta base de données (SQL, NoSQL, JSON, CSV).

---

## 1. Table `extensions` (Référentiel des contenus)

| id_extension | nom_extension | type |
| :--- | :--- | :--- |
| `BASE` | Jeu de base (Dreamlight Valley) | Jeu principal |
| `DLC_1` | A Rift in Time (L'Île de l'Éternité) | Extension payante |
| `DLC_2` | The Storybook Vale (Le Vallon des Contes) | Extension payante |
| `DLC_3` | Wishblossom Ranch (Le Ranch de Florespérance) | Extension payante |
| `PACK_1` | Honeyglow Woods | Pack Aventure |
| `DLC_4` | The Keepsake Sea | Extension payante |

---

## 2. Table `personnages`

> **Légende des colonnes :**
> * `id_perso` : Identifiant unique (slug) pour les clés étrangères.
> * `univers` : Franchise Disney/Pixar associée.
> * `mode_deblocage` : Condition d'arrivée dans la vallée.
> * `horaires_indisponibilite` : Plages horaires de sommeil (le personnage est dans sa maison et **indisponible** pour parler/donner des cadeaux). *Note : Depuis les mises à jour récentes, la majorité des personnages ne dorment plus afin d'éviter de bloquer les joueurs, mais leurs horaires historiques d'indisponibilité/maison sont conservés ici pour référence.*
> * `horaires_lieux` : Créneaux de présence chez Rémy (🍽️) ou au Magasin de Picsou (🛒). En dehors de ces créneaux, le personnage se promène dans la vallée/extension.

| id_perso | nom_fr | univers | id_extension | maison | mode_deblocage | horaires_sommeil_maison | horaires_restaurant_magasin |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `mickey` | Mickey | Mickey et ses amis | `BASE` | Maison de Mickey | Tutoriel (Départ) | 22h00 - 02h00 | 🍽️ 02h-04h, 14h-16h / 🛒 06h-08h |
| `minnie` | Minnie | Mickey et ses amis | `BASE` | Maison de Minnie | Quête d'amitié de Mickey | 07h00 - 11h00 | 🍽️ 00h-02h, 11h-13h / 🛒 20h-22h |
| `dingo` | Dingo | Mickey et ses amis | `BASE` | Maison de Dingo | Tutoriel (Prairie tranquille) | 05h00 - 09h00 | 🍽️ 11h-13h, 23h-01h / 🛒 14h-16h |
| `picsou` | Picsou | Mickey et ses amis | `BASE` | Magasin de Picsou | Tutoriel (Départ) | Aucun (24h/24) | 🛒 24h/24 dans son magasin |
| `donald` | Donald | Mickey et ses amis | `BASE` | Bateau de Donald | Quête de Kristoff (Forêt du Courage) | 07h00 - 11h00 | 🍽️ 01h-03h, 13h-15h / 🛒 16h-18h |
| `daisy` | Daisy | Mickey et ses amis | `BASE` | Maison de Daisy | Quête de Mickey (*Tu as du courrier !*) | 04h00 - 08h00 | 🍽️ 00h-02h, 12h-14h / 🛒 20h-22h |
| `merlin` | Merlin | Merlin l'Enchanteur | `BASE` | Bibliothèque des rêves | Tutoriel (Départ) | Aucun | 🍽️ 07h-09h, 19h-21h / 🛒 12h-14h |
| `remy` | Rémy | Ratatouille | `BASE` | Maison de Rémy | Royaume de Ratatouille (3 000 Dreamlight) | 18h00 - 22h00 | 🍽️ 01h-05h, 11h-14h / 🛒 16h-18h |
| `wall_e` | WALL-E | WALL-E | `BASE` | Camion de WALL-E | Royaume de WALL-E (3 000 Dreamlight) | 03h00 - 07h00 | 🛒 08h-10h |
| `vaiana` | Vaiana | Vaiana | `BASE` | Fale de Vaiana | Royaume de Vaiana (3 000 Dreamlight) | 22h00 - 02h00 | 🍽️ 03h-05h, 15h-17h / 🛒 18h-20h |
| `maui` | Maui | Vaiana | `BASE` | Grotte de Maui | Royaume de Vaiana (3 000 Dreamlight) | 01h00 - 05h00 | 🍽️ 05h-07h, 18h-20h / 🛒 20h-22h |
| `anna` | Anna | La Reine des Neiges | `BASE` | Château d'Arendelle | Royaume de La Reine des Neiges (4 000 Dreamlight) | 04h00 - 08h00 | 🍽️ 08h-10h, 20h-22h / 🛒 18h-20h |
| `elsa` | Elsa | La Reine des Neiges | `BASE` | Caverne de glace | Royaume de La Reine des Neiges (Quête d'Anna) | 02h00 - 06h00 | 🍽️ 10h-12h, 21h-23h / 🛒 08h-10h |
| `kristoff` | Kristoff | La Reine des Neiges | `BASE` | Château d'Arendelle | Ouverture de la Forêt du Courage | 22h00 - 02h00 | 🍽️ 03h-05h, 15h-17h / 🛒 10h-12h |
| `olaf` | Olaf | La Reine des Neiges | `BASE` | Château d'Arendelle | Quête d'histoire des Hauteurs Glacées | 03h00 - 07h00 | 🛒 09h-11h, 22h-00h |
| `ariel` | Ariel | La Petite Sirène | `BASE` | Château d'Ariel | Quête de Dingo (*L'épave mystérieuse*) | 05h00 - 09h00 | Variable (si forme humaine débloquée) |
| `ursula` | Ursula | La Petite Sirène | `BASE` | Repaire d'Ursula | Ouverture de la Plage enchantée (Grotte) | 18h00 - 22h00 | Variable (si forme Vanessa débloquée) |
| `prince_eric` | Prince Éric | La Petite Sirène | `BASE` | Château d'Éric | Quête niveau 10 d'Ursula | 07h00 - 11h00 | 🍽️ 11h-13h, 23h-01h / 🛒 14h-16h |
| `mere_gothel` | Mère Gothel | Raiponce | `BASE` | Saule géant | Ouverture du Bayou de la Confiance | 01h00 - 05h00 | 🍽️ 05h-07h, 17h-19h / 🛒 12h-14h |
| `scar` | Scar | Le Roi Lion | `BASE` | Tanière de Scar | Ouverture du Plateau Ensoleillé | 02h00 - 06h00 | 🍽️ 06h-08h, 18h-20h |
| `simba` | Simba | Le Roi Lion | `BASE` | Rocher des Lions | Royaume du Roi Lion (10 000 Dreamlight) | 01h00 - 05h00 | 🍽️ 05h-07h, 17h-19h |
| `nala` | Nala | Le Roi Lion | `BASE` | Rocher des Lions | Royaume du Roi Lion (10 000 Dreamlight) | 18h00 - 22h00 | 🍽️ 04h-06h, 16h-18h |
| `timon` | Timon | Le Roi Lion | `BASE` | Rocher des Lions | Retour au Royaume du Roi Lion (Quête de Simba) | 05h00 - 09h00 | 🍽️ 12h-14h, 19h-21h |
| `pumbaa` | Pumbaa | Le Roi Lion | `BASE` | Rocher des Lions | Retour au Royaume du Roi Lion (Quête de Simba) | 03h00 - 07h00 | 🍽️ 12h-14h, 22h-00h / 🛒 16h-18h |
| `buzz_l_eclair` | Buzz l'Éclair | Toy Story | `BASE` | Camping-car de Buzz | Royaume de Toy Story (7 000 Dreamlight) | 22h00 - 02h00 | Vallée |
| `woody` | Woody | Toy Story | `BASE` | Carrousel de Woody | Royaume de Toy Story (7 000 Dreamlight) | 02h00 - 06h00 | Vallée |
| `stitch` | Stitch | Lilo et Stitch | `BASE` | Maison de Stitch | Quêtes des chaussettes volées (Donald) | 22h00 - 02h00 | 🍽️ 08h-10h, 20h-22h / 🛒 04h-06h |
| `mirabel` | Mirabel | Encanto | `BASE` | Mini-Casita | Poignée de porte dorée (Prairie tranquille) | 22h00 - 02h00 | 🍽️ 03h-05h, 15h-17h / 🛒 18h-20h |
| `marraine_la_fee` | Marraine la Fée | Cendrillon | `BASE` | Maison citrouille | Ouverture des Terres Oubliées | 18h00 - 22h00 | 🍽️ 12h-14h, 23h-01h |
| `vanellope` | Vanellope | Les Mondes de Ralph | `BASE` | Maison de Vanellope | Quête de Picsou au Château des Rêves | 07h00 - 11h00 | 🍽️ 05h-07h, 17h-19h |
| `belle` | Belle | La Belle et la Bête | `BASE` | Château de la Bête | Royaume de La Belle et la Bête (12 500 Dreamlight) | 05h00 - 09h00 | 🍽️ 11h-13h, 22h-00h |
| `la_bete` | La Bête | La Belle et la Bête | `BASE` | Château de la Bête | Royaume de La Belle et la Bête (12 500 Dreamlight) | 07h00 - 11h00 | 🍽️ 00h-02h, 13h-15h |
| `lumiere` | Lumière | La Belle et la Bête | `BASE` | Château de la Bête | Retour au Royaume (Quête de Belle et la Bête) | 22h00 - 02h00 | 🛒 09h-11h, 16h-18h |
| `big_ben` | Big Ben | La Belle et la Bête | `BASE` | Château de la Bête | Retour au Royaume (Quête de Belle et la Bête) | 22h00 - 02h00 | 🛒 09h-11h, 16h-18h |
| `jack_skellington` | Jack Skellington | L'Étrange Noël de M. Jack | `BASE` | Maison de Jack | Poupées matriochkas + Arbre citrouille (Terres Oubliées) | 22h00 - 02h00 | 🍽️ 03h-05h, 13h-15h / 🛒 18h-20h |
| `sally` | Sally | L'Étrange Noël de M. Jack | `BASE` | Maison de Jack | Quête de Jack Skellington (Toiles d'araignées) | 23h00 - 03h00 | 🍽️ 13h-15h, 19h-21h / 🛒 08h-10h |
| `bob_razowski` | Bob Razowski | Monstres et Cie | `BASE` | Appartement de Bob et Sulli | Royaume de Monstres et Cie (15 000 Dreamlight) | 01h00 - 05h00 | 🍽️ 12h-14h, 19h-21h / 🛒 08h-10h |
| `sulli` | Sulli | Monstres et Cie | `BASE` | Appartement de Bob et Sulli | Royaume de Monstres et Cie (15 000 Dreamlight) | 02h00 - 06h00 | 🍽️ 12h-14h, 19h-21h / 🛒 17h-19h |
| `mulan` | Mulan | Mulan | `BASE` | Maison de Mulan et Mushu | Royaume de Mulan (15 000 Dreamlight) | 01h00 - 05h00 | 🍽️ 10h-12h, 22h-00h / 🛒 14h-16h |
| `mushu` | Mushu | Mulan | `BASE` | Maison de Mulan et Mushu | Royaume de Mulan (15 000 Dreamlight) | 00h00 - 04h00 | 🛒 14h-16h |
| `tiana` | Tiana | La Princesse et la Grenouille | `BASE` | Maison de Tiana | Quête de Rémy (*Un goût pour la littérature*) | 02h00 - 06h00 | 🍽️ 06h-08h, 15h-17h / 🛒 12h-14h |
| `aladdin` | Aladdin | Aladdin | `BASE` | Maison d'Aladdin et Jasmine | Royaume d'Aladdin (15 000 Dreamlight) | 13h00 - 17h00 | 🍽️ 08h-10h, 22h-00h / 🛒 05h-07h |
| `jasmine` | Jasmine | Aladdin | `BASE` | Maison d'Aladdin et Jasmine | Royaume d'Aladdin (15 000 Dreamlight) | 12h00 - 16h00 | 🍽️ 08h-10h, 20h-22h / 🛒 06h-08h |
| `alice` | Alice | Alice au Pays des Merveilles | `BASE` | Maison d'Alice | Royaume d'Alice au Pays des Merveilles | 11h00 - 15h00 | 🍽️ 09h-11h, 18h-20h / 🛒 15h-17h |
| `chat_cheshire` | Chat de Cheshire | Alice au Pays des Merveilles | `BASE` | Arbre du Chat de Cheshire | Quêtes des farces post-Royaume d'Alice | Présent sur son arbre | Arbre / Vallée |
| `peter_pan` | Peter Pan | Peter Pan | `BASE` | Cachette de Peter Pan | Quêtes de l'Oublié (*Les Mystères du Rocher du Crâne*) | 20h00 - 00h00 | 🍽️ 14h-16h |
| `l_oublie` | L'Oublié | Dreamlight Valley | `BASE` | Château ténébreux | Fin de l'Acte 1 + Quête du Rocher du Crâne | 03h00 - 07h00 | 🍽️ 12h-14h, 21h-23h / 🛒 08h-10h |
| `joie` | Joie | Vice-Versa | `BASE` | Quartier Général | Royaume de Vice-Versa | 05h00 - 09h00 | 🛒 12h-14h |
| `tristesse` | Tristesse | Vice-Versa | `BASE` | Quartier Général | Royaume de Vice-Versa | 10h00 - 14h00 | 🛒 21h-23h |
| `cendrillon` | Cendrillon | Cendrillon | `BASE` | Château de Cendrillon | Quête de la pantoufle de verre (Esplanade) | 00h00 - 04h00 | 🍽️ 11h-13h, 20h-22h / 🛒 15h-17h |
| `lady` | Lady | La Belle et le Clochard | `BASE` | Maison de Lady et Clochard | Royaume de La Belle et le Clochard (13 000 Dreamlight) | Variable | 🍽️ 09h-11h, 19h-21h / 🛒 12h-14h |
| `clochard` | Clochard | La Belle et le Clochard | `BASE` | Maison de Lady et Clochard | Royaume de La Belle et le Clochard (13 000 Dreamlight) | Variable | 🍽️ 05h-07h, 19h-21h / 🛒 09h-11h |
| `pocahontas` | Pocahontas | Pocahontas | `BASE` | Campement de Pocahontas | Quête d'événement / mise à jour gratuite | 03h00 - 07h00 | 🍽️ 09h-11h, 18h-20h / 🛒 12h-14h |
| `hercule` | Hercule | Hercule | `BASE` | Villa d'Hercule | Royaume d'Hercule | Variable | 🍽️ 11h-13h, 18h-20h / 🛒 14h-16h |
| `phil` | Philoctète (Phil) | Hercule | `BASE` | Villa d'Hercule | Royaume d'Hercule | Variable | 🍽️ 08h-10h, 16h-18h / 🛒 13h-15h |
| `ralph` | Ralph | Les Mondes de Ralph | `BASE` | Immeuble de Ralph | Quête de la borne d'arcade (Vanellope) | 00h00 - 04h00 | 🍽️ 05h-07h, 17h-19h / 🛒 22h-00h |
| `oogie_boogie` | Oogie Boogie | L'Étrange Noël de M. Jack | `BASE` | Repaire d'Oogie Boogie | Événement d'automne / défis spéciaux | Variable | 🛒 08h-10h |
| `eve` | EVE | WALL-E | `DLC_1` | Vaisseau d'EVE | Quête d'histoire de l'Île de l'Éternité | 04h00 - 08h00 | Restaurant / Vallée |
| `raiponce` | Raiponce | Raiponce | `DLC_1` | Tour de Raiponce | Ouverture de la Méandre Sauvage | 01h00 - 05h00 | Restaurant / Vallée |
| `gaston` | Gaston | La Belle et la Bête | `DLC_1` | Maison de Gaston | Ouverture des Dunes Scintillantes | 06h00 - 10h00 | Restaurant / Vallée |
| `oswald` | Oswald | Oswald le lapin chanceux | `DLC_1` | Maison d'Oswald | Acte 2 de *A Rift in Time* | 03h00 - 07h00 | Restaurant / Vallée |
| `jafar` | Jafar | Aladdin | `DLC_1` | Palais de Jafar | Acte 3 de *A Rift in Time* (Quête d'Oswald) | 02h00 - 06h00 | Restaurant / Vallée |
| `merida` | Mérida | Rebelle | `DLC_2` | Maison de Mérida | Arrivée dans la Reliure (*The Storybook Vale*) | 04h00 - 08h00 | Restaurant / Vallée |
| `flynn` | Flynn Rider | Raiponce | `DLC_2` | Maison de Flynn | Ouverture des Bois Sauvages | 05h00 - 09h00 | Restaurant / Vallée |
| `hades` | Hadès | Hercule | `DLC_2` | Palais d'Hadès | Ouverture de Mythopie | 02h00 - 06h00 | Restaurant / Vallée |
| `malefique` | Maléfique | La Belle au bois dormant | `DLC_2` | Château de Maléfique | Acte 2 de *The Storybook Vale* | 03h00 - 07h00 | Restaurant / Vallée |
| `aurore` | Aurore | La Belle au bois dormant | `DLC_2` | Chaumière d'Aurore | Fin de l'histoire de *The Storybook Vale* | 01h00 - 05h00 | Restaurant / Vallée |
| `blanche_neige` | Blanche-Neige | Blanche-Neige | `DLC_3` | Chaumière de Blanche-Neige | Arrivée au Ranch de Florespérance | 00h00 - 04h00 | Restaurant / Vallée |
| `clochette` | Fée Clochette | Peter Pan | `DLC_3` | Maison de Clochette | Quête d'histoire de *Wishblossom Ranch* | 04h00 - 08h00 | Restaurant / Vallée |
| `cruella` | Cruella d'Enfer | Les 101 Dalmatiens | `DLC_3` | Manoir d'Enfer | Quête d'histoire de *Wishblossom Ranch* | 06h00 - 10h00 | Restaurant / Vallée |
| `tigrou` | Tigrou | Winnie l'Ourson | `DLC_3` | Maison de Tigrou | Quête d'histoire de *Wishblossom Ranch* | 02h00 - 06h00 | Restaurant / Vallée |
| `winnie` | Winnie l'Ourson | Winnie l'Ourson | `PACK_1` | Maison de Winnie | Pack Aventure *Honeyglow Woods* | Variable | Vallée |
| `bourriquet` | Bourriquet | Winnie l'Ourson | `PACK_1` | Abri de Bourriquet | Biome de la Mornelande (*Honeyglow Woods*) | Variable | Vallée |
| `porcinet` | Porcinet | Winnie l'Ourson | `PACK_1` | Maison de Porcinet | Pack Aventure *Honeyglow Woods* | Variable | Vallée |
| `milo` | Milo Thatch | Atlantide | `DLC_4` | Campement de Milo | Extension *The Keepsake Sea* | Variable | Vallée |
| `jack_sparrow` | Capitaine Jack Sparrow | Pirates des Caraïbes | `DLC_4` | Épave de Jack | Extension *The Keepsake Sea* | Variable | Vallée |
| `megara` | Mégara | Hercule | `DLC_4` | Villa de Mégara | Extension *The Keepsake Sea* | Variable | Vallée |
| `capitaine_crochet` | Capitaine Crochet | Peter Pan | `DLC_4` | Galion de Crochet | Extension *The Keepsake Sea* | Variable | Vallée |
| `wendy` | Wendy Darling | Peter Pan | `DLC_4` | Maison de Wendy | Extension *The Keepsake Sea* | Variable | Vallée |

---

## 3. Table `quetes_personnages`

Cette table recense les **quêtes d'amitié** (Niveaux 2, 4, 7, 10) et les **quêtes de déblocage / histoire majeures** liées à chaque personnage.

| id_quete | id_perso | nom_quete_fr | type_quete | niveau_requis |
| :--- | :--- | :--- | :--- | :--- |
| `q_mickey_1` | `mickey` | Souvenirs de Mickey | Histoire / Déblocage | 1 |
| `q_mickey_2` | `mickey` | Passion culinaire | Histoire | 1 |
| `q_mickey_3` | `mickey` | Sortir avec Mickey | Amitié | 2 |
| `q_mickey_4` | `mickey` | Minnie a disparu | Amitié | 4 |
| `q_mickey_5` | `mickey` | Ombre et Nœuds | Amitié | 7 |
| `q_mickey_6` | `mickey` | Amplification de souvenirs | Amitié | 8 |
| `q_mickey_7` | `mickey` | La porte secrète | Amitié | 10 |
| `q_mickey_8` | `mickey` | Tu as du courrier ! | Déblocage (Daisy) | 10 |
| `q_minnie_1` | `minnie` | Le langage des fleurs | Amitié | 2 |
| `q_minnie_2` | `minnie` | Sur la trace du souvenir de Minnie | Amitié | 4 |
| `q_minnie_3` | `minnie` | En souvenir du bon vieux temps | Amitié | 7 |
| `q_minnie_4` | `minnie` | Le renouveau du comité | Amitié | 10 |
| `q_dingo_1` | `dingo` | Excursion de pêche | Histoire | 1 |
| `q_dingo_2` | `dingo` | Un accueil chaleureux | Histoire | 1 |
| `q_dingo_3` | `dingo` | L'épave mystérieuse | Histoire / Déblocage | 1 |
| `q_dingo_4` | `dingo` | Souvenir photographique | Amitié | 2 |
| `q_dingo_5` | `dingo` | Dîner entre amis | Amitié | 4 |
| `q_dingo_6` | `dingo` | Blitz du scrapbook | Amitié | 7 |
| `q_dingo_7` | `dingo` | Ceux qui se sont échappés | Amitié | 10 |
| `q_picsou_1` | `picsou` | Par ici la monnaie | Histoire | 1 |
| `q_picsou_2` | `picsou` | Grande réouverture de Picsou | Histoire | 1 |
| `q_picsou_3` | `picsou` | Cours d'économie de Dreamlight Valley | Amitié | 2 |
| `q_picsou_4` | `picsou` | La hantise de Dreamlight Valley | Amitié / Déblocage | 4 |
| `q_picsou_5` | `picsou` | Le client est roi | Amitié | 7 |
| `q_picsou_6` | `picsou` | La chasse au trésor | Amitié | 10 |
| `q_picsou_7` | `picsou` | La chasse au trésor, 2ème partie | Amitié | 10 |
| `q_donald_1` | `donald` | Une maison digne d'un canard | Histoire | 1 |
| `q_donald_2` | `donald` | Une dispute qui sent le poisson | Amitié | 2 |
| `q_donald_3` | `donald` | Le projet oublié | Amitié | 4 |
| `q_donald_4` | `donald` | La fontaine de Dreamlight | Amitié | 7 |
| `q_donald_5` | `donald` | Villageois du mois : Donald | Amitié | 10 |
| `q_daisy_1` | `daisy` | Prise de bec | Amitié | 2 |
| `q_daisy_2` | `daisy` | Maison des nœuds | Amitié | 4 |
| `q_daisy_3` | `daisy` | Questions à Daisy | Amitié | 7 |
| `q_daisy_4` | `daisy` | Le gala pailleté | Amitié | 10 |
| `q_merlin_1` | `merlin` | Bienvenue à Dreamlight Valley | Histoire | 1 |
| `q_merlin_2` | `merlin` | Les Outils Royaux | Histoire | 1 |
| `q_merlin_3` | `merlin` | L'amitié avant tout | Histoire | 1 |
| `q_merlin_4` | `merlin` | Avec de grands pouvoirs... | Histoire | 1 |
| `q_merlin_5` | `merlin` | Un nouvel enchantement | Amitié | 2 |
| `q_merlin_6` | `merlin` | Une leçon de magie | Amitié | 4 |
| `q_merlin_7` | `merlin` | La quête de la sagesse | Amitié | 7 |
| `q_merlin_8` | `merlin` | L'épreuve ultime | Amitié | 10 |
| `q_remy_1` | `remy` | Une soirée importante au restaurant | Royaume / Déblocage | 1 |
| `q_remy_2` | `remy` | Rénovation de restaurant | Histoire | 1 |
| `q_remy_3` | `remy` | Livre de recettes de Rémy | Amitié | 2 |
| `q_remy_4` | `remy` | La rançon de la gloire | Amitié | 4 |
| `q_remy_5` | `remy` | La saveur inconnue | Amitié | 7 |
| `q_remy_6` | `remy` | Un repas trois services merci | Amitié | 10 |
| `q_walle_1` | `wall_e` | Le petit robot timide | Royaume / Déblocage | 1 |
| `q_walle_2` | `wall_e` | Il est bon d'être chez soi ! | Amitié | 2 |
| `q_walle_3` | `wall_e` | Projet du village : le Jardin | Amitié | 4 |
| `q_walle_4` | `wall_e` | L'incident des déchets compressés | Amitié | 7 |
| `q_walle_5` | `wall_e` | Le souvenir brisé | Amitié | 8 |
| `q_walle_6` | `wall_e` | Un échange amical | Amitié | 10 |
| `q_vaiana_1` | `vaiana` | Après la tempête | Royaume / Déblocage | 1 |
| `q_vaiana_2` | `vaiana` | Réparation du bateau | Amitié | 2 |
| `q_vaiana_3` | `vaiana` | Émissaires de paix | Amitié | 4 |
| `q_vaiana_4` | `vaiana` | La mémoire retrouvée | Amitié | 6 |
| `q_vaiana_5` | `vaiana` | À la recherche de Pua | Amitié | 8 |
| `q_vaiana_6` | `vaiana` | La cérémonie | Amitié | 10 |
| `q_maui_1` | `maui` | Le Grand Maui | Royaume / Déblocage | 1 |
| `q_maui_2` | `maui` | Enterrer l'anguille | Amitié | 2 |
| `q_maui_3` | `maui` | Une histoire de pierre et de feu | Amitié | 4 |
| `q_maui_4` | `maui` | Demi-dieu du vent et du soleil | Amitié | 7 |
| `q_maui_5` | `maui` | Le cœur de Dreamlight Valley | Amitié | 10 |
| `q_anna_1` | `anna` | Les Esprits de la nature | Royaume / Déblocage | 1 |
| `q_anna_2` | `anna` | Une invitation glaciale | Amitié | 2 |
| `q_anna_3` | `anna` | Amours perdues et souvenirs disparus | Amitié | 4 |
| `q_anna_4` | `anna` | L'anneau enchanté | Amitié | 7 |
| `q_anna_5` | `anna` | Voudrais-tu faire un bonhomme de neige ? | Amitié | 10 |
| `q_elsa_1` | `elsa` | Chasser le vent | Histoire / Déblocage | 1 |
| `q_elsa_2` | `elsa` | Briser la glace | Amitié | 2 |
| `q_elsa_3` | `elsa` | Comme à la maison | Amitié | 3 |
| `q_elsa_4` | `elsa` | La glace chantante | Amitié | 6 |
| `q_elsa_5` | `elsa` | La mystérieuse grotte de glace | Amitié | 10 |
| `q_kristoff_1` | `kristoff` | Perdu dans le bosquet | Histoire / Déblocage | 1 |
| `q_kristoff_2` | `kristoff` | Quitter les bois | Amitié | 2 |
| `q_kristoff_3` | `kristoff` | Souvenirs gelés | Amitié | 4 |
| `q_kristoff_4` | `kristoff` | Projet du village : Stand d'homme des montagnes | Amitié | 6 |
| `q_kristoff_5` | `kristoff` | Un traîneau cassé | Amitié | 8 |
| `q_kristoff_6` | `kristoff` | Kristoff : un romantique en devenir | Amitié | 10 |
| `q_olaf_1` | `olaf` | Le grand blizzard | Histoire / Déblocage | 1 |
| `q_olaf_2` | `olaf` | Un endroit joyeux | Amitié | 2 |
| `q_olaf_3` | `olaf` | Une histoire à raconter | Amitié | 4 |
| `q_olaf_4` | `olaf` | Le rôle d'une vie | Amitié | 7 |
| `q_olaf_5` | `olaf` | Olaf présente... "Dreamlight Valley" | Amitié | 10 |
| `q_ariel_1` | `ariel` | L'île solitaire | Histoire / Déblocage | 1 |
| `q_ariel_2` | `ariel` | Le prince disparu | Amitié | 2 |
| `q_ariel_3` | `ariel` | Des tire-baba, des bidules et des machins | Amitié | 4 |
| `q_ariel_4` | `ariel` | La vieille porte | Amitié | 7 |
| `q_ariel_5` | `ariel` | Retrouvailles sous la mer | Amitié | 10 |
| `q_ursula_1` | `ursula` | Doux repaire | Histoire / Déblocage | 1 |
| `q_ursula_2` | `ursula` | Moments magiques | Amitié | 2 |
| `q_ursula_3` | `ursula` | Le rituel | Amitié | 4 |
| `q_ursula_4` | `ursula` | Un marché avec Ursula | Amitié | 7 |
| `q_ursula_5` | `ursula` | Villageois du mois : Ursula | Amitié | 10 |
| `q_eric_1` | `prince_eric` | Pauvre prince en perdition | Histoire / Déblocage | 1 |
| `q_eric_2` | `prince_eric` | La vie commence pour toi et moi | Amitié | 3 |
| `q_eric_3` | `prince_eric` | De retour sur les flots | Amitié | 6 |
| `q_eric_4` | `prince_eric` | Le cristal mystique | Amitié | 10 |
| `q_gothel_1` | `mere_gothel` | La Malédiction | Histoire / Déblocage | 1 |
| `q_gothel_2` | `mere_gothel` | Mon royaume pour un parchemin | Amitié | 2 |
| `q_gothel_3` | `mere_gothel` | Éclaire les ombres | Amitié | 4 |
| `q_gothel_4` | `mere_gothel` | Le miroir de l'âme | Amitié | 7 |
| `q_gothel_5` | `mere_gothel` | Villageois du mois : Mère Gothel | Amitié | 10 |
| `q_scar_1` | `scar` | Nature et soin | Histoire / Déblocage | 1 |
| `q_scar_2` | `scar` | On ne mange pas ses amis | Amitié | 2 |
| `q_scar_3` | `scar` | Briser des os | Amitié | 4 |
| `q_scar_4` | `scar` | Le cycle de la vie | Amitié | 7 |
| `q_scar_5` | `scar` | L'ascension d'un monarque | Amitié | 10 |
| `q_simba_1` | `simba` | Les étoiles nous guident | Royaume / Déblocage | 1 |
| `q_simba_2` | `simba` | Hakuna Matata | Amitié | 2 |
| `q_simba_3` | `simba` | La grande fête | Amitié | 4 |
| `q_simba_4` | `simba` | Graine de souvenirs | Amitié | 7 |
| `q_simba_5` | `simba` | Le bosquet de Dreamlight | Amitié | 10 |
| `q_nala_1` | `nala` | Des yeux dans l'obscurité | Royaume / Déblocage | 1 |
| `q_nala_2` | `nala` | Planter son territoire | Amitié | 2 |
| `q_nala_3` | `nala` | Une affaire qui sent le poisson | Amitié | 4 |
| `q_nala_4` | `nala` | Le cœur d'une lionne | Amitié | 7 |
| `q_nala_5` | `nala` | Ici et là et retour | Amitié | 10 |
| `q_timon_1` | `timon` | Retrouver de vieux amis | Royaume / Déblocage | 1 |
| `q_timon_2` | `timon` | Vieux ennemis | Amitié | 2 |
| `q_timon_3` | `timon` | Intrigué par les bestioles | Amitié | 4 |
| `q_timon_4` | `timon` | Conférence de Timon | Amitié | 7 |
| `q_timon_5` | `timon` | Le roi de la détente | Amitié | 10 |
| `q_pumbaa_1` | `pumbaa` | Détente | Royaume / Déblocage | 1 |
| `q_pumbaa_2` | `pumbaa` | Quelque chose ne tourne pas rond | Amitié | 2 |
| `q_pumbaa_3` | `pumbaa` | Beaux-arts | Amitié | 4 |
| `q_pumbaa_4` | `pumbaa` | Le banquet d'insectes | Amitié | 7 |
| `q_pumbaa_5` | `pumbaa` | Un parfum de nostalgie | Amitié | 10 |
| `q_buzz_1` | `buzz_l_eclair` | Une mission secrète dans l'espace inexploré | Royaume / Déblocage | 1 |
| `q_buzz_2` | `buzz_l_eclair` | Une recrue ranger de l'espace | Amitié | 2 |
| `q_buzz_3` | `buzz_l_eclair` | La réputation d'un ranger de l'espace | Amitié | 4 |
| `q_buzz_4` | `buzz_l_eclair` | Le passé fragmenté | Amitié | 7 |
| `q_buzz_5` | `buzz_l_eclair` | La définition du héros | Amitié | 10 |
| `q_woody_1` | `woody` | Tu es mon jouet préféré | Royaume / Déblocage | 1 |
| `q_woody_2` | `woody` | Un peu de rénovation | Amitié | 4 |
| `q_woody_3` | `woody` | Recherchés | Amitié | 7 |
| `q_woody_4` | `woody` | Un lien indéfectible | Amitié | 10 |
| `q_stitch_1` | `stitch` | Le mystère des chaussettes volées | Déblocage | 1 |
| `q_stitch_2` | `stitch` | Vérification du niveau de bonté | Amitié | 2 |
| `q_stitch_3` | `stitch` | Stitch très fatigué | Amitié | 4 |
| `q_stitch_4` | `stitch` | Le passe-temps de Stitch | Amitié | 7 |
| `q_stitch_5` | `stitch` | Faire de la musique | Amitié | 10 |
| `q_mirabel_1` | `mirabel` | La poignée de porte dorée | Déblocage | 1 |
| `q_mirabel_2` | `mirabel` | Prendre soin de la maison | Amitié | 2 |
| `q_mirabel_3` | `mirabel` | Un goût de la maison | Amitié | 4 |
| `q_mirabel_4` | `mirabel` | L'ingérence de Mirabel | Amitié | 7 |
| `q_mirabel_5` | `mirabel` | Un festival de l'amitié | Amitié | 10 |
| `q_marraine_1` | `marraine_la_fee` | Les miracles demandent du temps | Histoire / Déblocage | 1 |
| `q_marraine_2` | `marraine_la_fee` | Alarme incendie | Amitié | 2 |
| `q_marraine_3` | `marraine_la_fee` | Un livre perdu | Amitié | 4 |
| `q_marraine_4` | `marraine_la_fee` | Bibbidi-Bobbidi-Oups | Amitié | 7 |
| `q_marraine_5` | `marraine_la_fee` | Un moment magique | Amitié | 10 |
| `q_vanellope_1` | `vanellope` | Foi, confiance et poussière de pixel | Déblocage | 1 |
| `q_vanellope_2` | `vanellope` | Rénovation de biome extrême | Amitié | 2 |
| `q_vanellope_3` | `vanellope` | Ready player fun | Amitié | 4 |
| `q_vanellope_4` | `vanellope` | Contre les boss | Amitié | 7 |
| `q_vanellope_5` | `vanellope` | Drôle de jeu de rôle | Amitié | 10 |
| `q_belle_1` | `belle` | Dans l'aile ouest ! | Royaume / Déblocage | 1 |
| `q_belle_2` | `belle` | Chasse aux livres | Amitié | 2 |
| `q_belle_3` | `belle` | Décodage | Amitié | 4 |
| `q_belle_4` | `belle` | L'ultime perce-mystère de Dreamlight Valley | Amitié | 7 |
| `q_belle_5` | `belle` | Chroniques des Anciens | Amitié | 10 |
| `q_bete_1` | `la_bete` | Un prince déguisé | Royaume / Déblocage | 1 |
| `q_bete_2` | `la_bete` | La Bête qui ne mord pas | Amitié | 2 |
| `q_bete_3` | `la_bete` | Sois notre ami | Amitié | 4 |
| `q_bete_4` | `la_bete` | La couronne ou la griffe | Amitié | 7 |
| `q_bete_5` | `la_bete` | Un cadeau en pourpre | Amitié | 10 |
| `q_lumiere_1` | `lumiere` | À votre service | Amitié | 2 |
| `q_lumiere_2` | `lumiere` | Ici, là-bas et partout | Amitié | 4 |
| `q_lumiere_3` | `lumiere` | L'éclairage idéal | Amitié | 7 |
| `q_lumiere_4` | `lumiere` | C'est la fête | Amitié | 10 |
| `q_bigben_1` | `big_ben` | Une question de temps | Amitié | 2 |
| `q_bigben_2` | `big_ben` | La ponctualité avant tout | Amitié | 4 |
| `q_bigben_3` | `big_ben` | Tic-tac, tic-tac | Amitié | 7 |
| `q_bigben_4` | `big_ben` | Le maître du temps | Amitié | 10 |
| `q_jack_1` | `jack_skellington` | Quelque chose cloche | Déblocage | 1 |
| `q_jack_2` | `jack_skellington` | Le retour du Roi des citrouilles | Amitié | 2 |
| `q_jack_3` | `jack_skellington` | La méthode scientifique | Amitié | 4 |
| `q_jack_4` | `jack_skellington` | Le sondage des fêtes | Amitié | 7 |
| `q_jack_5` | `jack_skellington` | Dreamlight Day | Amitié | 10 |
| `q_sally_1` | `sally` | Le pont tissé | Déblocage | 1 |
| `q_sally_2` | `sally` | Couture sur mesure | Amitié | 2 |
| `q_sally_3` | `sally` | Prémonition nocturne | Amitié | 4 |
| `q_sally_4` | `sally` | Un bouquet sinistre | Amitié | 7 |
| `q_sally_5` | `sally` | Patchwork d'amitié | Amitié | 10 |
| `q_bob_1` | `bob_razowski` | Mettre un terme aux germes | Amitié | 2 |
| `q_bob_2` | `bob_razowski` | Un bon goût de blague | Amitié | 4 |
| `q_bob_3` | `bob_razowski` | Le roi de la scène | Amitié | 7 |
| `q_bob_4` | `bob_razowski` | Spectacle d'humour | Amitié | 10 |
| `q_sulli_1` | `sulli` | Le captif à griffes | Royaume / Déblocage | 1 |
| `q_sulli_2` | `sulli` | Soirée film de monstres | Amitié | 2 |
| `q_sulli_3` | `sulli` | Villageois du mois | Amitié | 4 |
| `q_sulli_4` | `sulli` | Le pouvoir du savoir | Amitié | 7 |
| `q_sulli_5` | `sulli` | Le jeu de piste | Amitié | 10 |
| `q_mulan_1` | `mulan` | L'entraînement d'un défenseur | Royaume / Déblocage | 1 |
| `q_mulan_2` | `mulan` | Un régime quotidien | Amitié | 2 |
| `q_mulan_3` | `mulan` | Le théâtre d'ombres | Amitié | 4 |
| `q_mulan_4` | `mulan` | L'art de s'amuser | Amitié | 7 |
| `q_mulan_5` | `mulan` | Jeux d'entraînement | Amitié | 10 |
| `q_mushu_1` | `mushu` | Une nouvelle recrue | Royaume / Déblocage | 1 |
| `q_mushu_2` | `mushu` | Un souvenir de pierre | Amitié | 2 |
| `q_mushu_3` | `mushu` | Le programme M.U.S.H.U. | Amitié | 4 |
| `q_mushu_4` | `mushu` | La fête du Gardien | Amitié | 7 |
| `q_mushu_5` | `mushu` | La Société des Petits Villageois | Amitié | 10 |
| `q_tiana_1` | `tiana` | Lentement et sûrement | Déblocage | 1 |
| `q_tiana_2` | `tiana` | Retour du Bayou | Amitié | 2 |
| `q_tiana_3` | `tiana` | La grande évasion de Mini Louis | Amitié | 4 |
| `q_tiana_4` | `tiana` | Gastronomie de Dreamlight | Amitié | 7 |
| `q_tiana_5` | `tiana` | Parade des villageois | Amitié | 10 |
| `q_aladdin_1` | `aladdin` | L'ancien révélé | Royaume / Déblocage | 1 |
| `q_aladdin_2` | `aladdin` | Beau comme de l'or | Amitié | 2 |
| `q_aladdin_3` | `aladdin` | Apporte ton tapis | Amitié | 4 |
| `q_aladdin_4` | `aladdin` | Le joyau caché | Amitié | 7 |
| `q_aladdin_5` | `aladdin` | Le stand de gemmes | Amitié | 10 |
| `q_jasmine_1` | `jasmine` | Carpe Diem | Royaume / Déblocage | 1 |
| `q_jasmine_2` | `jasmine` | Une nouvelle perspective | Amitié | 2 |
| `q_jasmine_3` | `jasmine` | Les vents du désert | Amitié | 4 |
| `q_jasmine_4` | `jasmine` | L'oasis secrète | Amitié | 7 |
| `q_jasmine_5` | `jasmine` | Un monde idéal | Amitié | 10 |
| `q_alice_1` | `alice` | Merveilles au Pays des merveilles | Royaume / Déblocage | 1 |
| `q_alice_2` | `alice` | Curieuse et plus curieuse | Amitié | 2 |
| `q_alice_3` | `alice` | L'heure du thé fou | Amitié | 4 |
| `q_alice_4` | `alice` | Peindre les roses en rouge | Amitié | 7 |
| `q_alice_5` | `alice` | De l'autre côté du miroir | Amitié | 10 |
| `q_cheshire_1` | `chat_cheshire` | Chatastrophe | Déblocage | 1 |
| `q_cheshire_2` | `chat_cheshire` | Grabuge mobilier | Amitié | 2 |
| `q_cheshire_3` | `chat_cheshire` | C'est du grand n'importe quoi ! | Amitié | 4 |
| `q_cheshire_4` | `chat_cheshire` | La station de défabrication | Amitié | 7 |
| `q_cheshire_5` | `chat_cheshire` | Jeu de piste façon Cheshire | Amitié | 10 |
| `q_peter_1` | `peter_pan` | Les Mystères du Rocher du Crâne | Histoire / Déblocage | 1 |
| `q_peter_2` | `peter_pan` | Les pirates de la vallée | Amitié | 7 |
| `q_peter_3` | `peter_pan` | Le chef des Enfants Perdus | Amitié | 10 |
| `q_cendrillon_1` | `cendrillon` | La pantoufle de verre | Déblocage | 1 |
| `q_cendrillon_2` | `cendrillon` | Création personnalisée de Cendrillon | Amitié | 2 |
| `q_cendrillon_3` | `cendrillon` | Chaos de minuit | Amitié | 4 |
| `q_cendrillon_4` | `cendrillon` | Le bal royal | Amitié | 10 |
| `q_eve_1` | `eve` | Directive : Danger | Histoire (DLC 1) | 1 |
| `q_eve_2` | `eve` | Une nouvelle mission | Amitié | 2 |
| `q_eve_3` | `eve` | Lasers et artisanat | Amitié | 4 |
| `q_eve_4` | `eve` | Mission : Planter | Amitié | 7 |
| `q_eve_5` | `eve` | Quand tout s'assemble | Amitié | 10 |
| `q_raiponce_1` | `raiponce` | La tour ancienne | Histoire (DLC 1) | 1 |
| `q_raiponce_2` | `raiponce` | La pendaison de crémaillère | Amitié | 2 |
| `q_raiponce_3` | `raiponce` | Peindre la vallée | Amitié | 4 |
| `q_raiponce_4` | `raiponce` | Les lanternes flottantes | Amitié | 7 |
| `q_raiponce_5` | `raiponce` | Le rêve accompli | Amitié | 10 |
| `q_gaston_1` | `gaston` | Le sauvage des dunes | Histoire (DLC 1) | 1 |
| `q_gaston_2` | `gaston` | Au centre de l'attention | Amitié | 2 |
| `q_gaston_3` | `gaston` | Gaston le... héros ? | Amitié | 4 |
| `q_gaston_4` | `gaston` | Personne ne joue les héros comme Gaston | Amitié | 7 |
| `q_gaston_5` | `gaston` | Le stand de viande | Amitié | 10 |
| `q_oswald_1` | `oswald` | L'Étincelle de l'imagination | Histoire (DLC 1) | 1 |
| `q_oswald_2` | `oswald` | Les nombreuses dimensions d'Oswald | Amitié | 2 |
| `q_oswald_3` | `oswald` | En noir et blanc | Amitié | 4 |
| `q_oswald_4` | `oswald` | Le train de l'imagination | Amitié | 7 |
| `q_oswald_5` | `oswald` | Le grand final | Amitié | 10 |
| `q_jafar_1` | `jafar` | Le moindre mal | Histoire (DLC 1) | 1 |
| `q_jafar_2` | `jafar` | Les secrets du sablier | Amitié | 2 |
| `q_jafar_3` | `jafar` | Illusion optique | Amitié | 4 |
| `q_jafar_4` | `jafar` | Le génie de la lampe | Amitié | 7 |
| `q_jafar_5` | `jafar` | Pouvoir cosmique | Amitié | 10 |
| `q_merida_1` | `merida` | Le loup des bois | Histoire (DLC 2) | 1 |
| `q_merida_2` | `merida` | Les règles de chasse du clan DunBroch | Amitié | 2 |
| `q_merida_3` | `merida` | Tir à l'arc | Amitié | 4 |
| `q_merida_4` | `merida` | Changer son destin | Amitié | 7 |
| `q_merida_5` | `merida` | La tapisserie royale | Amitié | 10 |
| `q_flynn_1` | `flynn` | Un agneau déguisé en loup | Histoire (DLC 2) | 1 |
| `q_flynn_2` | `flynn` | Chutes de la Théière | Histoire (DLC 2) | 2 |
| `q_flynn_3` | `flynn` | Avis de recherche | Amitié | 4 |
| `q_flynn_4` | `flynn` | Le casse du siècle | Amitié | 7 |
| `q_flynn_5` | `flynn` | Eugène Fitzherbert | Amitié | 10 |
| `q_hades_1` | `hades` | Un héros d'encre et de papier | Histoire (DLC 2) | 1 |
| `q_hades_2` | `hades` | Restauration mythique | Amitié | 2 |
| `q_hades_3` | `hades` | Oui, votre lugubre noirceur | Amitié | 4 |
| `q_hades_4` | `hades` | Ton Hadès personnel | Amitié | 7 |
| `q_hades_5` | `hades` | Parfait, je le ferai moi-même ! | Amitié | 10 |
| `q_malefique_1` | `malefique` | La Reine du mal | Histoire (DLC 2) | 1 |
| `q_malefique_2` | `malefique` | Sortilège d'épines | Amitié | 2 |
| `q_malefique_3` | `malefique` | L'ombre du corbeau | Amitié | 4 |
| `q_malefique_4` | `malefique` | Maîtresse de tous les maux | Amitié | 7 |
| `q_malefique_5` | `malefique` | Le trône d'encre | Amitié | 10 |
| `q_aurore_1` | `aurore` | La princesse perdue | Histoire (DLC 2) | 1 |
| `q_aurore_2` | `aurore` | Il était une fois un rêve | Amitié | 2 |
| `q_aurore_3` | `aurore` | Les trois bonnes fées | Amitié | 4 |
| `q_aurore_4` | `aurore` | Le réveil du Vallon | Amitié | 7 |
| `q_aurore_5` | `aurore` | Le conte achevé | Amitié | 10 |
| `q_blanche_1` | `blanche_neige` | Une invitation pleine d'espoir | Histoire (DLC 3) | 1 |
| `q_blanche_2` | `blanche_neige` | Histoire d'un cœur brisé | Histoire (DLC 3) | 1 |
| `q_blanche_3` | `blanche_neige` | Mon royaume pour un cheval : Les Alpes enchantées | Amitié | 2 |
| `q_blanche_4` | `blanche_neige` | Mon royaume pour un cheval : Ravin ravissant | Amitié | 4 |
| `q_blanche_5` | `blanche_neige` | Avec tendresse et adresse | Amitié | 7 |
| `q_blanche_6` | `blanche_neige` | Faire la paix | Amitié | 10 |
| `q_clochette_1` | `clochette` | Poussière de fée | Histoire (DLC 3) | 1 |
| `q_clochette_2` | `clochette` | Bricolage féerique | Amitié | 2 |
| `q_clochette_3` | `clochette` | L'atelier de Florespérance | Amitié | 4 |
| `q_clochette_4` | `clochette` | Lueur d'espoir | Amitié | 7 |
| `q_clochette_5` | `clochette` | La magie des saisons | Amitié | 10 |
| `q_cruella_1` | `cruella` | Haute couture alpine | Histoire (DLC 3) | 1 |
| `q_cruella_2` | `cruella` | Taches et fourrures | Amitié | 2 |
| `q_cruella_3` | `cruella` | Défilé au Manoir | Amitié | 4 |
| `q_cruella_4` | `cruella` | Course effrénée | Amitié | 7 |
| `q_cruella_5` | `cruella` | La collection ultime | Amitié | 10 |
| `q_tigrou_1` | `tigrou` | Rebondissements au Ranch | Histoire (DLC 3) | 1 |
| `q_tigrou_2` | `tigrou` | Le secret du rebond | Amitié | 2 |
| `q_tigrou_3` | `tigrou` | Chasse au miel | Amitié | 4 |
| `q_tigrou_4` | `tigrou` | Le parcours d'obstacles | Amitié | 7 |
| `q_tigrou_5` | `tigrou` | Tigrou est unique en son genre | Amitié | 10 |

---

## 4. Notes techniques pour l'intégration en BDD

1. **Clés étrangères :**
   * `personnages.id_extension` $\rightarrow$ `extensions.id_extension`
   * `quetes_personnages.id_perso` $\rightarrow$ `personnages.id_perso`
2. **Gestion des horaires (US-10 / US-13 de ton projet) :**
   * Pour calculer la disponibilité en temps réel dans ton application, compare l'heure locale de l'appareil de l'utilisateur avec les plages `horaires_sommeil_maison` (statut *Indisponible / Chez lui*) et `horaires_restaurant_magasin` (statut *Chez Rémy* ou *Magasin de Picsou*). Par défaut, hors de ces créneaux, affiche *Dans la vallée / biome*.
3. **Évolutivité :**
   * Les personnages des packs les plus récents (*Honeyglow Woods*, *The Keepsake Sea*, et les mises à jour de fin 2026 comme Lilo) ont leurs entrées déjà créées dans la table `personnages` avec leurs identifiants prêts à recevoir leurs quêtes spécifiques dès leur ajout en jeu.