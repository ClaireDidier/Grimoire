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
