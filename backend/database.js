import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const backendDir = dirname(fileURLToPath(import.meta.url));
const databasePath = process.env.DB_PATH
  ? process.env.DB_PATH
  : join(backendDir, "data", "grimoire.db");

export const db = new DatabaseSync(databasePath);
db.exec("PRAGMA foreign_keys = ON");
db.exec(readFileSync(join(backendDir, "schema.sql"), "utf8"));

function ensureColumn(table, column, definition) {
  const columns = db.prepare(`PRAGMA table_info(${table})`).all();
  if (!columns.some((item) => item.name === column)) {
    db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
  }
}

ensureColumn("Debloque_animal", "nourri_aujourdhui", "INTEGER NOT NULL DEFAULT 0 CHECK (nourri_aujourdhui IN (0, 1))");
ensureColumn("Debloque_perso", "cadeau_1_valide", "INTEGER NOT NULL DEFAULT 0 CHECK (cadeau_1_valide IN (0, 1))");
ensureColumn("Debloque_perso", "cadeau_2_valide", "INTEGER NOT NULL DEFAULT 0 CHECK (cadeau_2_valide IN (0, 1))");
ensureColumn("Debloque_perso", "cadeau_3_valide", "INTEGER NOT NULL DEFAULT 0 CHECK (cadeau_3_valide IN (0, 1))");

export const DEFAULT_USER_ID = 1;

export function ensureDefaultUser() {
  db.prepare(
    "INSERT OR IGNORE INTO Utilisateur (id_utilisateur, pseudo) VALUES (?, ?)",
  ).run(DEFAULT_USER_ID, "Claire");
  db.prepare(
    "UPDATE Utilisateur SET pseudo = ? WHERE id_utilisateur = ? AND pseudo = ?",
  ).run("Claire", DEFAULT_USER_ID, "Ami");
  return DEFAULT_USER_ID;
}

ensureDefaultUser();