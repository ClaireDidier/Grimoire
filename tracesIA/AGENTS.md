# Guide de développement — Le Grimoire

## Périmètre fonctionnel

Le Grimoire est un guide compagnon non officiel : encyclopédie du jeu (personnages, animaux, ressources, recettes et aides), suivi de progression et routines quotidiennes. Les informations de référence sont statiques ; la progression est saisie manuellement.

## Stack technique

- Monorepo avec une application Web React construite avec Vite dans `frontend/`.
- API REST Node.js/Express dans `backend/`.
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
- Les routes API sont décrites dans Routes.md et constituent la seule interface backend autorisée pour le frontend.
- Lorsqu’une session produit une modification importante, conserver une transcription résumée dans ce dossier.
- Pour les objectifs, distinguer les objectifs personnalisés des modèles prédéfinis et conserver les données en base via les tables `Objectif` et `Objectif_modele`.
- La validation des objectifs prédéfinis reste manuelle dans la première version.
- Pour les fiches de collection, conserver une petite case de possession commune aux animaux, personnages et ressources.
- Les niveaux d’amitié sont limités à 5 pour les animaux et 10 pour les personnages.
- Un personnage possédé est désactivé dans sa case de possession dès qu’il possède un niveau supérieur à 0.
- Les badges de disponibilité animaux doivent combiner le jour courant et la plage horaire actuelle.
- Ne conserver aucune flèche décorative sur les lignes de checklist ou les cartes personnages.
