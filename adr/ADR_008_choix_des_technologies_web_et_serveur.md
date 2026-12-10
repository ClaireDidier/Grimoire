## ADR-008 : Choix des technologies pour le site Web et le serveur (React + Node/Express)

* **Statut :** Accepté
* **Contexte :** Suite au passage sur une interface Web (ADR-007) et à la nécessité d'avoir un serveur pour sauvegarder les données des joueurs en ligne (ADR-005), il faut choisir des outils simples à prendre en main, gratuits et adaptés à une architecture séparant l'affichage (frontend) du serveur (backend).
* **Décision :** Utiliser **React** (avec Vite) pour créer l'interface Web visible par le joueur, et **Node.js avec Express** pour créer le serveur d'API qui gère les données et la sauvegarde.
* **Conséquences :**
  * *Positives :*
    * **Un seul langage pour tout le projet :** Tout est codé en JavaScript, ce qui évite d'avoir à apprendre deux langages différents entre le site et le serveur.
    * **Code bien séparé :** L'affichage (dossier `frontend/`) et la logique de données (dossier `backend/`) sont rangés dans deux dossiers distincts, ce qui facilite la maintenance.
  * *Négatives :*
    * Nécessite de lancer deux serveurs en parallèle (celui du site et celui de l'API) pendant le développement sur ordinateur.