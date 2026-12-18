# Discussion — Correction des fiches animaux, personnages, ressources et objectifs

## Date

18 décembre 2026.

## Demande initiale

**Utilisateur :**

> Il y a plusieurs petits points qui ne vont pas lors du test de l’app. Pour les fiches animaux… une fois apprivoisé il ne sert plus à rien de compter les nourrissages ; il faut compter le niveau d’amitié jusqu’à 5.

Les demandes suivantes ont été formulées pendant la discussion :

- Pour un animal non apprivoisé, afficher 5 pommes représentant les nourrissages effectués.
- Pour un animal apprivoisé, afficher 5 points représentant les niveaux d’amitié.
- Permettre de modifier le niveau d’amitié après apprivoisement.
- Limiter les objectifs animaux « Monter au niveau » à 5.
- Rendre la coche/décoche des objectifs de la checklist immédiate.
- Supprimer les flèches décoratives des objectifs et des cartes personnages.
- Rendre toute la carte personnage cliquable.
- Harmoniser les cases de possession des animaux, personnages et ressources.
- Cocher automatiquement un personnage possédé dès que son niveau d’amitié est supérieur à 0.
- Afficher 10 ronds sous l’icône des personnages pour les niveaux d’amitié.
- Afficher uniquement pour les personnages débloqués un badge d’emplacement actuel en haut à droite.
- Afficher le badge `Dispo` des animaux uniquement lorsqu’ils sont disponibles aujourd’hui à l’heure où l’application est ouverte.

## Travail réalisé

### Fiches animaux

- Ajout de 5 pommes pour le suivi des nourrissages avant apprivoisement.
- Ajout de 5 points de niveau d’amitié après apprivoisement.
- Ajout des commandes `+/-` pour modifier le niveau d’amitié entre 0 et 5.
- Limitation du niveau d’amitié animal côté frontend et côté API à 5.
- Mise à jour du champ `niveau_amitie` lors des changements de niveau.
- L’ancien compteur de nourrissages reste limité à 5 dans l’affichage.

### Objectifs et checklist

- Modification de la validation frontend et API des objectifs animaux pour accepter au maximum le niveau 5.
- Conservation du maximum 10 pour les objectifs personnages.
- Mise à jour optimiste de la coche d’objectif dans la checklist.
- Conservation de l’état précédent en cas d’échec API.
- Suppression de la flèche terminale des lignes d’objectif.
- Suppression de la flèche terminale des cartes personnages.

### Possessions

- Harmonisation des petites cases cochées des animaux, personnages et ressources.
- La case personnage est cochée automatiquement si son niveau d’amitié est supérieur à 0.
- La case personnage devient désactivée lorsqu’un niveau supérieur à 0 est atteint.
- Passer le niveau personnage à 0 décoche automatiquement la possession.
- La règle est appliquée côté frontend et côté API.
- Suppression du bouton texte « Obtenue » sur les ressources au profit de la petite case.

### Affichage personnages

- Suppression du badge de niveau placé à côté de la case possédée.
- Ajout de 10 petits ronds sous l’icône du personnage.
- Mise en évidence des ronds remplis selon le niveau d’amitié.
- Rendre toute la carte personnage cliquable.
- Ajout d’un badge d’emplacement en haut à droite uniquement pour les personnages possédés.
- L’emplacement est déduit des horaires de restaurant, magasin, sommeil à la maison et d’un état de village par défaut.

### Disponibilité animale

- Remplacement du calcul uniquement basé sur le jour par un calcul combinant :
  - le jour courant ;
  - les plages horaires ;
  - les horaires 24h/24 ;
  - les jours complets, abréviations françaises, listes de jours et plages `Lun-Dim`.
- Gestion des plages horaires traversant minuit.
- Le badge `Dispo` n’apparaît que si l’animal est disponible à l’heure où l’application est utilisée.
- Renommage des filtres en `Disponible maintenant` et `Pas maintenant`.

## Corrections rencontrées

- Le serveur backend a été arrêté pendant une phase de test ; il a été redémarré sur le port 3001.
- Un premier test API avait créé des objectifs de niveau 5 et 6 ; les objectifs de test ont été nettoyés.
- Une incohérence avec les données/instances de personnages a été corrigée côté API : un niveau supérieur à 0 entraîne automatiquement `possede = 1`.
- Les pages ne s’affichaient plus temporairement lorsque le backend était arrêté ; le healthcheck et les routes ont confirmé que les données redevenaient disponibles après redémarrage.

## Fichiers principaux modifiés

- `AGENTS.md`
- `tracesIA/AGENTS.md`
- `frontend/src/pages/AnimalsPage.jsx`
- `frontend/src/pages/CharactersPage.jsx`
- `frontend/src/pages/ResourcesPage.jsx`
- `frontend/src/pages/HomePage.jsx`
- `frontend/src/components/AnimalDetailModal.jsx`
- `frontend/src/components/CharacterDetailModal.jsx`
- `frontend/src/styles.css`
- `backend/routes/catalog.js`
- `backend/routes/progress.js`

## Validation

- `npm run build --prefix frontend` : build Vite réussi.
- Routes `/api/health`, `/api/animals`, `/api/characters`, `/api/resources` et `/api/checklist` vérifiées.
- Validation de l’objectif animal au niveau 5 réussi.
- Rejet de l’objectif animal au niveau 6 vérifié côté API.
- Test du niveau personnage 3 : possession automatiquement cochée.
- Test du niveau personnage 0 : possession automatiquement décochée.
- Vérification API : 49 animaux, 46 personnages et 85 ressources accessibles.
- Vérification du calcul horaire des animaux avec les plages 24h/24 et les plages journalières.

## Nouvelle demande de l’utilisateur

**Utilisateur :**

> Met à jour le fichier AGENT et créé un nouveau fichier qui comprend la transcription de cette discussion dans le dossier tracesIA.

## Actions réalisées

- Mise à jour de `AGENTS.md` avec les règles d’affichage de la progression, des possessions et des disponibilités.
- Mise à jour de `tracesIA/AGENTS.md` avec les conventions liées à cette discussion.
- Création de cette transcription dans `tracesIA/Correction des fiches animaux personnages ressources et objectifs.md`.
