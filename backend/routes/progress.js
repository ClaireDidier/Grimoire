import { Router } from "express";
import { db, DEFAULT_USER_ID } from "../database.js";

export const progressRouter = Router();

progressRouter.get("/resources", (request, response) => {
  const { categorie, biome, recherche } = request.query;
  let sql = `
    SELECT r.*, b.nom AS biomeName,
           COALESCE(d.possede, 0) AS possede
    FROM Ressource r
    LEFT JOIN Biome b ON b.id_biome = r.id_biome
    LEFT JOIN Debloque_ressource d
      ON d.id_ressource = r.id_ressource AND d.id_utilisateur = ?
  `;
  const parameters = [DEFAULT_USER_ID];
  const where = [];
  if (categorie) {
    where.push("r.type = ?");
    parameters.push(String(categorie));
  }
  if (biome) {
    where.push("b.nom = ?");
    parameters.push(String(biome));
  }
  if (recherche) {
    where.push("r.nom LIKE ?");
    parameters.push(`%${String(recherche)}%`);
  }
  if (where.length) sql += ` WHERE ${where.join(" AND ")}`;
  sql += " ORDER BY r.nom";
  const rows = db.prepare(sql).all(...parameters);
  response.json(rows.map((resource) => ({
    id: resource.id_ressource,
    name: resource.nom,
    category: resource.type,
    buyPrice: resource.valeur_achat,
    salePrice: resource.valeur_vente,
    energy: resource.energie,
    seedCost: resource.cout_graine,
    waterings: resource.nb_arrosages,
    growTime: resource.temps_pousse,
    requirements: resource.ressources_necessaires,
    biome: resource.biomeName,
    extension: resource.id_extension,
    obtained: Boolean(resource.possede),
  })));
});

progressRouter.put("/resources/:id", (request, response) => {
  const id = Number(request.params.id);
  if (typeof request.body.obtenu !== "boolean") return response.sendStatus(400);
  if (!db.prepare("SELECT 1 FROM Ressource WHERE id_ressource = ?").get(id)) return response.sendStatus(404);
  db.prepare(`
    INSERT INTO Debloque_ressource (id_utilisateur, id_ressource, possede)
    VALUES (?, ?, ?)
    ON CONFLICT(id_utilisateur, id_ressource)
    DO UPDATE SET possede = excluded.possede
  `).run(DEFAULT_USER_ID, id, Number(request.body.obtenu));
  response.sendStatus(200);
});

progressRouter.get("/recipes", (request, response) => {
  const { categorie, etoile, recherche } = request.query;
  let sql = `
    SELECT r.*, COALESCE(d.possede, 0) AS possede
    FROM Recette r
    LEFT JOIN Debloque_recette d
      ON d.id_recette = r.id_recette AND d.id_utilisateur = ?
  `;
  const parameters = [DEFAULT_USER_ID];
  const where = [];
  if (categorie) {
    where.push("r.categorie = ?");
    parameters.push(String(categorie));
  }
  if (etoile) {
    where.push("r.nb_etoile = ?");
    parameters.push(Number(etoile));
  }
  if (recherche) {
    where.push("r.nom LIKE ?");
    parameters.push(`%${String(recherche)}%`);
  }
  if (where.length) sql += ` WHERE ${where.join(" AND ")}`;
  sql += " ORDER BY r.nom";
  const recipes = db.prepare(sql).all(...parameters).map((recipe) => ({
    id: recipe.id_recette,
    name: recipe.nom,
    category: recipe.categorie,
    stars: recipe.nb_etoile,
    energy: recipe.energie,
    salePrice: recipe.valeur_vente,
    extension: recipe.id_extension,
    obtained: Boolean(recipe.possede),
  }));

  const ingredients = db.prepare(`
    SELECT c.id_recette, r.id_ressource AS id, r.nom AS name
    FROM Contient c
    JOIN Ressource r ON r.id_ressource = c.id_ressource
  `).all();
  const grouped = new Map();
  for (const ingredient of ingredients) {
    if (!grouped.has(ingredient.id_recette)) grouped.set(ingredient.id_recette, []);
    grouped.get(ingredient.id_recette).push({ id: ingredient.id, name: ingredient.name });
  }
  response.json(recipes.map((recipe) => ({
    ...recipe,
    ingredients: grouped.get(recipe.id) ?? [],
  })));
});

progressRouter.put("/recipes/:id", (request, response) => {
  const id = Number(request.params.id);
  if (typeof request.body.obtenu !== "boolean") return response.sendStatus(400);
  if (!db.prepare("SELECT 1 FROM Recette WHERE id_recette = ?").get(id)) return response.sendStatus(404);
  db.prepare(`
    INSERT INTO Debloque_recette (id_utilisateur, id_recette, possede)
    VALUES (?, ?, ?)
    ON CONFLICT(id_utilisateur, id_recette)
    DO UPDATE SET possede = excluded.possede
  `).run(DEFAULT_USER_ID, id, Number(request.body.obtenu));
  response.sendStatus(200);
});

