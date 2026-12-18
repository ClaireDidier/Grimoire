# Discussion — Agis comme un développeur front-end React qui écrit un code propre, simple et bien structuré

## Demande initiale

**Utilisateur :** Agis comme un développeur front-end React qui écrit un code propre, simple et bien structuré. Nous créons l’application web « Le Grimoire », un guide compagnon non officiel pour un jeu de simulation de vie, conçu en mobile-first.

Demande en deux étapes :

1. Créer à la racine du projet un fichier `AGENTS.md` résumant les règles du jeu pour les futurs développements :
   - Périmètre fonctionnel : encyclopédie du jeu, personnages, animaux, ressources, recettes, aides, suivi de progression et routines quotidiennes.
   - Stack technique : monorepo avec React/Vite dans `frontend/` et une API REST Node.js/Express dans `backend/`.
   - Guide externe passif, sans interaction avec les fichiers ou la mémoire du jeu.
   - Interdiction des éléments visuels officiels de Disney ou Gameloft ; uniquement des icônes génériques, des emojis ou des placeholders.
   - Le titre ne doit pas reprendre le nom officiel du jeu et doit inclure une mention légale de guide non officiel développé par un fan.
   - Anti-spoiler : solutions de quêtes masquées jusqu’à une action explicite de l’utilisateur.
   - RGPD : aucune donnée personnelle identifiante, uniquement des préférences locales.
   - Séparation claire entre affichage, données et logique métier.

2. Construire l’interface Web dans `frontend/src/` avec des données factices pour les pages suivantes :
   - `mockData.js` : personnages, animaux regroupés par espèce, quêtes, ressources et astuces.
   - `BottomNav.jsx` : navigation fixe avec Animaux, Personnages, Accueil, Ressources et Aides dans cet ordre.
   - `HomePage.jsx` : accueil personnalisé, progression selon les extensions, paramètres, missions quotidiennes, personnages peu avancés et animaux disponibles.
   - `CharactersPage.jsx` : recherche, filtres, grille de personnages, détails, ajustement d’amitié, suivi quotidien et quêtes avec anti-spoiler.
   - `AnimalsPage.jsx` : recherche, filtres, regroupement par espèce, possession, disponibilité, détails et nourrissage.
   - `ResourcesPage.jsx` : recherche, catégories et cartes de ressources.
   - `GuidesPage.jsx` : astuces, gestion de l’énergie et exemple de code cadeau avec copie.
   - `App.jsx` : routes React Router et barre de navigation permanente.

La démarche attendue consistait à présenter brièvement le plan, installer les dépendances nécessaires, générer le code complet et fournir les commandes pour lancer et vérifier l’application.

## Plan d’action

**Utilisateur :** Avec le contexte IDE, créer le projet sans me demander de choix inutiles.

**Assistant :** Plan proposé :

- Vérifier la structure existante du dépôt et les fichiers frontend vides.
- Créer les règles du projet dans `AGENTS.md`.
- Ajouter les données factices et les composants React.
- Construire les cinq pages et les interactions.
- Installer les dépendances React nécessaires.
- Lancer le build, corriger les erreurs et tester les routes dans le navigateur.

Les dépendances prévues étaient `react-router-dom` et `lucide-react`, avec Vite déjà attendu pour le frontend.

## Création des fichiers de base

**Utilisateur :** Générer les fichiers demandés.

**Assistant :** Le fichier `AGENTS.md` a été créé à la racine du dépôt. Les premiers fichiers du frontend ont également été préparés :

- [frontend/package.json](../../frontend/package.json) avec les scripts Vite et les dépendances.
- [frontend/index.html](../../frontend/index.html) avec le point d’entrée de l’application.
- [frontend/src/main.jsx](../../frontend/src/main.jsx) avec le rendu React.
- [frontend/src/data/mockData.js](../../frontend/src/data/mockData.js) avec les personnages, animaux, quêtes, missions, ressources et astuces.
- [frontend/src/components/BottomNav.jsx](../../frontend/src/components/BottomNav.jsx) avec les cinq onglets dans l’ordre demandé.
- [frontend/src/components/PageHeader.jsx](../../frontend/src/components/PageHeader.jsx) avec les en-têtes et barres de recherche.

Le titre de la page est « Le Grimoire — Guide compagnon » ; il ne reprend pas le nom officiel du jeu.

## Interface principale

**Utilisateur :** Ajouter les pages, leurs interactions et le style mobile-first.

**Assistant :** Le frontend a été complété avec :

