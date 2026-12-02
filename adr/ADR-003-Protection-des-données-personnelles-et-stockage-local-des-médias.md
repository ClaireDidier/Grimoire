## ADR-003 : Protection des données personnelles (RGPD) et stockage local des médias

* **Statut :** Accepté
* **Contexte :** L'application permet aux utilisateurs de suivre leur avancement et d'importer des images d'inspiration (ex. depuis Pinterest) ou leurs captures DreamSnaps, tout en devant respecter le RGPD (minimisation des données, anonymat).
* **Décision :** Appliquer le principe de **Privacy by Design** :
  1. Les images importées par l'utilisateur (inspirations, participations DreamSnaps) sont stockées **uniquement en local** sur l'appareil (système de fichiers du téléphone référencé dans la base locale) et ne sont jamais envoyées sur un serveur tiers.
  2. Aucune collecte de données personnelles identifiantes (ni nom réel, ni géolocalisation, ni traçage publicitaire) n'est effectuée.
* **Conséquences :**
  * *Positives :* Conformité RGPD garantie ; aucun coût de stockage serveur pour les images lourdes des utilisateurs ; protection totale de la vie privée.
  * *Négatives :* Impossibilité de partager directement ses photos d'inspiration ou de DreamSnaps dans le chat (seuls les messages texte sont transmis via l'API) sans ajouter un hébergement de fichiers et un système de modération.