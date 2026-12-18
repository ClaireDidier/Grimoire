# US post-INVEST

Ces stories ont été recueillis lors d'entretiens avec les joueurs, puis recopiés tels quels.   
Les US qui étaient du ressort de l'éditeur du jeu ont été supprimées dans cette version, pour la constitution du backlog final.  
Elles ont été regroupées et leur critères d'acceptations ont été rédigé.  
Les US ont été complété avec les fonctionnalités choisi pendant le benchmark.  
Cette version des Users Story ne respecte pas forcément les critères INVEST qui sera la prochaine version des US.


## Contexte

**L'organisation** : Un projet étudiant individuel de développement d'un guide compagnon non officiel pour les joueurs de Disney Dreamlight Valley. L'application s'adresse à la communauté de joueurs (débutants comme avancés) qui cherchent à optimiser leur progression dans le jeu.



**La situation actuelle** : Actuellement, les joueurs doivent naviguer entre les wikis en ligne, des feuilles de calcules personnelles ou des forum pour trouver des aides de jeux et suivre son avancé dans le jeu. Cela entraîne des pertes temps pour les joueurs.


**Objectif métier** : Centraliser l'ensemble des données utiles du jeu (collections, joueurs, quêtes, aides) dans une unique interface afin de réduire le temps de recherche et d'aider le joueur à planifier ses sessions de jeu.


## Contraintes connues : 

* La RGPD s'applique.
* Le joueur ne doit pas être spoilé.
* Les aides ne doivent pas exploiter des failles du jeu.
* Aucune icône, illustration, logo ou typographie de Disney ou Gameloft ne doit être utilisé.
* Le nom de l'application ne doit pas contenir le nom du jeu.
* Les fonctionnalités ne doivent pas être payantes.
* L'application ne doit pas interagir avec le code et la mémoire du jeu.
* Un disclaimer doit être affiché : "Cette application est un guide non officiel développé par un fan. Elle n'est ni affiliée, ni approuvée, ni sponsorisée par Gameloft ou The Walt Disney Company. Tous les noms de personnages et marques associées sont la propriété de leurs détenteurs respectifs."


## Les users story

Remarque : les chiffres entre parenthèses correspondent aux US de la première version, qui ont été regroupé en une.  

**US-1** (2+3) **- Recettes**  
En tant que joueur,  
je veux voir toutes les recettes et les trier par catégories, extension et étoiles,  
afin de faire la recette qui correspond à ce que j'ai envie de faire.  
**Critères d’acceptation :** 
- Etant donné toutes les recettes du jeu, quand je clique sur un critère de tri, alors toutes les recettes sont affichées triées par ce critère.
- Etant donné que je suis sur l’écran des recettes du jeu, quand j’ouvre la page, alors je peux voir toutes les recettes du jeu (que j’ai débloqués ou non)  

**source :** Entretien
   
**US-2** (4+5+6+28+41+Benchmark) **- Fiche Personnages**  
En tant que joueur,  
je veux voir toutes les caractéristique associé à un personnage (niveau d’amitié actuel, leur activité associée, leurs nourritures préférée) et voir rapidement les personnages qui ne sont pas au niveau 10,
afin de connaître leurs aliments préférés du jour, les monter rapidement de niveau et gagner du temps.  
**Critères d’acceptation :**
- Etant donne que je suis sur l’écran des personnages du jeu, quand j’ouvre la page, alors je peux voir tous les personnages du jeu. 
- Etant donné tous les personnages du jeu, quand je clique sur un bouton, alors seulement les personnages qui ne sont pas au niveau 10 s’affichent.
- Etant donné tous les personnages du jeu, quand je clique sur une certaine activité, alors seulement les personnages de cette activité s’affichent.

**source :** Entretien + Benchmark

**US-3 - Suivi Personnages**  
En tant que joueur,  
je veux voir le suivi quotidien d'un personnage,  
afin de les monter rapidement de niveau et gagner du temps.  
**Critères d’acceptation :**
- Etant donné un personnage, quand je clique sur son profil, alors je peux voir ses cadeaux préférées du jour. 
- Etant donné que je suis sur la liste des personnages, quand je clique sur la fiche d’un personnage, alors je peux voir son niveau d’amitié actuel.
- Etant donné un personnage, quand je suis sur son profil, alors je peux valider les interactions quotidiennes que j'ai eu avec lui tout les jours.

**source :** Entretien + Benchmark

**US-4 - Valeur de vente**  
En tant que joueur,  
je veux que sur l'appli il y ait écrit la valeur de vente de chaque élément de la collection et pouvoir les trier par prix,  
afin de savoir revendre le plus rentable pour gagner des pièces.  
**Critères d’acceptation :** 
- Etant donné un article, alors je peux connaître son prix de vente
- Etant donné les articles du jeu, alors je peux les afficher dans l'ordre de leurs prix de vente.

