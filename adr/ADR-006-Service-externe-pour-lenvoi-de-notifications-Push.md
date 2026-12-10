## ADR-006 : Gestion des alertes et notifications (Locales vs Distantes)

* **Statut :** Accepté (dans une prochaine version)
* **Contexte :** Plusieurs besoins utilisateurs impliquent d'alerter le joueur même lorsque l'application est en arrière-plan : d'une part, des rappels liés à sa session personnelle (fin de minuteur de jardinage), et d'autre part, des alertes provenant de l'extérieur (nouveaux événements saisonniers ou messages dans la Dreamteam).
* **Décision :** Séparer la gestion des notifications en deux mécanismes distincts selon leur origine :
  1. **Notifications locales :** Gérées directement sur l'appareil du joueur (via le module natif de notifications d'Expo) pour les minuteurs personnels, sans nécessiter de connexion réseau.
  2. **Notifications distantes (Push) :** Déclenchées par le serveur d'API lorsqu'un événement externe survient (nouvelle actualité administrateur ou message d'un membre), relayées vers l'appareil du joueur via un service externe de notifications.
* **Conséquences :**
  * *Positives :* Les minuteurs fonctionnent de manière autonome et hors-ligne sur le téléphone ; l'architecture distingue clairement les rappels personnels des alertes communautaires.
  * *Négatives :* L'envoi d'alertes distantes nécessite de stocker un identifiant de notification par appareil côté serveur et de gérer les préférences d'autorisation de l'utilisateur.