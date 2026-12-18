# Tests unitaires de progression et des catalogues

## Contexte

Ajout de tests Python dans `backend/test/testunitaire.py` pour couvrir les
comportements demandés concernant la progression, les niveaux d'amitié, les
filtres d'animaux et les erreurs HTTP.

## Mise en oeuvre

- Tests organisés en classes `unittest.TestCase`.
- Utilisation d'une copie temporaire de la base SQLite afin de ne pas modifier
  la base réelle.
- Démarrage temporaire de l'API Express sur le port 31987.
- Vérification du pourcentage via la fonction JavaScript exportée.
- Vérification des routes HTTP pour les personnages, animaux et filtres.
- Vérification des statuts 400 pour les niveaux invalides et 404 pour les
  identifiants inexistants.

## Validation

Commande exécutée :

```text
python backend\test\testunitaire.py
```

Résultat : 16 tests exécutés avec succès.