**source :** Entretien + Benchmark

**US-5 - Calculateur de rentabilité**  
En tant que joueur,  
je veux un outil de calcul de rentabilité,  
afin de revendre les articles les plus rentable pour gagner des pièces.  
**Critères d’acceptation :** 
- Etant donné l'outil de calculteur, quand j'indique mes biomes débloqué, mes préférences dans le type de collection (gemmes, fruits, légumes, ...), mon temps de jeu, mon budget et en utilisant toutes les informations sur les personnages et animaux débloqués, alors je peux voir ce qui me sera le plus rentable.

**source :** Entretien + Benchmark

**US-6 - Énergie des aliments**  
En tant que joueur,  
je veux connaître l’énergie récupérée de chaque aliment et pouvoir trier les aliments par energie récupéré,  
afin de connaître combien j’ai besoin d’aliments pour mettre ma barre de vie au max.  
**Critères d’acceptation :** 
- Etant donné un aliment, alors je peux connaître l’énergie qu’il me donne si je le mange.
-Etant donné la listes des aliments, alors je peux les affiché dans l'ordre de leur énergie récupéré. 
- Etant donné un aliment, alors je peux savoir combien j’ai besoin d’en manger pour avoir ma barre de vie au max.  

**source :** Entretien

**US-7 - Suivi des articles possédés**  
En tant que joueur,  
je veux voir plus clairement les articles que j'ai déjà,  
afin de ne pas acheter 2 fois le même article.  
**Critères d’acceptation :** 
- Etant donné un article, alors je peux savoir si je l’ai déjà ou non. 

**source :** Entretien + Benchmark

**US-8 - Progression de complétude**  
En tant que joueur,  
je veux voir plus clairement ce que je possède dans chaque extensions,  
afin d'avoir une vision plus globale.  
**Critères d’acceptation :** 
- Etant donné une extension, quand la liste des extensions s'affiche, alors je vois directement ma progression dans chacune d'elle. 

**source :** Entretien + Benchmark

**US-9 - Inspirations de décoration**  
En tant que joueur,  
je veux pouvoir regarder des inspirations triées par voie des étoiles, par biomes, par type (quartier résidentiel ou style d’avatar),  
afin de les reproduire avec ce que j'ai comme meubles ou vêtements et de m'aider pour la décoration et les dreamsnap.  
**Critères d’acceptation :** 
- Etant donné une inspiration de décor, alors je peux la trier par voie des étoiles, par biomes et par type.
- Etant donné que je suis sur l’écran des inspirations, alors la liste des inspirations s’affiche.  
- Etant donnée l'onglet inspiration, alors je peux importer mes propres inspiration dans l'onglet.

**source :** Entretien

**US-10 - Quêtes**  
En tant que joueur,  
je veux pouvoir cliquer sur une quête de personnage et que ça affiche les étapes, comme les lieux mentionnés sans forcément avoir la réponse, et si je le veux, afficher la solution,  
afin de m'aider pour les quêtes, ne pas rester bloquer et gagner du temps.  
**Critères d’acceptation :** 
- Etant donné un personnage, quand je clique sur son profil, alors je peux voir ses quêtes.
- Etant donné un personnage, quand je clique sur une de ses quêtes, alors je peux voir ses étapes.
- Etant donne un personnage, quand je clique sur une de ses quêtes, alors je peux voir sa solution.  
- Etant donné les solutions du jeux masqué, quand j'effectue un clic, alors les solutions sont démasquées.

**source :** Entretien

**US-11 - Chat Dreamteam**  
En tant que joueur,  
je veux un chat avec mes amis de la dreamteam,  
afin de poser des questions et discuter avec les autres joueurs.  
**Critères d’acceptation :** 
- Etant donné l'onglet dreamteam, alors je peux inviter mes amis a rejoindre ma dreamteam ou a en rejoindre une existente.
- Etant donné une dreamteam, alors je peux discuter avec ses membres.  

**source :** Entretien

**US-12 - Localisation des personnages**  
En tant que joueur,  
je veux savoir où se trouvent les personnages dans la vallée,  
afin de ne pas perdre de temps à les chercher sur la carte et faire les quêtes de personnages indisponibles à un autre moment.  
**Critères d’acceptation :** 
- Etant donné un personnage, alors je peux voir où il se situe entre les restaurants, leur maison, le magasin, dans la vallée ou ne sont pas disponible.  

**source :** Entretien

**US-13 - Arbre de débloquage**  
En tant que joueur,  
je veux voir quel personnage permet de débloquer quoi,  
afin de savoir auprès de qui m'investir pour améliorer mes outils et débloquer des objets spécifiques.  
**Critères d’acceptation :** 
- Etant donné un personnage, alors je peux voir ce qu’il me permet de débloquer.  

**source :** Entretien

