import { Router } from "express";
import { db, DEFAULT_USER_ID } from "../database.js";

export const playerRouter = Router();

export function calculateProgressPercentage(catalogCount, ownedCount) {
  return catalogCount === 0 ? 0 : Math.round((ownedCount / catalogCount) * 100);
}

playerRouter.get("/player", (_request, response) => {
  const player = db.prepare(
    "SELECT id_utilisateur AS id, pseudo FROM Utilisateur WHERE id_utilisateur = ?",
  ).get(DEFAULT_USER_ID);
  response.json(player ?? { id: DEFAULT_USER_ID, pseudo: "Claire" });
});

playerRouter.put("/player", (request, response) => {
  if (typeof request.body.pseudo !== "string" || !request.body.pseudo.trim()) {
    return response.sendStatus(400);
  }
  db.prepare("UPDATE Utilisateur SET pseudo = ? WHERE id_utilisateur = ?")
    .run(request.body.pseudo.trim(), DEFAULT_USER_ID);
  response.sendStatus(200);
});

playerRouter.get("/player/progress", (_request, response) => {
  const catalogCount = db.prepare(`
    SELECT
      (SELECT COUNT(*) FROM Personnage) +
      (SELECT COUNT(*) FROM Animal) +
      (SELECT COUNT(*) FROM Ressource) +
      (SELECT COUNT(*) FROM Recette) AS total
  `).get().total;

  const ownedCount = db.prepare(`
    SELECT
      (SELECT COUNT(*) FROM Debloque_perso WHERE id_utilisateur = ? AND possede = 1) +
      (SELECT COUNT(*) FROM Debloque_animal WHERE id_utilisateur = ? AND possede = 1) +
      (SELECT COUNT(*) FROM Debloque_ressource WHERE id_utilisateur = ? AND possede = 1) +
      (SELECT COUNT(*) FROM Debloque_recette WHERE id_utilisateur = ? AND possede = 1) AS owned
  `).get(DEFAULT_USER_ID, DEFAULT_USER_ID, DEFAULT_USER_ID, DEFAULT_USER_ID).owned;

  const percentage = calculateProgressPercentage(catalogCount, ownedCount);
  response.json({ percentage });
});
