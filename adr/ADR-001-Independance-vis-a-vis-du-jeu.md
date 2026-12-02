## ADR-001 : Indépendance totale vis-à-vis du jeu (Aucune interaction mémoire/code)

* **Statut :** Accepté
* **Contexte :** Les conditions d'utilisation (EULA) de Gameloft et The Walt Disney Company interdisent formellement toute interaction avec le code source, les fichiers ou la mémoire du jeu. Par ailleurs, aucune API officielle n'est fournie par l'éditeur pour récupérer les données du joueur en temps réel.
* **Décision :** Concevoir l'application comme un **guide externe passif** reposant uniquement sur une base de données statique pré-remplie et sur la **saisie manuelle** du joueur. Les fonctionnalités dépendant d'informations dynamiques inaccessibles (comme la localisation en temps réel des personnages) sont écartées ou remplacées par des données théoriques (tranches horaires habituelles).
* **Conséquences :**
  * *Positives :* Respect strict des contraintes légales et anti-triche de l'éditeur (aucun risque de bannissement pour les joueurs); architecture simplifiée sans besoin de rétro-ingénierie.
  * *Négatives :* Expérience utilisateur nécessitant une action manuelle pour cocher sa progression (collections, cadeaux offerts, historique DreamSnaps); nécessité de mettre à jour manuellement la base de données de l'application à chaque mise à jour du jeu.