progressRouter.get("/checklist", (_request, response) => {
  const rows = db.prepare(`
    SELECT id_objectif AS id, libelle_final AS title,
           est_complete AS done, date_creation AS createdAt,
           est_predefini AS predefined, valide AS validated,
           valeur_cible AS target
    FROM Objectif
    WHERE id_utilisateur = ?
    ORDER BY date_creation DESC, id_objectif DESC
  `).all(DEFAULT_USER_ID);
  response.json(rows.map((row) => ({
    ...row,
    done: Boolean(row.done),
    predefined: Boolean(row.predefined),
    validated: Boolean(row.validated),
  })));
});

progressRouter.get("/checklist/templates", (_request, response) => {
  const rows = db.prepare(`
    SELECT id_objectif_pred AS id, categorie AS category, libelle_template AS template
    FROM Objectif_predefini
    WHERE id_objectif_pred IN (1, 2, 3, 4, 5, 6)
    ORDER BY id_objectif_pred
  `).all();
  response.json(rows.map((row) => ({
    id: row.id,
    category: row.category,
    template: row.template,
    needsTarget: row.template.includes("{cible}"),
    needsAnimal: row.template.includes("{animal}"),
    needsCharacter: row.template.includes("{personnage}"),
  })));
});

progressRouter.post("/checklist", (request, response) => {
  const title = typeof request.body.title === "string" ? request.body.title.trim() : "";
  const templateId = Number(request.body.templateId);
  let finalTitle = title;
  let target = null;

  if (templateId) {
    const template = db.prepare(`
      SELECT id_objectif_pred AS id, categorie AS category, libelle_template AS template
      FROM Objectif_predefini
      WHERE id_objectif_pred = ? AND id_objectif_pred IN (1, 2, 3, 4, 5, 6)
    `).get(templateId);
    if (!template) return response.sendStatus(400);

    finalTitle = template.template;
    if (template.template.includes("{cible}")) {
      target = Number(request.body.target);
      if (!Number.isInteger(target) || target < 1) return response.sendStatus(400);
      if (template.template.includes("niveau") && target > (template.category === "Animaux" ? 5 : 10)) return response.sendStatus(400);
      if (!template.template.includes("niveau") && target > 999999999) return response.sendStatus(400);
      finalTitle = finalTitle.replace("{cible}", String(target));
    }
    if (template.template.includes("{animal}")) {
      const animalId = Number(request.body.animalId);
      const animal = db.prepare("SELECT nom FROM Animal WHERE id_animal = ?").get(animalId);
      if (!animal) return response.sendStatus(400);
      finalTitle = finalTitle.replace("{animal}", animal.nom);
    }
    if (template.template.includes("{personnage}")) {
      const characterId = Number(request.body.characterId);
      const character = db.prepare("SELECT nom FROM Personnage WHERE id_perso = ?").get(characterId);
      if (!character) return response.sendStatus(400);
      finalTitle = finalTitle.replace("{personnage}", character.nom);
    }
  } else if (!finalTitle) {
    return response.sendStatus(400);
  }

  const result = db.prepare(`
    INSERT INTO Objectif
      (id_utilisateur, libelle_final, est_predefini, valeur_cible)
    VALUES (?, ?, ?, ?)
  `).run(DEFAULT_USER_ID, finalTitle, templateId ? 1 : 0, target);
  if (templateId) {
    db.prepare(`
      INSERT INTO Objectif_modele (id_objectif, id_objectif_pred)
      VALUES (?, ?)
    `).run(Number(result.lastInsertRowid), templateId);
  }
  response.status(201).json({
    id: Number(result.lastInsertRowid),
    title: finalTitle,
    done: false,
    predefined: Boolean(templateId),
    target,
  });
});

progressRouter.put("/checklist/:id", (request, response) => {
  const id = Number(request.params.id);
  if (typeof request.body.termine !== "boolean") return response.sendStatus(400);
  const result = db.prepare(`
    UPDATE Objectif SET est_complete = ?
    WHERE id_objectif = ? AND id_utilisateur = ?
  `).run(Number(request.body.termine), id, DEFAULT_USER_ID);
  if (result.changes === 0) return response.sendStatus(404);
  response.sendStatus(200);
});

progressRouter.delete("/checklist/:id", (request, response) => {
  const id = Number(request.params.id);
  const result = db.prepare(
    "DELETE FROM Objectif WHERE id_objectif = ? AND id_utilisateur = ?",
  ).run(id, DEFAULT_USER_ID);
  if (result.changes === 0) return response.sendStatus(404);
  response.sendStatus(200);
});