**US-14 - Missions de la Voie des étoiles**  
En tant que joueur,  
je veux avoir les missions dans la voie des étoiles sur une application à côté,  
afin de gagner du temps.  
**Critères d’acceptation :** 
- Etant donné une voie des étoiles, alors je peux voir les missions qui la compose.  

**source :** Entretien

**US-15 - Notifications d'entraide Dreamteam**  
En tant que joueur,  
je veux avoir des notifications quand quelqu'un demande quelque chose,  
afin de lancer le jeu pour lui donner si je l'ai.  
**Critères d’acceptation :** 
- Etant donné une dreamteam, quand quelqu’un fait une demande, alors je reçois une notification me l’indiquant.  

**source :** Entretien

**US-16 - Notifications d'événements**  
En tant que joueur,  
je veux avoir une notification s’il y a un nouvel événement,  
afin d'être tenue au courant.  
**Critères d’acceptation :** 
- Etant donné un nouvel événement, alors je reçois une notification me l’indiquant.  

**source :** Entretien

**US-17 - Fil d'actualité**  
En tant que joueur,  
je veux un fil d'actualité du jeu,  
afin de connaître les nouveautés du jeu.  
**Critères d’acceptation :** 
- Etant donné que je suis dans le fil d’actualité, alors les dernières nouveautés alimenté par l'administrateur s’affichent.  

**source :** Entretien

**US-18 - Codes cadeaux**  
En tant que joueur,  
je veux avoir les codes,  
afin de débloquer des compagnons.  
**Critères d’acceptation :** 
- Etant donné que je suis dans la section des codes, alors la liste des codes s’affiche.
- Etant donné que je suis dans la section des codes, quand je clique sur un code, alors la récompense débloquée associé s’affiche.  

**source :** Entretien

**US-19 - Caractéristiques des animaux**  
En tant que joueur,  
je veux voir la liste entière des animaux du jeu et connaître les spécificité de chacun,  
afin de les avoir comme compagnons.  
**Critères d’acceptation :** 
- Etant donné plusieurs animaux, quand tout les animaux s'affichent, alors je peux voir les différents coloris pour les différencier.
- Etant donné un compagnon, quand je clique sur son profil, alors je peux voir ce qu'il m'aide a ramasser.
- Etant donné un animal/compagnon, quand je clique sur son profil, alors je peux voir comment l'approcher et où l'obtenir. 
- Etant donné un animal, quand je clique sur son profil, alors je peux savoir ce que je dois lui donner à manger.

**source :** Entretien et benchmark

**US-20 - Suivi compagnon**  
En tant que joueur,  
je veux voir quels animaux j'ai en compagnon et où j'en suis dans les étapes pour le débloquer,  
afin de l'avoir comme compagnon et d'optimiser la progression des compagnons.  
**Critères d’acceptation :** 
- Etant donné un profil d'animal/compagnon, quand je clique sur un bouton, alors il est indiqué comme étant en ma possession.
- Etant donné un animal, alors je peux indiquer combien de fois je l’ai nourri avant de l’avoir débloqué.
- Etant donné un animal/compagnon, quand je clique sur l'icône, alors l'animal est indiqué comme déjà nourri pour la journée.

**source :** Entretien et benchmark

**US-21 - Compagnons et animaux**  
En tant que joueur,  
je veux voir seulement les animaux dont j'ai besoin selon une caractéristique spécifique,  
afin de choisi le meilleur compagnon pour m'accompagner.  
**Critères d’acceptation :** 
- Etant donné l'ensemble des animaux du jeu, quand je clique sur une caractéristique, alors seulement les animaux ayant cette caractéristique apparaissent. 

**source :** Entretien et benchmark

**US-22 - Carte des maisons**  
En tant que joueur,  
je veux une carte sur laquelle il y a les maisons de chaque personnage,  
afin de savoir quelle maison appartient à qui et de les retrouver sur le jeu.  
**Critères d’acceptation :** 
- Etant donné une carte, alors je peux voir où son placées les maisons de chaque personnage.  

**source :** Entretien

**US-23 - Checklist personnalisée**  
En tant que joueur,  
je veux une check liste que je défini moi-même à partir d’objectifs pré-créés,  
afin d’organiser ma session de jeu pour ne pas me perdre dans ce que j’ai à faire.  
**Critères d’acceptation :** 
- Etant donné ma checklist quand je clique sur une tâche, alors elle est marquée comme « terminée ».
- Etant donné ma check-list, quand je créé une tâche alors je peux en choisir une parmi des tâches déjà définies.  

**source :** Entretien

**US-24 - Progression du musée**  
En tant que joueur,  
je veux voir mon avancée dans le musée,  
afin de ne pas devoir rentrer dans le musée et perdre du temps.  
**Critères d’acceptation :** 
- Etant donné que je suis dans la section du musée, alors je peux voir mon pourcentage de progression et les éléments qui me manquent.  
- Etant donné que je suis dans la section musée, alors je peux cocher un élément comme étant exposé dans le musée.