- [frontend/src/pages/HomePage.jsx](../../frontend/src/pages/HomePage.jsx) : prénom, extensions, progression globale, missions du jour, personnages peu avancés, animaux disponibles et mention légale.
- [frontend/src/pages/CharactersPage.jsx](../../frontend/src/pages/CharactersPage.jsx) : recherche, filtres, grille de cartes et ouverture des détails.
- [frontend/src/pages/AnimalsPage.jsx](../../frontend/src/pages/AnimalsPage.jsx) : filtres, sections par espèce, possession, disponibilité et nourrissage.
- [frontend/src/pages/ResourcesPage.jsx](../../frontend/src/pages/ResourcesPage.jsx) : onglets de catégories, recherche et cartes factices.
- [frontend/src/pages/GuidesPage.jsx](../../frontend/src/pages/GuidesPage.jsx) : astuces, gestion de l’énergie et code fictif copiable.
- [frontend/src/App.jsx](../../frontend/src/App.jsx) : configuration de React Router, stockage local et navigation permanente.
- [frontend/src/styles.css](../../frontend/src/styles.css) : mise en forme mobile-first, modales et grille responsive.

Les préférences, missions, niveaux d’amitié, suivis quotidiens et animaux possédés sont enregistrés uniquement dans le `localStorage` du navigateur.

## Modales de détails

**Utilisateur :** Prévoir les vues détaillées des personnages et des animaux.

**Assistant :** Deux modales ont été ajoutées :

- [frontend/src/components/CharacterDetailModal.jsx](../../frontend/src/components/CharacterDetailModal.jsx) permet de modifier le niveau d’amitié de 1 à 10, de suivre la discussion et les cadeaux du jour, et de révéler volontairement les solutions de quêtes.
- [frontend/src/components/AnimalDetailModal.jsx](../../frontend/src/components/AnimalDetailModal.jsx) affiche la nourriture favorite, l’approche, le biome, les horaires et permet de marquer l’animal comme nourri aujourd’hui.

Les solutions ne sont pas ouvertes par défaut.

## Installation et compilation

**Utilisateur :** Installer les dépendances et vérifier le projet.

**Assistant :** Le frontend a été installé dans `frontend/`. L’audit initial a détecté des vulnérabilités liées à une ancienne version de `react-router-dom`. Le routeur a donc été mis à jour vers la version corrigée `7.18.7`.

Vérifications réalisées :

- `npm run build` : compilation Vite réussie.
- `npm audit` : aucune vulnérabilité trouvée.
- `git diff --check` : aucune erreur d’espace ou de format détectée.
- Les cinq routes ont été ouvertes dans le navigateur :
  - `/`
  - `/animaux`
  - `/personnages`
  - `/ressources`
  - `/aides`

## Correction du runtime React

**Utilisateur :** Vérifier que l’application fonctionne réellement dans le navigateur.

**Assistant :** Le test navigateur a révélé une erreur runtime : les fichiers JSX étaient servis sans transformation React configurée, entraînant `ReferenceError: React is not defined`.

Correction appliquée :

- Création de [frontend/vite.config.js](../../frontend/vite.config.js).
- Ajout du plugin `@vitejs/plugin-react`.

Après redémarrage du serveur Vite, l’application s’est correctement montée et les pages ont été parcourues avec succès.

## Tests fonctionnels dans le navigateur

**Utilisateur :** Vérifier les interactions principales.

**Assistant :** Les interactions suivantes ont été testées :

- Navigation vers la page Animaux.
- Affichage des animaux regroupés par espèce.
- Ouverture de la fiche de l’Écureuil roux.
- Utilisation du bouton « Nourri aujourd’hui » : le nombre de nourrissages passe de 1 à 2 et le bouton devient désactivé.
- Fermeture de la modale et navigation vers Personnages.
- Affichage de six personnages avec leurs niveaux et barres de progression.
- Ouverture de la fiche de Mira.
- Augmentation du niveau d’amitié de 4 à 5.
- Révélation volontaire de la solution de quête « La boussole oubliée ».
- Navigation vers Ressources.
- Navigation vers Aides.
- Navigation vers Accueil.
- Ouverture de la modale Paramètres.

## Commandes finales

**Utilisateur :** Donner les commandes exactes pour lancer et vérifier l’application.

**Assistant :** Commandes indiquées :

```powershell
Set-Location frontend
npm run dev
```

Application disponible avec Vite à l’adresse `http://localhost:5173`.

Pour vérifier le build de production :

```powershell
npm run build
```

Pour vérifier les dépendances :

```powershell
npm audit
```

## Résultat final

**Utilisateur :** Résumer l’état du projet.

**Assistant :** L’interface est créée, les données factices sont cohérentes, les interactions principales fonctionnent, la compilation est réussie et l’audit de dépendances ne remonte aucune vulnérabilité. Le projet respecte les contraintes : guide passif, absence d’assets officiels, anti-spoiler et stockage local des préférences.
