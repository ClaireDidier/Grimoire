# Base de Données : Disney Dreamlight Valley

Ce document contient les données du catalogue du jeu (Extensions, Personnages, Animaux, Ressources, Recettes et la table d'association `Contient`) formatées en tableaux Markdown pour faciliter l'importation dans ta base de données relationnelle.

> **Note sur la modélisation :** 
> * Les clés étrangères (`id_extension`) ont été ajoutées dans les tables concernées conformément aux cardinalités `(1,1)` de ton modèle conceptuel.
> * La valeur `NULL` indique que l'attribut ne s'applique pas à l'élément (ex. : le coût de graine pour un poisson).
> * L'attribut `ressources_necessaires` dans la table `Ressource` liste les matériaux requis si l'objet se fabrique à l'établi (sinon `NULL`).

---

## 1. Table `Extension`
**Attributs :** `id_extension` (PK), `nom_extension`, `type_extension`

| id_extension | nom_extension | type_extension |
| :--- | :--- | :--- |
| 1 | Disney Dreamlight Valley | Jeu de base |
| 2 | A Rift in Time | DLC Payant |
| 3 | The Storybook Vale | DLC Payant |

---

## 2. Table `Personnage`
**Attributs :** `id_perso` (PK), `nom`, `film`, `maison`, `mode_deblocage`, `horaires_sommeil_maison`, `horaires_restaurant`, `horaires_magasin`, `id_extension` (FK)

| id_perso | nom | film | maison | mode_deblocage | horaires_sommeil_maison | horaires_restaurant | horaires_magasin | id_extension |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Mickey Mouse | Mickey et ses amis | Maison de Mickey | Départ (Esplanade) | 22h00 - 02h00 | 08h00 - 10h00 / 16h00 - 18h00 | 12h00 - 14h00 | 1 |
| 2 | Minnie Mouse | Mickey et ses amis | Maison de Minnie | Quête de Mickey (Niv. 7) | 23h00 - 03h00 | 10h00 - 12h00 / 18h00 - 20h00 | 14h00 - 16h00 | 1 |
| 3 | Donald Duck | Mickey et ses amis | Bateau de Donald | Quête de Kristoff (Forêt du Courage) | 00h00 - 04h00 | 12h00 - 14h00 / 20h00 - 22h00 | 16h00 - 18h00 | 1 |
| 4 | Dingo | Mickey et ses amis | Maison de Dingo | Départ (Prairie Tranquille) | 21h00 - 01h00 | 06h00 - 08h00 / 14h00 - 16h00 | 10h00 - 12h00 | 1 |
| 5 | Picsou | La Bande à Picsou | Magasin de Picsou | Départ (Esplanade) | NULL (Toujours au magasin) | NULL | 00h00 - 23h59 | 1 |
| 6 | Daisy | Mickey et ses amis | Maison de Daisy | Quête de Mickey (Après Boutique) | 23h00 - 03h00 | 11h00 - 13h00 / 19h00 - 21h00 | 15h00 - 17h00 | 1 |
| 7 | Merlin | Merlin l'Enchanteur | Bibliothèque des Rêves | Départ (Prairie Tranquille) | 01h00 - 05h00 | 07h00 - 09h00 / 17h00 - 19h00 | 13h00 - 15h00 | 1 |
| 8 | Rémy | Ratatouille | Maison de Rémy | Royaume de Ratatouille | 18h00 - 22h00 | 06h00 - 12h00 / 13h00 - 17h00 | 12h00 - 13h00 | 1 |
| 9 | WALL-E | WALL-E | Camion de WALL-E | Royaume de WALL-E | 20h00 - 00h00 | 09h00 - 11h00 / 15h00 - 17h00 | 11h00 - 13h00 | 1 |
| 10 | Vaiana | Vaiana | Hutte de Vaiana | Royaume de Vaiana | 22h00 - 02h00 | 08h00 - 10h00 / 18h00 - 20h00 | 14h00 - 16h00 | 1 |
| 11 | Maui | Vaiana | Grotte de Maui | Royaume de Vaiana | 01h00 - 05h00 | 12h00 - 14h00 / 21h00 - 23h00 | 16h00 - 18h00 | 1 |
| 12 | Kristoff | La Reine des Neiges | Château de glace | Forêt du Courage (Histoire) | 23h00 - 03h00 | 07h00 - 09h00 / 19h00 - 21h00 | 13h00 - 15h00 | 1 |
| 13 | Anna | La Reine des Neiges | Château de glace | Royaume de La Reine des Neiges | 22h00 - 02h00 | 08h00 - 10h00 / 16h00 - 18h00 | 12h00 - 14h00 | 1 |
| 14 | Elsa | La Reine des Neiges | Grotte de glace | Quête d'Anna (Forêt du Courage) | 00h00 - 04h00 | 10h00 - 12h00 / 18h00 - 20h00 | 14h00 - 16h00 | 1 |
| 15 | Olaf | La Reine des Neiges | Château de glace | Hauteurs Glacées (Histoire) | 21h00 - 01h00 | 09h00 - 11h00 / 15h00 - 17h00 | 11h00 - 13h00 | 1 |
| 16 | Ariel | La Petite Sirène | Château d'Ariel | Quête de Dingo (Plage Enchantée) | 22h00 - 02h00 | 11h00 - 13h00 / 19h00 - 21h00 | 15h00 - 17h00 | 1 |
| 17 | Éric | La Petite Sirène | Château du Prince Éric | Quête d'Ursula (Niv. 10) | 23h00 - 03h00 | 08h00 - 10h00 / 17h00 - 19h00 | 13h00 - 15h00 | 1 |
| 18 | Ursula | La Petite Sirène | Repaire d'Ursula | Plage Enchantée (Grotte mystique) | 02h00 - 06h00 | 13h00 - 15h00 / 22h00 - 00h00 | 17h00 - 19h00 | 1 |
| 19 | Mère Gothel | Raiponce | Saule Géant | Bayou de la Confiance (Histoire) | 01h00 - 05h00 | 12h00 - 14h00 / 20h00 - 22h00 | 16h00 - 18h00 | 1 |
| 20 | Scar | Le Roi Lion | Cimetière d'éléphants | Plateau Ensoleillé (Histoire) | 03h00 - 07h00 | 14h00 - 16h00 / 23h00 - 01h00 | 18h00 - 20h00 | 1 |
| 21 | Simba | Le Roi Lion | Rocher des Lions | Royaume du Roi Lion | 23h00 - 03h00 | 09h00 - 11h00 / 18h00 - 20h00 | 14h00 - 16h00 | 1 |
| 22 | Nala | Le Roi Lion | Rocher des Lions | Royaume du Roi Lion | 22h00 - 02h00 | 07h00 - 09h00 / 16h00 - 18h00 | 12h00 - 14h00 | 1 |
| 23 | Timon | Le Roi Lion | Rocher des Lions | Quête de Simba & Nala (Niv. 10) | 00h00 - 04h00 | 11h00 - 13h00 / 19h00 - 21h00 | 15h00 - 17h00 | 1 |
| 24 | Pumbaa | Le Roi Lion | Rocher des Lions | Quête de Simba & Nala (Niv. 10) | 21h00 - 01h00 | 06h00 - 08h00 / 14h00 - 16h00 | 10h00 - 12h00 | 1 |
| 25 | Buzz l'Éclair | Toy Story | Camping-car de Buzz | Royaume de Toy Story | 22h00 - 02h00 | 08h00 - 10h00 / 17h00 - 19h00 | 13h00 - 15h00 | 1 |
| 26 | Woody | Toy Story | Manège de Woody | Royaume de Toy Story | 23h00 - 03h00 | 10h00 - 12h00 / 18h00 - 20h00 | 14h00 - 16h00 | 1 |
| 27 | Mirabel | Encanto | Mini-Casita | Poignée de porte dorée (Prairie) | 22h00 - 02h00 | 08h00 - 10h00 / 16h00 - 18h00 | 12h00 - 14h00 | 1 |
| 28 | Marraine la Fée | Cendrillon | Maison Citrouille | Terres Oubliées (Histoire) | 20h00 - 00h00 | 07h00 - 09h00 / 15h00 - 17h00 | 11h00 - 13h00 | 1 |
| 29 | Vanellope | Les Mondes de Ralph | Volcan de bonbons | Quête de Picsou (Château) | 02h00 - 06h00 | 13h00 - 15h00 / 21h00 - 23h00 | 17h00 - 19h00 | 1 |
| 30 | Belle | La Belle et la Bête | Château de la Bête | Royaume de La Belle et la Bête | 23h00 - 03h00 | 09h00 - 11h00 / 17h00 - 19h00 | 13h00 - 15h00 | 1 |
| 31 | La Bête | La Belle et la Bête | Château de la Bête | Royaume de La Belle et la Bête | 01h00 - 05h00 | 11h00 - 13h00 / 19h00 - 21h00 | 15h00 - 17h00 | 1 |
| 32 | Jack Skellington | L'Étrange Noël de M. Jack | Maison de Jack | Poupées gigognes (Terres Oubliées) | 04h00 - 08h00 | 15h00 - 17h00 / 23h00 - 01h00 | 19h00 - 21h00 | 1 |
| 33 | Bob Razowski | Monstres & Cie | Appartement de Bob et Sulli | Royaume de Monstres & Cie | 23h00 - 03h00 | 08h00 - 10h00 / 18h00 - 20h00 | 14h00 - 16h00 | 1 |
| 34 | Sulli | Monstres & Cie | Appartement de Bob et Sulli | Royaume de Monstres & Cie | 22h00 - 02h00 | 07h00 - 09h00 / 16h00 - 18h00 | 12h00 - 14h00 | 1 |
| 35 | Mulan | Mulan | Campement de Mulan | Royaume de Mulan | 22h00 - 02h00 | 08h00 - 10h00 / 17h00 - 19h00 | 13h00 - 15h00 | 1 |
| 36 | Mushu | Mulan | Campement de Mulan | Royaume de Mulan | 00h00 - 04h00 | 10h00 - 12h00 / 19h00 - 21h00 | 15h00 - 17h00 | 1 |
| 37 | Tiana | La Princesse et la Grenouille | Palais de Tiana | Quête de Rémy (Bayou) | 23h00 - 03h00 | 09h00 - 13h00 / 18h00 - 22h00 | 14h00 - 16h00 | 1 |
| 38 | Sally | L'Étrange Noël de M. Jack | Maison de Jack | Quête de Jack Skellington (Niv. 10) | 03h00 - 07h00 | 14h00 - 16h00 / 22h00 - 00h00 | 18h00 - 20h00 | 1 |
| 39 | EVE | WALL-E | Vaisseau d'EVE | Quête d'histoire (Port Antique) | 21h00 - 01h00 | 07h00 - 09h00 / 15h00 - 17h00 | 11h00 - 13h00 | 2 |
| 40 | Raiponce | Raiponce | Tour de Raiponce | Quête d'histoire (Méandres Sauvages) | 22h00 - 02h00 | 08h00 - 10h00 / 16h00 - 18h00 | 12h00 - 14h00 | 2 |
| 41 | Gaston | La Belle et la Bête | Campement de Gaston | Quête d'histoire (Dunes Scintillantes) | 00h00 - 04h00 | 11h00 - 13h00 / 19h00 - 21h00 | 15h00 - 17h00 | 2 |
| 42 | Oswald | Oswald le lapin chanceux | Cinéma d'Oswald | Quête d'histoire (Acte II) | 01h00 - 05h00 | 12h00 - 14h00 / 20h00 - 22h00 | 16h00 - 18h00 | 2 |
| 43 | Jafar | Aladdin | Palais du Sultan | Quête d'histoire (Acte III) | 03h00 - 07h00 | 14h00 - 16h00 / 22h00 - 00h00 | 18h00 - 20h00 | 2 |
| 44 | Mérida | Rebelle | Cottage de Mérida | Quête d'histoire (La Reliure) | 22h00 - 02h00 | 08h00 - 10h00 / 16h00 - 18h00 | 12h00 - 14h00 | 3 |
| 45 | Flynn Rider | Raiponce | Tour de Flynn | Quête d'histoire (Le Comté) | 23h00 - 03h00 | 09h00 - 11h00 / 17h00 - 19h00 | 13h00 - 15h00 | 3 |
| 46 | Hadès | Hercule | Temple d'Hadès | Quête d'histoire (Mythopie) | 02h00 - 06h00 | 13h00 - 15h00 / 21h00 - 23h00 | 17h00 - 19h00 | 3 |

---

## 3. Table `Animal`
**Attributs :** `id_animal` (PK), `nom`, `type`, `mode_deblocage`, `horaires_apparition`, `nourriture_favorite`, `approche`, `biome`, `id_extension` (FK)

| id_animal | nom | type | mode_deblocage | horaires_apparition | nourriture_favorite | approche | biome | id_extension |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Écureuil classique | Écureuil | Nourrissage (2 fois) | Lun-Dim (00h00 - 23h59) | Cacahuète | Approche directe | Esplanade | 1 |
| 2 | Écureuil noir | Écureuil | Nourrissage (2 fois) | Lun, Mer, Ven, Sam (00h00 - 23h59) | Cacahuète | Approche directe | Esplanade | 1 |
| 3 | Écureuil gris | Écureuil | Nourrissage (2 fois) | Mar, Jeu, Dim (00h00 - 23h59) | Cacahuète | Approche directe | Esplanade | 1 |
| 4 | Écureuil roux | Écureuil | Nourrissage (2 fois) | Lun, Mar, Jeu, Ven, Dim (00h00 - 23h59) | Cacahuète | Approche directe | Esplanade | 1 |
| 5 | Écureuil blanc | Écureuil | Nourrissage (2 fois) | Dimanche (00h00 - 06h00) | Cacahuète | Approche directe | Esplanade | 1 |
| 6 | Lapin classique | Lapin | Nourrissage (3 fois) | Lun-Dim (00h00 - 23h59) | Carotte | Poursuite (3 fois) | Prairie Tranquille | 1 |
| 7 | Lapin blanc | Lapin | Nourrissage (3 fois) | Lun, Mer, Ven, Sam (00h00 - 23h59) | Carotte | Poursuite (3 fois) | Prairie Tranquille | 1 |
| 8 | Lapin noir | Lapin | Nourrissage (3 fois) | Mar, Jeu, Dim (00h00 - 23h59) | Carotte | Poursuite (3 fois) | Prairie Tranquille | 1 |
| 9 | Lapin marron | Lapin | Nourrissage (3 fois) | Lun, Mer, Ven, Dim (00h00 - 23h59) | Carotte | Poursuite (3 fois) | Prairie Tranquille | 1 |
| 10 | Lapin calicot | Lapin | Nourrissage (3 fois) | Jeudi (08h00 - 14h00) | Carotte | Poursuite (3 fois) | Prairie Tranquille | 1 |
| 11 | Tortue de mer classique | Tortue | Nourrissage (3 fois) | Lun-Dim (00h00 - 23h59) | Algue | Attendre qu'elle sorte la tête | Plage Enchantée | 1 |
| 12 | Tortue de mer brune | Tortue | Nourrissage (3 fois) | Mar, Jeu, Sam, Dim (00h00 - 23h59) | Algue | Attendre qu'elle sorte la tête | Plage Enchantée | 1 |
| 13 | Tortue de mer violette | Tortue | Nourrissage (3 fois) | Lun, Mer, Ven (00h00 - 23h59) | Algue | Attendre qu'elle sorte la tête | Plage Enchantée | 1 |
| 14 | Tortue de mer blanche | Tortue | Nourrissage (3 fois) | Lun, Mar, Ven, Sam (00h00 - 23h59) | Algue | Attendre qu'elle sorte la tête | Plage Enchantée | 1 |
| 15 | Tortue de mer noire | Tortue | Nourrissage (3 fois) | Lundi (10h00 - 16h00) | Algue | Attendre qu'elle sorte la tête | Plage Enchantée | 1 |
| 16 | Raton laveur classique | Raton laveur | Nourrissage (4 fois) | Lun, Mar, Mer, Jeu, Ven, Sam, Dim (00h00 - 23h59) | Myrtille | 1-2-3 Soleil | Forêt du Courage | 1 |
| 17 | Raton laveur rouge | Raton laveur | Nourrissage (4 fois) | Mar, Jeu, Sam (00h00 - 23h59) | Myrtille | 1-2-3 Soleil | Forêt du Courage | 1 |
| 18 | Raton laveur noir | Raton laveur | Nourrissage (4 fois) | Lun, Ven, Dim (00h00 - 23h59) | Myrtille | 1-2-3 Soleil | Forêt du Courage | 1 |
| 19 | Raton laveur blanc | Raton laveur | Nourrissage (4 fois) | Mer, Sam, Dim (00h00 - 23h59) | Myrtille | 1-2-3 Soleil | Forêt du Courage | 1 |
| 20 | Raton laveur bleu | Raton laveur | Nourrissage (4 fois) | Mercredi (16h00 - 22h00) | Myrtille | 1-2-3 Soleil | Forêt du Courage | 1 |
| 21 | Crocodile classique | Crocodile | Nourrissage (4 fois) | Lun-Dim (00h00 - 23h59) | Homard | 1-2-3 Soleil | Bayou de la Confiance | 1 |
| 22 | Crocodile bleu | Crocodile | Nourrissage (4 fois) | Mar, Jeu, Dim (00h00 - 23h59) | Homard | 1-2-3 Soleil | Bayou de la Confiance | 1 |
| 23 | Crocodile doré | Crocodile | Nourrissage (4 fois) | Lun, Mer, Ven, Sam (00h00 - 23h59) | Homard | 1-2-3 Soleil | Bayou de la Confiance | 1 |
| 24 | Crocodile rouge | Crocodile | Nourrissage (4 fois) | Mar, Ven, Sam (00h00 - 23h59) | Homard | 1-2-3 Soleil | Bayou de la Confiance | 1 |
| 25 | Crocodile blanc | Crocodile | Nourrissage (4 fois) | Dimanche (18h00 - 00h00) | Homard | 1-2-3 Soleil | Bayou de la Confiance | 1 |
| 26 | Souimanga doré | Souimanga | Nourrissage (4 fois) | Lun-Dim (00h00 - 23h59) | Asclépiade orange | Poursuite (3 fois) | Plateau Ensoleillé | 1 |
| 27 | Souimanga émeraude | Souimanga | Nourrissage (4 fois) | Mar, Jeu, Sam (00h00 - 23h59) | Passion verte | Poursuite (3 fois) | Plateau Ensoleillé | 1 |
| 28 | Souimanga rouge | Souimanga | Nourrissage (4 fois) | Lun, Mer, Ven, Dim (00h00 - 23h59) | Broméliacée rouge | Poursuite (3 fois) | Plateau Ensoleillé | 1 |
| 29 | Souimanga turquoise | Souimanga | Nourrissage (4 fois) | Lun, Mar, Jeu, Sam (00h00 - 23h59) | Lys de la passion bleu | Poursuite (3 fois) | Plateau Ensoleillé | 1 |
| 30 | Souimanga orchidée | Souimanga | Nourrissage (4 fois) | Vendredi (09h00 - 15h00) | Impératrice rose | Poursuite (3 fois) | Plateau Ensoleillé | 1 |
| 31 | Renard classique | Renard | Nourrissage (5 fois) | Lun-Dim (00h00 - 23h59) | Esturgeon blanc | Poursuite (3 fois) | Hauteurs Glacées | 1 |
| 32 | Renard noir | Renard | Nourrissage (5 fois) | Lun, Mer, Ven (00h00 - 23h59) | Esturgeon blanc | Poursuite (3 fois) | Hauteurs Glacées | 1 |
| 33 | Renard bleu | Renard | Nourrissage (5 fois) | Mar, Jeu, Dim (00h00 - 23h59) | Esturgeon blanc | Poursuite (3 fois) | Hauteurs Glacées | 1 |
| 34 | Renard blanc | Renard | Nourrissage (5 fois) | Lun, Jeu, Sam, Dim (00h00 - 23h59) | Esturgeon blanc | Poursuite (3 fois) | Hauteurs Glacées | 1 |
| 35 | Renard rouge | Renard | Nourrissage (5 fois) | Samedi (02h00 - 08h00) | Esturgeon blanc | Poursuite (3 fois) | Hauteurs Glacées | 1 |
| 36 | Corbeau classique | Corbeau | Nourrissage (5 fois) | Lun-Dim (00h00 - 23h59) | Tout plat 5 étoiles | Attendre qu'il arrête de tourner | Terres Oubliées | 1 |
| 37 | Corbeau blanc | Corbeau | Nourrissage (5 fois) | Mar, Jeu, Dim (00h00 - 23h59) | Tout plat 5 étoiles | Attendre qu'il arrête de tourner | Terres Oubliées | 1 |
| 38 | Corbeau rouge | Corbeau | Nourrissage (5 fois) | Lun, Mer, Ven (00h00 - 23h59) | Tout plat 5 étoiles | Attendre qu'il arrête de tourner | Terres Oubliées | 1 |
| 39 | Corbeau bleu | Corbeau | Nourrissage (5 fois) | Mer, Ven, Sam (00h00 - 23h59) | Tout plat 5 étoiles | Attendre qu'il arrête de tourner | Terres Oubliées | 1 |
| 40 | Corbeau marron | Corbeau | Nourrissage (5 fois) | Mardi (18h00 - 00h00) | Tout plat 5 étoiles | Attendre qu'il arrête de tourner | Terres Oubliées | 1 |
| 41 | Singe classique | Singe | Nourrissage (3 fois) | Lun-Dim (00h00 - 23h59) | Banana Split | Poursuite (3 fois) | Port Antique | 2 |
| 42 | Singe rouge et beige | Singe | Nourrissage (3 fois) | Lun, Mer, Ven, Dim (00h00 - 23h59) | Banana Split | Poursuite (3 fois) | Port Antique | 2 |
| 43 | Singe noir et gris | Singe | Nourrissage (3 fois) | Mar, Jeu, Sam (00h00 - 23h59) | Banana Split | Poursuite (3 fois) | Port Antique | 2 |
| 44 | Singe bleu et blanc | Singe | Nourrissage (3 fois) | Lun, Jeu, Ven (00h00 - 23h59) | Banana Split | Poursuite (3 fois) | Port Antique | 2 |
| 45 | Singe beige | Singe | Nourrissage (3 fois) | Mer, Sam, Dim (00h00 - 23h59) | Banana Split | Poursuite (3 fois) | Port Antique | 2 |
| 46 | Cobra classique | Cobra | Nourrissage (4 fois) | Lun-Dim (00h00 - 23h59) | Œuf | 1-2-3 Soleil | Dunes Scintillantes | 2 |
| 47 | Cobra rose et jaune | Cobra | Nourrissage (4 fois) | Lun, Mer, Ven (00h00 - 23h59) | Œuf | 1-2-3 Soleil | Dunes Scintillantes | 2 |
| 48 | Cobra rouge et blanc | Cobra | Nourrissage (4 fois) | Mar, Jeu, Dim (00h00 - 23h59) | Œuf | 1-2-3 Soleil | Dunes Scintillantes | 2 |
| 49 | Cobra bleu et rouge | Cobra | Nourrissage (4 fois) | Mer, Sam (00h00 - 23h59) | Œuf | 1-2-3 Soleil | Dunes Scintillantes | 2 |
| 50 | Cobra vert et blanc | Cobra | Nourrissage (4 fois) | Jeudi (06h00 - 12h00) | Œuf | 1-2-3 Soleil | Dunes Scintillantes | 2 |
| 51 | Capybara classique | Capybara | Nourrissage (3 fois) | Lun-Dim (00h00 - 23h59) | Chou | Approche directe | Méandres Sauvages | 2 |
| 52 | Capybara rayé | Capybara | Nourrissage (3 fois) | Mar, Jeu, Sam (00h00 - 23h59) | Chou | Approche directe | Méandres Sauvages | 2 |
| 53 | Capybara blanc et marron | Capybara | Nourrissage (3 fois) | Lun, Mer, Ven (00h00 - 23h59) | Chou | Approche directe | Méandres Sauvages | 2 |
| 54 | Capybara gris et blanc | Capybara | Nourrissage (3 fois) | Lun, Jeu, Dim (00h00 - 23h59) | Chou | Approche directe | Méandres Sauvages | 2 |
| 55 | Capybara rouge et blanc | Capybara | Nourrissage (3 fois) | Samedi (12h00 - 18h00) | Chou | Approche directe | Méandres Sauvages | 2 |
| 56 | Capybara noir et blanc | Capybara | Nourrissage (3 fois) | Mar, Ven, Dim (00h00 - 23h59) | Chou | Approche directe | Méandres Sauvages | 2 |
| 57 | Hibou brun | Hibou | Nourrissage (3 fois) | Lun-Dim (00h00 - 23h59) | Orge | Approche directe | La Reliure | 3 |
| 58 | Hibou clair | Hibou | Nourrissage (3 fois) | Mar, Jeu, Sam (00h00 - 23h59) | Orge | Approche directe | La Reliure | 3 |
| 59 | Hibou foncé | Hibou | Nourrissage (3 fois) | Lun, Mer, Ven (00h00 - 23h59) | Orge | Approche directe | La Reliure | 3 |
| 60 | Hibou violet | Hibou | Nourrissage (3 fois) | Mer, Sam, Dim (00h00 - 23h59) | Orge | Approche directe | La Reliure | 3 |
| 61 | Hibou blanc | Hibou | Nourrissage (3 fois) | Dimanche (00h00 - 06h00) | Orge | Approche directe | La Reliure | 3 |
| 62 | Dragon vert | Dragon | Nourrissage (4 fois) | Lun-Dim (00h00 - 23h59) | Magma / Glace pure | Attendre qu'il se calme | Le Comté | 3 |
| 63 | Dragon rouge | Dragon | Nourrissage (4 fois) | Lun, Mer, Ven (00h00 - 23h59) | Magma / Glace pure | Attendre qu'il se calme | Le Comté | 3 |
| 64 | Dragon violet | Dragon | Nourrissage (4 fois) | Mar, Jeu, Sam (00h00 - 23h59) | Magma / Glace pure | Attendre qu'il se calme | Le Comté | 3 |
| 65 | Dragon bleu | Dragon | Nourrissage (4 fois) | Mer, Dim (00h00 - 23h59) | Magma / Glace pure | Attendre qu'il se calme | Le Comté | 3 |
| 66 | Dragon doré | Dragon | Nourrissage (4 fois) | Samedi (12h00 - 18h00) | Magma / Glace pure | Attendre qu'il se calme | Le Comté | 3 |
| 67 | Pégase rose | Pégase | Nourrissage (4 fois) | Lun-Dim (00h00 - 23h59) | Tout plat végétarien 4 étoiles | Poursuite (3 fois) | Mythopie | 3 |
| 68 | Pégase bleu | Pégase | Nourrissage (4 fois) | Mar, Jeu, Sam (00h00 - 23h59) | Tout plat végétarien 4 étoiles | Poursuite (3 fois) | Mythopie | 3 |
| 69 | Pégase jaune | Pégase | Nourrissage (4 fois) | Lun, Mer, Ven (00h00 - 23h59) | Tout plat végétarien 4 étoiles | Poursuite (3 fois) | Mythopie | 3 |
| 70 | Pégase noir et rose | Pégase | Nourrissage (4 fois) | Dimanche (18h00 - 00h00) | Tout plat végétarien 4 étoiles | Poursuite (3 fois) | Mythopie | 3 |
| 71 | Pégase pêche | Pégase | Nourrissage (4 fois) | Mer, Ven, Dim (00h00 - 23h59) | Tout plat végétarien 4 étoiles | Poursuite (3 fois) | Mythopie | 3 |

---

## 4. Table `Ressource`
**Attributs :** `id_ressource` (PK), `nom`, `type`, `valeur_achat`, `valeur_vente`, `energie`, `cout_graine`, `nb_arrosages`, `temps_pousse`, `ressources_necessaires`, `id_extension` (FK)

| id_ressource | nom | type | valeur_achat | valeur_vente | energie | cout_graine | nb_arrosages | temps_pousse | ressources_necessaires | id_extension |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Pomme | Fruit | NULL | 25 | 300 | NULL | NULL | NULL | NULL | 1 |
| 2 | Banane | Fruit | NULL | 29 | 350 | NULL | NULL | NULL | NULL | 1 |
| 3 | Myrtille | Fruit | NULL | 29 | 350 | NULL | NULL | NULL | NULL | 1 |
| 4 | Framboise | Fruit | NULL | 21 | 250 | NULL | NULL | NULL | NULL | 1 |
| 5 | Citron | Fruit | NULL | 33 | 390 | NULL | NULL | NULL | NULL | 1 |
| 6 | Noix de coco | Fruit | NULL | 42 | 500 | NULL | NULL | NULL | NULL | 1 |
| 7 | Cerise | Fruit | NULL | 42 | 500 | NULL | NULL | NULL | NULL | 1 |
| 8 | Groseille | Fruit | NULL | 50 | 600 | NULL | NULL | NULL | NULL | 1 |
| 9 | Grain de café | Fruit | NULL | 36 | 435 | NULL | NULL | NULL | NULL | 1 |
| 10 | Blé | Céréale | 3 | 2 | 25 | 1 | 1 | 1 min | NULL | 1 |
| 11 | Canne à sucre | Sucrerie | 29 | 19 | 50 | 5 | 1 | 7 min | NULL | 1 |
| 12 | Riz | Céréale | 92 | 61 | 80 | 35 | 2 | 50 min | NULL | 1 |
| 13 | Maïs | Légume | 24 | 16 | 30 | 15 | 2 | 12 min | NULL | 1 |
| 14 | Carotte | Légume | 66 | 44 | 55 | 10 | 1 | 15 min | NULL | 1 |
| 15 | Tomate | Légume | 33 | 22 | 35 | 8 | 2 | 25 min | NULL | 1 |
| 16 | Oignon | Légume | 255 | 170 | 190 | 50 | 2 | 1 h 15 | NULL | 1 |
| 17 | Pomme de terre | Légume | 189 | 126 | 145 | 55 | 3 | 35 min | NULL | 1 |
| 18 | Laitue | Légume | 12 | 8 | 20 | 3 | 1 | 3 min | NULL | 1 |
| 19 | Citrouille | Légume | NULL | 664 | 250 | 275 | 2 | 4 h 00 | NULL | 1 |
| 20 | Gombo | Légume | 171 | 114 | 135 | 135 | 1 | 2 h 00 | NULL | 1 |
| 21 | Aubergine | Légume | 462 | 308 | 450 | 95 | 2 | 3 h 00 | NULL | 1 |
| 22 | Courgette | Légume | 78 | 52 | 65 | 30 | 2 | 40 min | NULL | 1 |
| 23 | Poivron | Légume | 50 | 33 | 45 | 12 | 1 | 15 min | NULL | 1 |
| 24 | Épinards | Légume | 62 | 41 | 55 | 45 | 3 | 1 h 00 | NULL | 1 |
| 25 | Concombre | Légume | 239 | 159 | 180 | 40 | 2 | 1 h 15 | NULL | 1 |
| 26 | Asperge | Légume | 200 | 133 | 155 | 150 | 2 | 2 h 15 | NULL | 1 |
| 27 | Piment | Légume | 117 | 78 | 100 | 20 | 1 | 45 min | NULL | 1 |
| 28 | Champignon | Légume | NULL | 30 | 95 | NULL | NULL | NULL | NULL | 1 |
| 29 | Ail | Épice | NULL | 60 | 120 | NULL | NULL | NULL | NULL | 1 |
| 30 | Basilic | Épice | NULL | 25 | 85 | NULL | NULL | NULL | NULL | 1 |
| 31 | Origan | Épice | NULL | 20 | 75 | NULL | NULL | NULL | NULL | 1 |
| 32 | Menthe | Épice | NULL | 80 | 145 | NULL | NULL | NULL | NULL | 1 |
| 33 | Gingembre | Épice | NULL | 100 | 175 | NULL | NULL | NULL | NULL | 1 |
| 34 | Vanille | Épice | NULL | 60 | 120 | NULL | NULL | NULL | NULL | 1 |
| 35 | Fève de cacao | Sucrerie | NULL | 50 | 550 | NULL | NULL | NULL | NULL | 1 |
| 36 | Beurre | Produit laitier | 190 | 190 | 380 | NULL | NULL | NULL | NULL | 1 |
| 37 | Lait | Produit laitier | 230 | 230 | 435 | NULL | NULL | NULL | NULL | 1 |
| 38 | Fromage | Produit laitier | 180 | 180 | 360 | NULL | NULL | NULL | NULL | 1 |
| 39 | Œuf | Produit laitier | 220 | 220 | 415 | NULL | NULL | NULL | NULL | 1 |
| 40 | Cacahuète | Produit laitier | 200 | 200 | 390 | NULL | NULL | NULL | NULL | 1 |
| 41 | Gadoue | Produit laitier | 150 | 150 | 300 | NULL | NULL | NULL | NULL | 1 |
| 42 | Bar | Poisson | NULL | 25 | 150 | NULL | NULL | NULL | NULL | 1 |
| 43 | Saumon | Poisson | NULL | 150 | 500 | NULL | NULL | NULL | NULL | 1 |
| 44 | Thon | Poisson | NULL | 95 | 350 | NULL | NULL | NULL | NULL | 1 |
| 45 | Homard | Fruit de mer | NULL | 950 | 1600 | NULL | NULL | NULL | NULL | 1 |
| 46 | Crevette | Fruit de mer | NULL | 300 | 750 | NULL | NULL | NULL | NULL | 1 |
| 47 | Crabe | Fruit de mer | NULL | 600 | 1200 | NULL | NULL | NULL | NULL | 1 |
| 48 | Fugu | Poisson | NULL | 900 | 1700 | NULL | NULL | NULL | NULL | 1 |
| 49 | Baudroie | Poisson | NULL | 1500 | 2000 | NULL | NULL | NULL | NULL | 1 |
| 50 | Esturgeon blanc | Poisson | NULL | 1200 | 1800 | NULL | NULL | NULL | NULL | 1 |
| 51 | Algue | Matériau | NULL | 20 | 25 | NULL | NULL | NULL | NULL | 1 |
| 52 | Bois tendre | Matériau | NULL | 5 | NULL | NULL | NULL | NULL | NULL | 1 |
| 53 | Bois dur | Matériau | NULL | 10 | NULL | NULL | NULL | NULL | NULL | 1 |
| 54 | Bois sec | Matériau | NULL | 15 | NULL | NULL | NULL | NULL | NULL | 1 |
| 55 | Bois sombre | Matériau | NULL | 25 | NULL | NULL | NULL | NULL | NULL | 1 |
| 56 | Pierre | Matériau | NULL | 2 | NULL | NULL | NULL | NULL | NULL | 1 |
| 57 | Sable | Matériau | NULL | 6 | NULL | NULL | NULL | NULL | NULL | 1 |
| 58 | Argile | Matériau | NULL | 20 | NULL | NULL | NULL | NULL | NULL | 1 |
| 59 | Minerai de fer | Matériau | NULL | 25 | NULL | NULL | NULL | NULL | NULL | 1 |
| 60 | Minerai d'or | Matériau | NULL | 50 | NULL | NULL | NULL | NULL | NULL | 1 |
| 61 | Charbon | Matériau | NULL | 5 | NULL | NULL | NULL | NULL | NULL | 1 |
| 62 | Verre | Matériau fabriqué | NULL | 35 | NULL | NULL | NULL | NULL | 5 Sable, 1 Charbon | 1 |
| 63 | Lingot de fer | Matériau fabriqué | NULL | 150 | NULL | NULL | NULL | NULL | 5 Minerai de fer, 1 Charbon | 1 |
| 64 | Lingot d'or | Matériau fabriqué | NULL | 300 | NULL | NULL | NULL | NULL | 5 Minerai d'or, 1 Charbon | 1 |
| 65 | Brique | Matériau fabriqué | NULL | 120 | NULL | NULL | NULL | NULL | 5 Argile, 1 Charbon | 1 |
| 66 | Fibre | Matériau fabriqué | NULL | 10 | NULL | NULL | NULL | NULL | 1 Algue | 1 |
| 67 | Corde | Matériau fabriqué | NULL | 80 | NULL | NULL | NULL | NULL | 8 Fibre | 1 |
| 68 | Tissu | Matériau fabriqué | NULL | 125 | NULL | NULL | NULL | NULL | 5 Coton | 1 |
| 69 | Émeraude | Gemme | NULL | 325 | NULL | NULL | NULL | NULL | NULL | 1 |
| 70 | Rubis | Gemme | NULL | 500 | NULL | NULL | NULL | NULL | NULL | 1 |
| 71 | Saphir | Gemme | NULL | 500 | NULL | NULL | NULL | NULL | NULL | 1 |
| 72 | Diamant | Gemme | NULL | 600 | NULL | NULL | NULL | NULL | NULL | 1 |
| 73 | Campanule violette | Fleur | NULL | 28 | NULL | NULL | NULL | NULL | NULL | 1 |
| 74 | Pissenlit | Fleur | NULL | 16 | NULL | NULL | NULL | NULL | NULL | 1 |
| 75 | Chou | Légume | 250 | 166 | 210 | 70 | 2 | 1 h 00 | NULL | 2 |
| 76 | Ananas | Fruit | NULL | 55 | 650 | 45 | 2 | 3 h 00 | NULL | 2 |
| 77 | Cannelle | Épice | NULL | 45 | 110 | NULL | NULL | NULL | NULL | 2 |
| 78 | Orge | Céréale | 30 | 20 | 40 | 15 | 1 | 15 min | NULL | 3 |
| 79 | Olive | Fruit | NULL | 38 | 420 | NULL | NULL | NULL | NULL | 3 |
| 80 | Ambrosia | Épice | NULL | 120 | 200 | NULL | NULL | NULL | NULL | 3 |
| 901 | N'importe quel légume | Catégorie générique | NULL | NULL | NULL | NULL | NULL | NULL | NULL | 1 |
| 902 | N'importe quel fruit | Catégorie générique | NULL | NULL | NULL | NULL | NULL | NULL | NULL | 1 |
| 903 | N'importe quel poisson | Catégorie générique | NULL | NULL | NULL | NULL | NULL | NULL | NULL | 1 |
| 904 | N'importe quelle épice | Catégorie générique | NULL | NULL | NULL | NULL | NULL | NULL | NULL | 1 |
| 905 | N'importe quel fruit de mer | Catégorie générique | NULL | NULL | NULL | NULL | NULL | NULL | NULL | 1 |

---

## 5. Table `Recette`
**Attributs :** `id_recette` (PK), `nom`, `categorie`, `nb_etoile`, `energie`, `valeur_vente`, `id_extension` (FK)

| id_recette | nom | categorie | nb_etoile | energie | valeur_vente | id_extension |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Salade | Entrée | 1 | 70 | 10 | 1 |
| 2 | Crackers | Entrée | 1 | 72 | 2 | 1 |
| 3 | Purée | Entrée | 1 | 212 | 163 | 1 |
| 4 | Soupe de tomates | Entrée | 1 | 84 | 28 | 1 |
| 5 | Légumes grillés | Entrée | 1 | 70 | 10 | 1 |
| 6 | Plateau de fromages | Entrée | 1 | 482 | 234 | 1 |
| 7 | Salade copieuse | Entrée | 2 | 117 | 20 | 1 |
| 8 | Soupe à l'oignon | Entrée | 3 | 693 | 478 | 1 |
| 9 | Gaspacho | Entrée | 4 | 435 | 341 | 1 |
| 10 | Bouillabaisse | Entrée | 5 | 2114 | 1200 | 1 |
| 11 | Pâtes | Plat | 2 | 116 | 31 | 1 |
| 12 | Pizza Margherita | Plat | 4 | 753 | 312 | 1 |
| 13 | Ratatouille | Plat | 5 | 855 | 380 | 1 |
| 14 | Kebab de thon | Plat | 4 | 864 | 387 | 1 |
| 15 | Sandwich au beurre de cacahuète | Plat | 2 | 562 | 262 | 1 |
| 16 | Fugu vapeur | Plat | 3 | 3668 | 1500 | 1 |
| 17 | Soufflé | Plat | 4 | 2386 | 1230 | 1 |
| 18 | Hamburger | Plat | 3 | 531 | 222 | 1 |
| 19 | Salade de fruits | Dessert | 1 | 445 | 32 | 1 |
| 20 | Pomme d'amour | Dessert | 2 | 476 | 57 | 1 |
| 21 | Crêpes | Dessert | 3 | 1234 | 620 | 1 |
| 22 | Gâteau d'anniversaire | Dessert | 5 | 2310 | 749 | 1 |
| 23 | Banana Split | Dessert | 5 | 1756 | 685 | 1 |
| 24 | Glace à la vanille | Dessert | 3 | 986 | 487 | 1 |
| 25 | Latte | Dessert | 2 | 1110 | 345 | 1 |
| 26 | Moka | Dessert | 3 | 1830 | 410 | 1 |
| 27 | Salade de chou | Entrée | 2 | 350 | 240 | 2 |
| 28 | Tarte à l'ananas | Dessert | 3 | 1120 | 115 | 2 |
| 29 | Bouillie d'orge | Plat | 2 | 580 | 310 | 3 |
| 30 | Pain aux olives | Entrée | 2 | 610 | 65 | 3 |

---

## 6. Table d'association `Contient` (Ingrédients par Recette)
**Attributs :** `id_recette` (PK, FK), `id_ressource` (PK, FK)

| id_recette | nom_recette *(indicatif)* | id_ressource | nom_ressource *(indicatif)* |
| :--- | :--- | :--- | :--- |
| 1 | Salade | 18 | Laitue |
| 2 | Crackers | 10 | Blé |
| 3 | Purée | 17 | Pomme de terre |
| 4 | Soupe de tomates | 15 | Tomate |
| 5 | Légumes grillés | 901 | N'importe quel légume |
| 6 | Plateau de fromages | 38 | Fromage |
| 7 | Salade copieuse | 18 | Laitue |
| 7 | Salade copieuse | 901 | N'importe quel légume |
| 8 | Soupe à l'oignon | 16 | Oignon |
| 8 | Soupe à l'oignon | 38 | Fromage |
| 8 | Soupe à l'oignon | 904 | N'importe quelle épice |
| 9 | Gaspacho | 25 | Concombre |
| 9 | Gaspacho | 15 | Tomate |
| 9 | Gaspacho | 16 | Oignon |
| 9 | Gaspacho | 904 | N'importe quelle épice |
| 10 | Bouillabaisse | 46 | Crevette |
| 10 | Bouillabaisse | 15 | Tomate |
| 10 | Bouillabaisse | 901 | N'importe quel légume |
| 10 | Bouillabaisse | 905 | N'importe quel fruit de mer |
| 11 | Pâtes | 10 | Blé |
| 11 | Pâtes | 15 | Tomate |
| 12 | Pizza Margherita | 10 | Blé |
| 12 | Pizza Margherita | 15 | Tomate |
| 12 | Pizza Margherita | 38 | Fromage |
| 12 | Pizza Margherita | 904 | N'importe quelle épice |
| 13 | Ratatouille | 15 | Tomate |
| 13 | Ratatouille | 21 | Aubergine |
| 13 | Ratatouille | 22 | Courgette |
| 13 | Ratatouille | 16 | Oignon |
| 13 | Ratatouille | 904 | N'importe quelle épice |
| 14 | Kebab de thon | 44 | Thon |
| 14 | Kebab de thon | 16 | Oignon |
| 14 | Kebab de thon | 5 | Citron |
| 14 | Kebab de thon | 901 | N'importe quel légume |
| 15 | Sandwich au beurre de cacahuète | 40 | Cacahuète |
| 15 | Sandwich au beurre de cacahuète | 10 | Blé |
| 16 | Fugu vapeur | 48 | Fugu |
| 16 | Fugu vapeur | 33 | Gingembre |
| 16 | Fugu vapeur | 29 | Ail |
| 17 | Soufflé | 38 | Fromage |
| 17 | Soufflé | 39 | Œuf |
| 17 | Soufflé | 37 | Lait |
| 17 | Soufflé | 36 | Beurre |
| 18 | Hamburger | 10 | Blé |
| 18 | Hamburger | 901 | N'importe quel légume |
| 18 | Hamburger | 903 | N'importe quel poisson |
| 19 | Salade de fruits | 902 | N'importe quel fruit |
| 20 | Pomme d'amour | 1 | Pomme |
| 20 | Pomme d'amour | 11 | Canne à sucre |
| 21 | Crêpes | 10 | Blé |
| 21 | Crêpes | 39 | Œuf |
| 21 | Crêpes | 37 | Lait |
| 22 | Gâteau d'anniversaire | 35 | Fève de cacao |
| 22 | Gâteau d'anniversaire | 10 | Blé |
| 22 | Gâteau d'anniversaire | 11 | Canne à sucre |
| 22 | Gâteau d'anniversaire | 39 | Œuf |
| 22 | Gâteau d'anniversaire | 36 | Beurre |
| 23 | Banana Split | 41 | Gadoue |
| 23 | Banana Split | 2 | Banane |
| 23 | Banana Split | 37 | Lait |
| 23 | Banana Split | 11 | Canne à sucre |
| 23 | Banana Split | 902 | N'importe quel fruit |
| 24 | Glace à la vanille | 41 | Gadoue |
| 24 | Glace à la vanille | 37 | Lait |
| 24 | Glace à la vanille | 11 | Canne à sucre |
| 24 | Glace à la vanille | 34 | Vanille |
| 25 | Latte | 9 | Grain de café |
| 25 | Latte | 37 | Lait |
| 26 | Moka | 9 | Grain de café |
| 26 | Moka | 37 | Lait |
| 26 | Moka | 35 | Fève de cacao |
| 27 | Salade de chou | 75 | Chou |
| 27 | Salade de chou | 14 | Carotte |
| 28 | Tarte à l'ananas | 76 | Ananas |
| 28 | Tarte à l'ananas | 10 | Blé |
| 28 | Tarte à l'ananas | 36 | Beurre |
| 29 | Bouillie d'orge | 78 | Orge |
| 29 | Bouillie d'orge | 37 | Lait |
| 30 | Pain aux olives | 79 | Olive |
| 30 | Pain aux olives | 10 | Blé |