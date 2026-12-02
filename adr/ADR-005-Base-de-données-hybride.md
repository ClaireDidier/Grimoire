## ADR-005 : Base de données hybride (SQLite + Cloud API)

* **Statut :** Accepté (adapté par l'ADR-007 : sauvegarde via l'API plutôt que SQLite sur téléphone)
* **Contexte :** L'application gère deux types de données distincts : d'une part, le catalogue du jeu (recettes, personnages, animaux) et le suivi de progression individuel du joueur ; d'autre part, des fonctionnalités dynamiques (fil d'actualité alimenté par l'administrateur, notifications). L'application doit rester fluide, fonctionnelle hors-ligne pour les besoins de base et ne générer aucun coût d'infrastructure élevé.
* **Décision :** Adopter une **architecture hybride** combinant une base de données locale **SQLite** (via `expo-sqlite`) embarquée sur le téléphone et un service **Back-end / API** dédié aux mises à jour distantes et actualités.
* **Conséquences :**
  * *Positives :* Consultation instantanée et mode hors-ligne complet pour l'encyclopédie et le suivi personnel; réduction drastique de la charge serveur.
  * *Négatives :* Nécessite de maintenir deux logiques de stockage différentes (requêtes SQL locales vs appels API asynchrones). La perte ou le changement de téléphone entraîne la perte de la progression locale tant qu'une sauvegarde/export n'est pas déclenchée.