# ADR-007 : Abandon d'Expo Go au profit d'une interface Web

* **Statut :** Accepté (Remplace l'ADR-004 et impacte l'ADR-005)

* **Contexte :** Lors de la mise en place du projet avec React Native et Expo Go, la configuration et la compréhension du fonctionnement (notamment le partage sur téléphone avec les fichiers `.apk` sur Android ou les blocages sur iPhone sans compte payant) se sont révélées trop compliquées et longues à prendre en main par rapport au temps disponible pour le projet.

* **Décision :** Abandonner l'application mobile via Expo Go pour partir au plus simple avec une **interface Web**, accessible directement depuis un navigateur internet (sur ordinateur comme sur téléphone).

* **Conséquences :**

  * *Positives :*

    * **Plus simple à développer et tester :** Pas besoin de passer par Expo Go ni de gérer des fichiers d'installation (`.apk`) pour voir le résultat ou le partager à d'autres personnes.

    * **Accessible partout :** Un simple lien suffit pour ouvrir l'outil sur n'importe quel appareil (Android, iPhone, PC) sans rien avoir à installer.

    * **Mises à jour faciles :** Dès que le site est modifié, tout le monde a directement la nouvelle version en rechargeant la page.

  * *Négatives :*

    * **Changement pour la sauvegarde des données (Impact ADR-005) :** Comme on n'utilise plus Expo, l'outil prévu au départ pour enregistrer la progression du joueur sur le téléphone (`expo-sqlite`) ne peut plus être utilisé. Il faudra utiliser le stockage du navigateur web à la place.

    * **Moins proche d'une vraie application mobile :** L'affichage et la navigation sont ceux d'un site web (même adapté aux écrans de téléphone) plutôt que d'une application installée sur le téléphone.