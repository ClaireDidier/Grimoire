import argparse
import re
import sqlite3
from pathlib import Path


ROOT_DIR = Path(__file__).resolve().parent.parent
SOURCE_FILE = ROOT_DIR / "donnees_bdd.md"
SCHEMA_FILE = Path(__file__).resolve().parent / "schema.sql"
DEFAULT_DATABASE = Path(__file__).resolve().parent / "data" / "grimoire.db"

TABLE_PATTERN = re.compile(
    r"^## \d+\. Table(?: d'association)? `(?P<table>[^`]+)`(?:\s.*)?$",
    re.MULTILINE,
)

PRIMARY_KEYS = {
    "Extension": ("id_extension",),
    "Biome": ("id_biome",),
    "Personnage": ("id_perso",),
    "Animal": ("id_animal",),
    "Ressource": ("id_ressource",),
    "Recette": ("id_recette",),
    "Contient": ("id_recette", "id_ressource"),
}


def parse_value(value):
    value = value.strip()
    if value == "NULL" or value.startswith("NULL ("):
        return None
    if re.fullmatch(r"-?\d+", value):
        return int(value)
    if re.fullmatch(r"-?\d+\.\d+", value):
        return float(value)
    return value


def read_table(document, table_name):
    heading = next(
        (
            match
            for match in TABLE_PATTERN.finditer(document)
            if match.group("table") == table_name
        ),
        None,
    )
    if heading is None:
        raise ValueError(f"Table `{table_name}` introuvable dans {SOURCE_FILE.name}.")

    next_heading = TABLE_PATTERN.search(document, heading.end())
    section = document[heading.end() : next_heading.start() if next_heading else None]
    lines = section.splitlines()
    table_lines = [line.strip() for line in lines if line.strip().startswith("|")]
    if len(table_lines) < 2:
        raise ValueError(f"Table `{table_name}` vide ou mal formatée.")

    headers = [cell.strip().strip("`") for cell in table_lines[0].strip("|").split("|")]
    rows = []
    for line in table_lines[2:]:
        values = [cell.strip() for cell in line.strip("|").split("|")]
        if len(values) != len(headers):
            raise ValueError(
                f"Ligne mal formée dans la table `{table_name}` : {line}"
            )
        rows.append(dict(zip(headers, map(parse_value, values))))
    return rows


def insert_rows(connection, table_name, rows):
    if not rows:
        return

    columns = tuple(rows[0])
    keys = PRIMARY_KEYS[table_name]
    quoted_table = f'"{table_name}"'
    quoted_columns = ", ".join(f'"{column}"' for column in columns)
    placeholders = ", ".join("?" for _ in columns)
    conflict_keys = ", ".join(f'"{key}"' for key in keys)
    updates = [column for column in columns if column not in keys]

    statement = (
        f"INSERT INTO {quoted_table} ({quoted_columns}) "
        f"VALUES ({placeholders}) ON CONFLICT ({conflict_keys}) "
    )
    if updates:
        assignments = ", ".join(
            f'"{column}" = excluded."{column}"' for column in updates
        )
        statement += f"DO UPDATE SET {assignments}"
    else:
        statement += "DO NOTHING"

    connection.executemany(
        statement, ([row[column] for column in columns] for row in rows)
    )


def import_data(database_path):
    document = SOURCE_FILE.read_text(encoding="utf-8")
    tables = {
        table_name: read_table(document, table_name)
        for table_name in ("Extension", "Personnage", "Animal", "Ressource", "Recette", "Contient")
    }

    database_path.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(database_path)
    try:
        connection.execute("PRAGMA foreign_keys = ON")
        connection.executescript(SCHEMA_FILE.read_text(encoding="utf-8"))

        with connection:
            insert_rows(connection, "Extension", tables["Extension"])

            biome_ids = {}
            next_biome_id = connection.execute(
                "SELECT COALESCE(MAX(id_biome), 0) + 1 FROM Biome"
            ).fetchone()[0]
            for animal in tables["Animal"]:
                biome_key = (animal["biome"], animal["id_extension"])
                if biome_key in biome_ids:
                    continue
                existing = connection.execute(
                    "SELECT id_biome FROM Biome WHERE nom = ? AND id_extension = ? "
                    "ORDER BY id_biome LIMIT 1",
                    biome_key,
                ).fetchone()
                if existing:
                    biome_ids[biome_key] = existing[0]
                else:
                    biome_ids[biome_key] = next_biome_id
                    next_biome_id += 1

            biome_rows = [
                {
                    "id_biome": biome_id,
                    "nom": name,
                    "cout_dreamlight": None,
                    "id_extension": extension_id,
                }
                for (name, extension_id), biome_id in biome_ids.items()
            ]
            insert_rows(connection, "Biome", biome_rows)

            animals = []
            for animal in tables["Animal"]:
                animals.append(
                    {
                        "id_animal": animal["id_animal"],
                        "nom": animal["nom"],
                        "type": animal["type"],
                        "mode_deblocage": animal["mode_deblocage"],
                        "horaires_apparition": animal["horaires_apparition"],
                        "nourriture_favorite": animal["nourriture_favorite"],
                        "approche": animal["approche"],
                        "id_biome": biome_ids[
                            (animal["biome"], animal["id_extension"])
                        ],
                    }
                )
            insert_rows(connection, "Personnage", tables["Personnage"])
            insert_rows(connection, "Animal", animals)

            resources = [
                {**resource, "id_biome": None}
                for resource in tables["Ressource"]
            ]
            insert_rows(connection, "Ressource", resources)
            insert_rows(connection, "Recette", tables["Recette"])
            ingredients = [
                {
                    "id_recette": ingredient["id_recette"],
                    "id_ressource": ingredient["id_ressource"],
                }
                for ingredient in tables["Contient"]
            ]
            insert_rows(connection, "Contient", ingredients)
    finally:
        connection.close()

    counts = {name: len(rows) for name, rows in tables.items()}
    counts["Biome"] = len(biome_rows)
    return counts


def main():
    parser = argparse.ArgumentParser(
        description="Importe le catalogue de donnees_bdd.md dans la base SQLite."
    )
    parser.add_argument(
        "--database",
        type=Path,
        default=DEFAULT_DATABASE,
        help=f"Chemin de la base SQLite (défaut : {DEFAULT_DATABASE})",
    )
    args = parser.parse_args()

    counts = import_data(args.database.resolve())
    print(f"Import terminé dans {args.database.resolve()}")
    for table_name, count in counts.items():
        print(f"  {table_name}: {count} lignes traitées")


if __name__ == "__main__":
    main()