**source :** Entretien

**US-25 - Historique des DreamSnaps**  
En tant que joueur,  
je veux voir toutes mes participations de dreamsnap (anciennes et nouvelles) avec leur photo et voir quels étaient mes gains,  
afin de voir l’évolution de mes dreamspnap, voir dans quels thèmes j’ai le mieux réussi et m’inspirer des choses que j’ai déjà fait et qui ont bien marché.  
**Critères d’acceptation :** 
- Etant donné un événement dreamsnap, alors je peux importer une photo de ma participation et combien de pierres de lunes j’ai gagné.
- Etant donné que je suis dans la section dreamsnap, alors je peux voir sur quel thème je suis le plus en réussite. 

**source :** Entretien

**US-26 - Récompenses des Voies des étoiles**  
En tant que joueur,  
je veux voir les différents cadeaux de toutes les voies des étoiles,  
afin de voir lesquels j’ai débloqué et lesquels j’ai manqué.  
**Critères d’acceptation :** 
- Etant donné une voie des étoiles, alors je peux voir les cadeaux qu’il y avait à gagner. 
- Etant donné le suivi des collections, alors je vois directement les cadeaux de la voie des étoile que je possède.

**source :** Entretien

**US-27 - Personnalisation de l'interface**  
En tant que joueur,  
je veux pouvoir organiser l’outil comme je veux,  
afin d’avoir mes outils préférés en premier dans l’application.  
**Critères d’acceptation :** 
- Etant donné l'écran d'accueil, alors je peux organiser l'ordre de mes outils selon mes préférences.  

**source :** Entretien

**US-28 - Collection des montures**  
En tant que joueur,  
je veux consulter la liste des montures que je possède,  
afin de centraliser leur gestion.  
**Critères d’acceptation :** 
- Etant donné une monture, quand je clique le bouton, alors la monture est indiqué comme étant en ma possession.  

**US-29 - Suivi des montures**  
En tant que joueur,  
je veux consulter la liste des montures et suivre leur progression,  
afin de pouvoir mieux les monter de niveau.  
**Critères d’acceptation :** 
- Etant donné que je suis dans l'onglet des montures, alors la liste des montures apparaît
- Etant donné une monture, quand je suis sur son profil, alors je peux valider les interactions quotidiennes que j'ai eu avec elle tout les jours.
- Etant donné une monture, quand je suis sur son profil, alors je peux voir son niveau d'amitié avec moi et son rôle.

**source :** Benchmark

**US-30 - Fiche des cultures**  
En tant que joueur,  
je veux consulter le coût d'achat des graines, le nombre de fois qu'il faut les arroser et le temps d'attente entre chaque arrosage,  
afin de planifier mes récoltes.  
**Critères d’acceptation :** 
- Etant donné une culture, quand clique sur sa fiche descriptive, alors je peux voir le prix de la graîne, le nombre de fois qu'il faut l'arroser et le temps d'attente entre chaque arrosage.  

**source :** Benchmark

**US-31 - Où trouver les ressources**  
En tant que joueur,  
je veux savoir où sont les différentes ressouces,  
afin de pouvoir en avoir rapidement.  
**Critères d’acceptation :** 
- Etant donné un ressource, quand je clique sur sa fiche descriptive, alors je peux voir où en trouver.  

**source :** Benchmark

**US-32 - Minuteur de jardin**  
En tant que joueur,  
je veux pouvoir lancer un minuteur dédié à mes plantations,  
afin d'être alerté dès que mes cultures ont besoin d'être arrosées ou récoltées.  
**Critères d’acceptation :** 
- Etant donné une culture, quand je clique sur le minuteur, alors un timer se lance et je reçoit une alerte quand il se fini.  

**source :** Benchmark

**US-33 - Aides de jeu**  
En tant que joueur,  
je veux avoir des conseils et astuces,  
afin de bien démarer mon aventure.  
**Critères d’acceptation :** 
- Etant donné que je sui dans le menu principal, quand je vais dans l'onglet "Aides", alors je peux accéder à plusieurs astuces pour bien profiter du jeu.  

**source :** Benchmark

**US-34 - Liste de cadeaux du jour**  
En tant que joueur,  
je veux avoir une liste des cadeaux du jour à donner aux personnages,  
afin de ne pas devoir tout le temps aller sur la fiche du personnage pour me souvenir de ce que je dois trouver.  
**Critères d’acceptation :** 
- Etant donné un personnage, quand je clique sur une icône "cadeau", alors je peux choisir parmi toutes les resources du jeu et celle-ci s'ajoute dans une "liste de courses" des cadeaux du jour à donner.  

**source :** Benchmark
