# Discussion — Schéma de base de données SQLite

## Demande initiale

**Utilisateur :** À partir de cette base de données, écris-moi le code SQLite correspondant.

**Assistant :** Le schéma SQLite a été créé dans `backend/schema.sql`, avec les entités du diagramme, leurs clés étrangères et les tables d’association. Il n’a pas pu être exécuté pour validation, car l’autorisation d’exécution a été refusée.

## Options de clés étrangères

**Utilisateur :** C’est une question, donc n’écris pas de code. C’est quoi `ON UPDATE CASCADE ON DELETE` ?

**Assistant :** Ces options définissent ce qui arrive aux lignes liées quand on modifie ou supprime une ligne référencée par une clé étrangère :

- `ON UPDATE CASCADE` met à jour automatiquement les clés étrangères liées si l’identifiant référencé change.
- `ON DELETE CASCADE` supprime aussi les lignes dépendantes quand la ligne référencée est supprimée.
- `ON DELETE RESTRICT` refuse la suppression tant que des lignes liées existent.

## Coloration du mot `type`

**Utilisateur :** Question qui ne demande pas de code. Pourquoi `type` est écrit en bleu ?

**Assistant :** C’est la coloration syntaxique de VS Code : son extension ou son thème reconnaît `type` comme un mot-clé SQL et l’affiche en bleu. Dans le schéma, `type` est utilisé comme nom de colonne et SQLite l’accepte. La couleur n’a pas d’effet sur la base.

## Mise à jour du diagramme

**Utilisateur :** J’ai mis à jour la BDD. Je voudrais qu’elle soit aussi mise à jour dans le code.

**Assistant :** Le schéma `backend/schema.sql` a été mis à jour selon le nouveau diagramme : ajout de l’entité `Biome`, rattachement obligatoire des animaux à un biome et rattachement optionnel des ressources à un biome. Le champ texte `Animal.biome` a été remplacé par cette relation. Une base déjà créée nécessiterait une migration distincte, car `CREATE TABLE IF NOT EXISTS` ne modifie pas les tables existantes.

## Ingrédients d’une recette

**Utilisateur :** Dans `Contient`, il peut y avoir jusqu’à 5 ingrédients ; il ne faudrait pas plus qu’un `id_ressource` ?

**Assistant :** Non : dans `Contient`, une ligne représente un ingrédient d’une recette. Pour cinq ingrédients, on ajoute cinq lignes, avec le même `id_recette` et un `id_ressource` différent par ingrédient. Le schéma autorise actuellement un nombre quelconque d’ingrédients ; il faudrait une règle spécifique pour imposer une limite de cinq.

## Index SQL

**Utilisateur :** C’est quoi toute la dernière partie du fichier `schema.sql` avec les `CREATE INDEX ... ON` ?

**Assistant :** Cette partie crée des index, des structures qui aident SQLite à retrouver plus rapidement des lignes, notamment lors des recherches et des jointures. Par exemple, un index sur `id_biome` aide à trouver les animaux associés à un biome. `IF NOT EXISTS` évite de recréer un index déjà présent. Les index ne changent pas les données, mais occupent un peu d’espace et peuvent ralentir légèrement les modifications.

**Utilisateur :** Mais avec les ID, ça ne suffit pas ? Il faut ajouter des index ?

**Assistant :** Les clés primaires (`id_... PRIMARY KEY`) sont déjà indexées par SQLite. En revanche, les clés étrangères ne le sont pas automatiquement. Un index sur une clé étrangère peut accélérer les recherches, les jointures et certaines suppressions. Ces index supplémentaires ne sont pas indispensables au fonctionnement, mais servent à optimiser les performances ; sur une petite base, la différence peut être minime.
