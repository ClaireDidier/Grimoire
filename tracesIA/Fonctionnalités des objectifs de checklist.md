# Discussion — Fonctionnalités des objectifs de checklist

## Date

18 décembre 2026.

## Demande initiale

**Utilisateur :**

> Pour les fonctionnalités des tâches. Voici ce qu'il faudrait respecter. Si il y a des incohérence ou manque d'information, pose moi des questions
>
> [Objectifs et checklist.md](file:///c:/Users/clair/OneDrive/Documents/Etudes/IDMC/M1/S7/Developpement_logiciel/Le%20grimmoire%20DDV/Objectifs%20et%20checklist.md)

## Analyse

La première lecture a identifié les éléments suivants :

- Deux types d’objectifs : personnalisés et prédéfinis.
- Les objectifs prédéfinis doivent être proposés sur la page d’accueil dans la première version.
- Les objectifs sont placés dans une checklist avec une liste persistée dans SQLite.
- Les objectifs sur les voies des étoiles et les éléments Dreamsnap ne sont pas inclus dans cette version.
- Première version prévue :
  - monnaie : pièces étoile et dreamlight ;
  - animaux : niveau d’amitié et nourrissage ;
  - personnages : niveau d’amitié et déblocage.
- Les boutons rapides depuis les fiches personnages, animaux et futures fiches sont prévus plus tard.

## Question posée

**Utilisateur :**

Une précision était demandée sur la validation des objectifs prédéfinis. L’utilisateur a choisi :

- Validation manuelle avec une coche/décoche ;
- Aucun compteur manuel automatique pour les pièces ou le dreamlight.

## Travail réalisé

1. Ajout des modèles prédéfinis dans `Objectif_predefini`.
2. Ajout des objectifs suivants :
   - avoir une quantité de pièces étoile ;
   - avoir une quantité de dreamlight ;
   - monter un animal à un niveau ;
   - nourrir un animal ;
   - monter un personnage à un niveau ;
   - débloquer un personnage.
3. Ajout d’une route `GET /api/checklist/templates`.
4. Mise à jour de `POST /api/checklist` pour accepter :
   - un titre personnalisé ;
   - un modèle prédéfini ;
   - une valeur cible ;
   - un identifiant d’animal ;
   - un identifiant de personnage.
5. Ajout de la réponse API avec les propriétés prédéfini, cible et statut de validation.
6. Ajout sur la page d’accueil d’un bouton « + » ouvrant une modale.
7. Ajout d’une sélection entre objectif prédéfini et objectif personnalisé.
8. Ajout des champs dynamiques selon le modèle choisi.
9. Ajout de la suppression d’un objectif depuis la checklist.
10. Ajout des styles adaptés aux écrans mobiles.

## Fichiers principaux modifiés

- `backend/schema.sql`
- `backend/routes/progress.js`
- `frontend/src/api.js`
- `frontend/src/pages/HomePage.jsx`
- `frontend/src/styles.css`
- `AGENTS.md`
- `tracesIA/AGENTS.md`

## Corrections rencontrées

- Une première version de la création regroupait les opérations dans `db.transaction()`, indisponible dans la version SQLite utilisée par Node.js.
- Cette approche a été remplacée par des opérations SQLite séquentielles suivies d’une insertion dans `Objectif_modele`.

## Validation

- Build frontend avec Vite réussi.
- API démarrée sur le port 3001.
- Healthcheck vérifié.
- Liste des modèles vérifiée.
- Création d’un objectif personnalisé vérifiée.
- Création d’un objectif prédéfini vérifiée.
- Suppression des objectifs de test vérifiée.
- Ciblage entre 1 et 10 ajouté pour les niveaux.
- Montants contrôlés avec une limite maximale raisonnable côté interface et API.

## Nouvelle demande de l’utilisateur

**Utilisateur :**

> met à jour le fichier AGENT et créé un fichier qui porte le nom de cette discussion où il y a la transcription de cette discussion dans le dossier traceIA

## Actions réalisées

- Mise à jour de `AGENTS.md`.
- Mise à jour de `tracesIA/AGENTS.md`.
- Création de cette transcription dans `tracesIA/Fonctionnalités des objectifs de checklist.md`.
