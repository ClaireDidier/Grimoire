## ADR-004 : Choix du framework mobile multiplateforme (React Native avec Expo)

* **Statut :** Remplacé par l'ADR-007
* **Contexte :** L'application doit être accessible aux joueurs sur smartphone (iOS et Android) pour consulter rapidement des informations pendant leurs sessions de jeu. Le projet est réalisé individuellement dans un cadre académique avec un temps de développement limité et sans budget pour des licences.
* **Décision :** Utiliser **React Native** associé à l'écosystème **Expo**.
* **Conséquences :**
  * *Positives :* Développement d'une base de code unique (JavaScript/TypeScript) pour iOS et Android gain de temps considérable grâce aux outils de prévisualisation rapide (Expo Go) et aux bibliothèques natives prêtes à l'emploi.
  * *Négatives :* Légère surcouche par rapport au développement natif pur et dépendance à l'écosystème Expo pour l'intégration de certains modules natifs.