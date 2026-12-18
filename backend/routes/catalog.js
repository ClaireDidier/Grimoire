import { Router } from "express";
import { db, DEFAULT_USER_ID } from "../database.js";

export const catalogRouter = Router();

catalogRouter.get("/extensions", (_request, response) => {
  const rows = db.prepare(`
    SELECT id_extension AS id, nom_extension AS name, type_extension AS type
    FROM Extension
    ORDER BY id_extension
  `).all();
  response.json(rows);
});

catalogRouter.get("/biomes", (_request, response) => {
  const rows = db.prepare(`
    SELECT b.id_biome AS id, b.nom AS name, b.cout_dreamlight AS cost,
           b.id_extension AS extensionId, e.nom_extension AS extensionName
    FROM Biome b
    JOIN Extension e ON e.id_extension = b.id_extension
    ORDER BY b.nom
  `).all();
  response.json(rows);
});

function isAvailableNow(schedule, now = new Date()) {
  if (!schedule) return false;
  const dayNames = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const dayAbbreviations = ["dim", "lun", "mar", "mer", "jeu", "ven", "sam"];
  const normalized = schedule.toLocaleLowerCase("fr");
  const dayText = normalized.split("(")[0].trim();
  const today = now.getDay();

  const explicitDays = dayText.includes(dayNames[today])
    || dayText.includes(dayAbbreviations[today]);
  const allDays = /tous les jours|lun\s*[-–]\s*dim|lun,\s*mar,\s*mer,\s*jeu,\s*ven,\s*sam,\s*dim/.test(dayText);
  if (!allDays && !explicitDays) return false;
  if (/24h\s*\/\s*24|24h\/24/i.test(schedule)) return true;

  const times = [...schedule.matchAll(/(\d{1,2})h(\d{2})/g)].map((match) =>
    Number(match[1]) * 60 + Number(match[2]),
  );
  if (times.length < 2) return false;

  const [start, end] = times;
  const current = now.getHours() * 60 + now.getMinutes();
  if (start <= end) return current >= start && current <= end;
  return current >= start || current <= end;
}

catalogRouter.get("/animals", (request, response) => {
  const { biome, non_possede, dispo_aujourdhui } = request.query;
  let sql = `
    SELECT a.*, b.nom AS biomeName, b.id_extension AS extensionId,
           e.nom_extension AS extensionName,
           COALESCE(d.possede, 0) AS possede,
           COALESCE(d.nb_fois_nourri, 0) AS nb_fois_nourri,
           COALESCE(d.niveau_amitie, 0) AS niveau_amitie,
           COALESCE(d.nourri_aujourdhui, 0) AS nourri_aujourdhui
    FROM Animal a
    JOIN Biome b ON b.id_biome = a.id_biome
    JOIN Extension e ON e.id_extension = b.id_extension
    LEFT JOIN Debloque_animal d
      ON d.id_animal = a.id_animal AND d.id_utilisateur = ?
  `;
  const parameters = [DEFAULT_USER_ID];
  const where = [];
  if (biome) {
    where.push("b.nom = ?");
    parameters.push(String(biome));
  }
  if (non_possede === "true") where.push("COALESCE(d.possede, 0) = 0");
  if (where.length) sql += ` WHERE ${where.join(" AND ")}`;
  sql += " ORDER BY a.nom";

  const rows = db.prepare(sql).all(...parameters);
  let animals = rows.map((animal) => {
    const availableToday = isAvailableNow(animal.horaires_apparition);
    const match = animal.mode_deblocage && animal.mode_deblocage.match(/(\d+)\s*fois/i);
    return {
      id: animal.id_animal,
      name: animal.nom,
      species: animal.type,
      biome: animal.biomeName,
      biomeId: animal.id_biome,
      extension: animal.extensionId,
      extensionName: animal.extensionName,
      unlock: animal.mode_deblocage,
      hours: animal.horaires_apparition,
      food: animal.nourriture_favorite,
      approach: animal.approche,
      owned: Boolean(animal.possede),
      level: animal.niveau_amitie,
      feedCount: animal.nb_fois_nourri,
      feedsRequired: match ? Number(match[1]) : 1,
      fedToday: Boolean(animal.nourri_aujourdhui),
      availableToday,
    };
  });
  if (dispo_aujourdhui === "true") animals = animals.filter((animal) => animal.availableToday);
  if (dispo_aujourdhui === "false") animals = animals.filter((animal) => !animal.availableToday);
  response.json(animals);
});

