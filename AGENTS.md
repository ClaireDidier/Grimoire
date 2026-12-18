# Guide de développement — Le Grimoire

## Périmètre fonctionnel

Le Grimoire est un guide compagnon non officiel : encyclopédie du jeu (personnages, animaux, ressources, recettes et aides), suivi de progression et routines quotidiennes. Les informations de référence sont statiques ; la progression est saisie manuellement.

## Stack technique

- Monorepo avec une application Web React construite avec Vite dans `frontend/`.
- API REST Node.js/Express dans `backend/`.
- La base de données du backend est SQLite ; son schéma est défini dans `backend/schema.sql`.
- Les données de référence à importer sont maintenues dans `donnees_bdd.md`. Pour remplir la base, utiliser `python backend\import_data.py`.
- Respecter les dépendances et conventions propres à chaque partie du monorepo.

## Contraintes légales et métier

1. **Guide externe passif :** ne jamais interagir avec les fichiers, la mémoire ou le fonctionnement interne du jeu.
2. **Propriété intellectuelle :** ne pas utiliser d’image, icône, logo ou typographie officielle Disney ou Gameloft. Utiliser uniquement des icônes génériques (par exemple `lucide-react`), des emojis ou des placeholders. Ne jamais mettre le nom officiel du jeu dans le titre de l’application. Afficher la mention : « Guide non officiel développé par un fan. »
3. **Anti-spoiler :** masquer par défaut toute étape ou solution de quête ; ne la révéler qu’après une action explicite de l’utilisateur.
4. **RGPD :** ne collecter aucune donnée personnelle identifiante. Les préférences sont locales à l’appareil et ne sont pas envoyées au serveur.

## Qualité du code

- Séparer clairement l’affichage (composants et pages), les données et la logique métier.
- Garder le code simple, lisible, accessible et adapté d’abord aux écrans mobiles.
- Ne pas ajouter de ressources visuelles officielles ni de suivi de jeu automatisé.
- Garder les imports de données répétables et respecter les clés étrangères définies dans le schéma SQLite.
- Le serveur API Express doit être séparé du frontend React.
- Les routes du serveur et les appels frontend doivent respecter [Routes.md](c:/Users/clair/OneDrive/Documents/Etudes/IDMC/M1/S7/Developpement_logiciel/Le%20grimmoire%20DDV/Routes.md).
- Tout accès aux données applicatives doit passer par les routes `/api` décrites dans ce document ; ne pas réintroduire de données factices pour remplacer les données persistées.
- Après une modification du backend ou du frontend, exécuter au minimum le build frontend et un smoke test des routes `/api` concernées.
- Utiliser `npm install --prefix backend`, `npm start --prefix backend` et `npm run dev --prefix frontend` pour démarrer les applications.

## Fonctionnalités des objectifs

- Les objectifs sont personnels à l’utilisateur local identifié par `DEFAULT_USER_ID`.
- Conserver deux types d’objectif : personnalisé et prédéfini.
- Les objectifs prédéfinis de la première version sont limités à la monnaie du jeu, aux animaux et aux personnages :
  - Avoir une quantité de pièces étoile ou de dreamlight ;
  - Monter un animal à un niveau ou nourrir un animal ;
  - Monter un personnage à un niveau ou débloquer un personnage.
- La validation des objectifs reste manuelle via le champ `est_complete`.
- Ne pas ajouter de suivi automatique des pièces, du dreamlight ou d’une progression déjà suivie.
- Les valeurs saisies doivent être validées côté frontend et côté API :
  - niveau d’animal ou de personnage entre 1 et 10 ;
  - montants positifs ;
  - identifiants d’animal ou de personnage existants.
- Une création prédéfinie doit enregistrer `libelle_final`, `est_predefini`, `valeur_cible` et son modèle dans `Objectif_modele`.
- Toute modification importante doit être documentée dans `tracesIA/` sous un nom décrivant la discussion.

## Affichage de la progression et des possessions

- Les fiches animaux doivent distinguer deux états :
  - animal non apprivoisé : afficher 5 petites pommes représentant les nourrissages effectués ;
  - animal apprivoisé : afficher 5 points représentant les 5 niveaux d’amitié.
- Les objectifs prédéfinis « Monter un animal au niveau » doivent être limités à une valeur cible entre 1 et 5.
- Les fiches personnages doivent proposer 10 petits points représentant les niveaux d’amitié, placés sous l’icône du personnage.
- Un personnage est automatiquement considéré comme possédé dès que son niveau d’amitié est supérieur à 0.
- Les cases de possession des animaux, personnages et ressources doivent conserver une apparence commune : petite case cochée indépendante du contenu de la carte.
- La carte complète des personnages doit ouvrir la fiche du personnage ; ne pas limiter le clic à une flèche ou à un petit élément.
- Pour un personnage débloqué, afficher dans le coin supérieur droit de la carte son emplacement actuel selon les horaires (`Maison`, `Restaurant`, `Magasin` ou `Village`) uniquement si son niveau ou sa possession indique qu’il est débloqué.
- Le badge `Dispo` des animaux ne doit être affiché que lorsque l’animal est disponible à la fois le jour courant et dans sa plage horaire à l’heure d’ouverture de l’application.
- Les horaires peuvent utiliser les jours complets, les abréviations françaises, `Tous les jours`, `Lun-Dim` ou plusieurs plages horaires. Le calcul doit gérer les plages traversant minuit.
- Les filtres de disponibilité animaux doivent distinguer `Disponible maintenant` et `Pas maintenant`.
- Dans la checklist, le changement d’état doit être immédiat côté interface avec une mise à jour persistante en arrière-plan ; les flèches terminales de ligne sont inutiles et doivent être supprimées.
