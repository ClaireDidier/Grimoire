# Routes



### Extensions

(GET) Lister les extension

&#x09;Entrée : aucune

&#x09;Sortie : (JSON) Liste des extensions



### Biomes

(GET) Lister les biomes

&#x09;Entrée : aucune

&#x09;Sortie : (JSON) Liste des biomes



### Animaux

(GET) Lister les animaux et récupérer leur infos

&#x09;Entrée : (biome, non\_possede, dispo\_aujourdhui) 

&#x09;Sortie : (JSON) Liste des animaux

(PUT) mettre à jour la sauvegarde d'un animal

\- possede

\- nombre de fois nourri

\- nourri aujourd'hui (mise à jour auto tout les jours)

\- niveau amitié

&#x09;Entrée : id (nb\_fois\_nourri >=0 / possede / nourri\_aujourd'hui / niveau\_amitie) 

&#x09;Sortie : 200 OK / 400 Bad Request / 404 Not Found



### Personnages

(GET) Lister les personnages et récupérer leur infos

&#x09;Entrée : (rôle, niveau\_pas\_10)

&#x09;Sortie : (JSON) Liste des personnages

(GET) Récupérer les informations d'un personnage

&#x09;Entrée : id

&#x09;Sortie : 200 OK / 404 Not Found

(PUT) Mettre à jour la sauvegarde d'un personnage 

\- possédé

\- niveau amitié

\- discussion quotidienne (mise à jour auto tout les jours)

\- cadeaux journalier (mise à jour auto tout les jours)

\- validation cadeau journalier (mise à jour auto tout les jours)

&#x09;Entrée : id (possede, niveau\_amitie, discussion\_quotidienne, cadeau1, cadeau1\_valide, cadeau2, cadeau2\_valide, cadeau3, cadeau3\_valide)

&#x09;Sortie : 200 OK : (JSON) Info du perso / 400 Bad Request / 404 Not Found



### Ressources

(GET) Lister les ressources et récupérer leur infos

&#x09;Entrée : (categorie, biome, recherche texte)

&#x09;Sortie : (JSON) Liste des ressources

(PUT) Cocher si une ressource a été obtenue

&#x09;Entrée : id (obtenu)

&#x09;Sortie : 200 OK / 400 Bad Request / 404 Not Found



### Recettes

(GET) Lister les recettes et récupérer leur infos y compris dans contient

&#x09;Entrée : (categorie, etoile, recherche texte)

&#x09;Sortie : (JSON) Liste des recettes

(PUT) Cocher si une recette a été obtenue

&#x09;Entrée : id (obtenu)

&#x09;Sortie : 200 OK / 400 Bad Request / 404 Not Found



### Checklist

(GET) Lister les objectifs et récupérer leur infos

&#x09;Entrée : aucune

&#x09;Sortie : (JSON) Liste des objectifs

(POST) Ajouter un objectif dans la checklist

&#x09;Entrée : (JSON) Titre de l'objectif

&#x09;Sortie : 201 Created / 400 Bad Request 

(PUT) Coche ou décoche une tâche de la checklist

&#x09;Entrée : id (termine : bool)

&#x09;Sortie : 200 OK / 400 Bad Request / 404 Not Found

(DELETE) Supprime une tâche de la checklist

&#x09;Entrée : id

&#x09;Sortie : 200 OK / 404 Not Found



### Info joueur

(GET) Récupérer les informations global du joueur

&#x09;Entrée : Aucune

&#x09;Sortie : (JSON) Info joueur

(PUT) Enregistre les informations du joueur

&#x09;Entrée : (JSON) pseudo

&#x09;Sortie : 200 OK / 400 Bad Request 

(GET) Calcul et renvoie le pourcentage global d'avancement en fonction des extensions qu'il a coché

&#x09;Entrée : aucune

&#x09;Sortie : (JSON) pourcentage calculé



### Vérifications

(GET) Healthcheck

&#x09;Entrée : aucune

&#x09;Vérification : connexion

&#x09;Sortie : 200 OK / 500 Internal Server Error



Pour les validations des entrées, je fais faire en sorte que l'interface soit fait de tel sorte que l'utilisateur ne puisse pas "envoyer" de valeurs aberrantes.