catalogRouter.put("/animals/:id", (request, response) => {
  const id = Number(request.params.id);
  const { possede, nb_fois_nourri, nourri_aujourdhui, niveau_amitie } = request.body;
  if (!Number.isInteger(id)) return response.sendStatus(400);
  if (nb_fois_nourri !== undefined && (!Number.isInteger(nb_fois_nourri) || nb_fois_nourri < 0)) return response.sendStatus(400);
  if (niveau_amitie !== undefined && (!Number.isInteger(niveau_amitie) || niveau_amitie < 0 || niveau_amitie > 5)) return response.sendStatus(400);
  if (!db.prepare("SELECT 1 FROM Animal WHERE id_animal = ?").get(id)) return response.sendStatus(404);
  const effectivePossede = niveau_amitie !== undefined
    ? (niveau_amitie > 0 ? 1 : (possede === undefined ? 0 : Number(Boolean(possede))))
    : (possede === undefined ? null : Number(Boolean(possede)));

  const existing = db.prepare(
    "SELECT * FROM Debloque_animal WHERE id_utilisateur = ? AND id_animal = ?",
  ).get(DEFAULT_USER_ID, id);
  if (!existing) {
    db.prepare(`
      INSERT INTO Debloque_animal
        (id_utilisateur, id_animal, possede, niveau_amitie, nb_fois_nourri, nourri_aujourdhui)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(DEFAULT_USER_ID, id,
      effectivePossede ?? 0,
      niveau_amitie === undefined ? 0 : niveau_amitie,
      nb_fois_nourri === undefined ? 0 : nb_fois_nourri,
      nourri_aujourdhui === undefined ? 0 : Number(Boolean(nourri_aujourdhui)));
  } else {
    db.prepare(`
      UPDATE Debloque_animal SET
        possede = COALESCE(?, possede),
        niveau_amitie = COALESCE(?, niveau_amitie),
        nb_fois_nourri = COALESCE(?, nb_fois_nourri),
        nourri_aujourdhui = COALESCE(?, nourri_aujourdhui)
      WHERE id_utilisateur = ? AND id_animal = ?
    `).run(
      effectivePossede,
      niveau_amitie === undefined ? null : niveau_amitie,
      nb_fois_nourri === undefined ? null : nb_fois_nourri,
      nourri_aujourdhui === undefined ? null : Number(Boolean(nourri_aujourdhui)),
      DEFAULT_USER_ID,
      id,
    );
  }
  response.sendStatus(200);
});

catalogRouter.get("/characters", (request, response) => {
  const { role, niveau_pas_10 } = request.query;
  let sql = `
    SELECT p.*, e.nom_extension AS extensionName,
           COALESCE(d.possede, 0) AS possede,
           COALESCE(d.niveau_amitie, 0) AS niveau_amitie,
           d.discussion_quotidienne, d.cadeau_1, d.cadeau_2, d.cadeau_3,
           COALESCE(d.cadeau_1_valide, 0) AS cadeau_1_valide,
           COALESCE(d.cadeau_2_valide, 0) AS cadeau_2_valide,
           COALESCE(d.cadeau_3_valide, 0) AS cadeau_3_valide
    FROM Personnage p
    JOIN Extension e ON e.id_extension = p.id_extension
    LEFT JOIN Debloque_perso d
      ON d.id_perso = p.id_perso AND d.id_utilisateur = ?
  `;
  const parameters = [DEFAULT_USER_ID];
  const where = [];
  if (niveau_pas_10 === "true") where.push("COALESCE(d.niveau_amitie, 0) < 10");
  if (where.length) sql += ` WHERE ${where.join(" AND ")}`;
  sql += " ORDER BY p.nom";
  let rows = db.prepare(sql).all(...parameters);
  let characters = rows.map((person) => ({
    id: person.id_perso,
    name: person.nom,
    role: person.film || "Personnage",
    film: person.film,
    home: person.maison,
    location: person.mode_deblocage,
    sleepHours: person.horaires_sommeil_maison,
    restaurantHours: person.horaires_restaurant,
    shopHours: person.horaires_magasin,
    extension: person.id_extension,
    extensionName: person.extensionName,
    owned: Boolean(person.possede) || person.niveau_amitie > 0,
    level: person.niveau_amitie,
    daily: {
      discussed: person.discussion_quotidienne === "1",
      gifts: [
        person.cadeau_1_valide === 1,
        person.cadeau_2_valide === 1,
        person.cadeau_3_valide === 1,
      ],
      giftNames: [person.cadeau_1, person.cadeau_2, person.cadeau_3],
    },
  }));
  if (role) characters = characters.filter((character) => character.role === role);
  response.json(characters);
});

catalogRouter.get("/characters/:id", (request, response) => {
  const id = Number(request.params.id);
  const person = db.prepare(`
    SELECT p.*, e.nom_extension AS extensionName,
           COALESCE(d.possede, 0) AS possede,
           COALESCE(d.niveau_amitie, 0) AS niveau_amitie,
           d.discussion_quotidienne, d.cadeau_1, d.cadeau_2, d.cadeau_3,
           COALESCE(d.cadeau_1_valide, 0) AS cadeau_1_valide,
           COALESCE(d.cadeau_2_valide, 0) AS cadeau_2_valide,
           COALESCE(d.cadeau_3_valide, 0) AS cadeau_3_valide
    FROM Personnage p
    JOIN Extension e ON e.id_extension = p.id_extension
    LEFT JOIN Debloque_perso d
      ON d.id_perso = p.id_perso AND d.id_utilisateur = ?
    WHERE p.id_perso = ?
  `).get(DEFAULT_USER_ID, id);
  if (!person) return response.sendStatus(404);
  response.json({
    id: person.id_perso,
    name: person.nom,
    role: person.film || "Personnage",
    film: person.film,
    home: person.maison,
    location: person.mode_deblocage,
    sleepHours: person.horaires_sommeil_maison,
    restaurantHours: person.horaires_restaurant,
    shopHours: person.horaires_magasin,
    extension: person.id_extension,
    extensionName: person.extensionName,
    owned: Boolean(person.possede) || person.niveau_amitie > 0,
    level: person.niveau_amitie,
    daily: {
      discussed: person.discussion_quotidienne === "1",
      gifts: [person.cadeau_1_valide === 1, person.cadeau_2_valide === 1, person.cadeau_3_valide === 1],
    },
  });
});

catalogRouter.put("/characters/:id", (request, response) => {
  const id = Number(request.params.id);
  const body = request.body;
  if (!db.prepare("SELECT 1 FROM Personnage WHERE id_perso = ?").get(id)) return response.sendStatus(404);
  if (body.niveau_amitie !== undefined &&
      (!Number.isInteger(body.niveau_amitie) || body.niveau_amitie < 0 || body.niveau_amitie > 10)) return response.sendStatus(400);
  const effectivePossede = body.niveau_amitie !== undefined
    ? (body.niveau_amitie > 0 ? 1 : (body.possede === undefined ? 0 : Number(Boolean(body.possede))))
    : (body.possede === undefined ? null : Number(Boolean(body.possede)));

  const existing = db.prepare(
    "SELECT * FROM Debloque_perso WHERE id_utilisateur = ? AND id_perso = ?",
  ).get(DEFAULT_USER_ID, id);
  if (!existing) {
    db.prepare(`
      INSERT INTO Debloque_perso
        (id_utilisateur, id_perso, possede, niveau_amitie, discussion_quotidienne,
         cadeau_1, cadeau_2, cadeau_3, cadeau_1_valide, cadeau_2_valide, cadeau_3_valide)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(DEFAULT_USER_ID, id,
      effectivePossede ?? 0,
      body.niveau_amitie === undefined ? 0 : body.niveau_amitie,
      body.discussion_quotidienne === undefined ? "0" : String(body.discussion_quotidienne),
      body.cadeau1 ?? null, body.cadeau2 ?? null, body.cadeau3 ?? null,
      body.cadeau1_valide === undefined ? 0 : Number(Boolean(body.cadeau1_valide)),
      body.cadeau2_valide === undefined ? 0 : Number(Boolean(body.cadeau2_valide)),
      body.cadeau3_valide === undefined ? 0 : Number(Boolean(body.cadeau3_valide)));
  } else {
    db.prepare(`
      UPDATE Debloque_perso SET
        possede = COALESCE(?, possede),
        niveau_amitie = COALESCE(?, niveau_amitie),
        discussion_quotidienne = COALESCE(?, discussion_quotidienne),
        cadeau_1 = COALESCE(?, cadeau_1),
        cadeau_2 = COALESCE(?, cadeau_2),
        cadeau_3 = COALESCE(?, cadeau_3),
        cadeau_1_valide = COALESCE(?, cadeau_1_valide),
        cadeau_2_valide = COALESCE(?, cadeau_2_valide),
        cadeau_3_valide = COALESCE(?, cadeau_3_valide)
      WHERE id_utilisateur = ? AND id_perso = ?
    `).run(
      effectivePossede,
      body.niveau_amitie === undefined ? null : body.niveau_amitie,
      body.discussion_quotidienne === undefined ? null : String(body.discussion_quotidienne),
      body.cadeau1 === undefined ? null : body.cadeau1,
      body.cadeau2 === undefined ? null : body.cadeau2,
      body.cadeau3 === undefined ? null : body.cadeau3,
      body.cadeau1_valide === undefined ? null : Number(Boolean(body.cadeau1_valide)),
      body.cadeau2_valide === undefined ? null : Number(Boolean(body.cadeau2_valide)),
      body.cadeau3_valide === undefined ? null : Number(Boolean(body.cadeau3_valide)),
      DEFAULT_USER_ID,
      id,
    );
  }
  response.sendStatus(200);
});
