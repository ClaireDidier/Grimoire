PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS Extension (
    id_extension INTEGER PRIMARY KEY,
    nom_extension TEXT NOT NULL,
    type_extension TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS Biome (
    id_biome INTEGER PRIMARY KEY,
    nom TEXT NOT NULL,
    cout_dreamlight INTEGER,
    id_extension INTEGER NOT NULL,
    FOREIGN KEY (id_extension) REFERENCES Extension (id_extension)
        ON UPDATE CASCADE ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS Personnage (
    id_perso INTEGER PRIMARY KEY,
    nom TEXT NOT NULL,
    film TEXT,
    maison TEXT,
    mode_deblocage TEXT,
    horaires_sommeil_maison TEXT,
    horaires_restaurant TEXT,
    horaires_magasin TEXT,
    id_extension INTEGER NOT NULL,
    FOREIGN KEY (id_extension) REFERENCES Extension (id_extension)
        ON UPDATE CASCADE ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS Animal (
    id_animal INTEGER PRIMARY KEY,
    nom TEXT NOT NULL,
    type TEXT,
    mode_deblocage TEXT,
    horaires_apparition TEXT,
    nourriture_favorite TEXT,
    approche TEXT,
    id_biome INTEGER NOT NULL,
    FOREIGN KEY (id_biome) REFERENCES Biome (id_biome)
        ON UPDATE CASCADE ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS Ressource (
    id_ressource INTEGER PRIMARY KEY,
    nom TEXT NOT NULL,
    type TEXT,
    valeur_achat REAL,
    valeur_vente REAL,
    energie INTEGER,
    cout_graine REAL,
    nb_arrosages INTEGER,
    temps_pousse TEXT,
    ressources_necessaires TEXT,
    id_biome INTEGER,
    id_extension INTEGER NOT NULL,
    FOREIGN KEY (id_biome) REFERENCES Biome (id_biome)
        ON UPDATE CASCADE ON DELETE RESTRICT,
    FOREIGN KEY (id_extension) REFERENCES Extension (id_extension)
        ON UPDATE CASCADE ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS Recette (
    id_recette INTEGER PRIMARY KEY,
    nom TEXT NOT NULL,
    categorie TEXT,
    nb_etoile INTEGER,
    energie INTEGER,
    valeur_vente REAL,
    id_extension INTEGER NOT NULL,
    FOREIGN KEY (id_extension) REFERENCES Extension (id_extension)
        ON UPDATE CASCADE ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS Contient (
    id_recette INTEGER NOT NULL,
    id_ressource INTEGER NOT NULL,
    PRIMARY KEY (id_recette, id_ressource),
    FOREIGN KEY (id_recette) REFERENCES Recette (id_recette)
        ON UPDATE CASCADE ON DELETE CASCADE,
    FOREIGN KEY (id_ressource) REFERENCES Ressource (id_ressource)
        ON UPDATE CASCADE ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS Utilisateur (
    id_utilisateur INTEGER PRIMARY KEY,
    pseudo TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS Debloque_perso (
    id_utilisateur INTEGER NOT NULL,
    id_perso INTEGER NOT NULL,
    possede INTEGER NOT NULL DEFAULT 0 CHECK (possede IN (0, 1)),
    niveau_amitie INTEGER CHECK (niveau_amitie BETWEEN 0 AND 10),
    cadeau_1 TEXT,
    cadeau_2 TEXT,
    cadeau_3 TEXT,
    cadeau_1_valide INTEGER NOT NULL DEFAULT 0 CHECK (cadeau_1_valide IN (0, 1)),
    cadeau_2_valide INTEGER NOT NULL DEFAULT 0 CHECK (cadeau_2_valide IN (0, 1)),
    cadeau_3_valide INTEGER NOT NULL DEFAULT 0 CHECK (cadeau_3_valide IN (0, 1)),
    discussion_quotidienne TEXT,
    PRIMARY KEY (id_utilisateur, id_perso),
    FOREIGN KEY (id_utilisateur) REFERENCES Utilisateur (id_utilisateur)
        ON UPDATE CASCADE ON DELETE CASCADE,
    FOREIGN KEY (id_perso) REFERENCES Personnage (id_perso)
        ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS Debloque_animal (
    id_utilisateur INTEGER NOT NULL,
    id_animal INTEGER NOT NULL,
    possede INTEGER NOT NULL DEFAULT 0 CHECK (possede IN (0, 1)),
    niveau_amitie INTEGER CHECK (niveau_amitie BETWEEN 0 AND 10),
    nb_fois_nourri INTEGER NOT NULL DEFAULT 0 CHECK (nb_fois_nourri >= 0),
    nourri_aujourdhui INTEGER NOT NULL DEFAULT 0 CHECK (nourri_aujourdhui IN (0, 1)),
    PRIMARY KEY (id_utilisateur, id_animal),
    FOREIGN KEY (id_utilisateur) REFERENCES Utilisateur (id_utilisateur)
        ON UPDATE CASCADE ON DELETE CASCADE,
    FOREIGN KEY (id_animal) REFERENCES Animal (id_animal)
        ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS Debloque_ressource (
    id_utilisateur INTEGER NOT NULL,
    id_ressource INTEGER NOT NULL,
    possede INTEGER NOT NULL DEFAULT 0 CHECK (possede IN (0, 1)),
    PRIMARY KEY (id_utilisateur, id_ressource),
    FOREIGN KEY (id_utilisateur) REFERENCES Utilisateur (id_utilisateur)
        ON UPDATE CASCADE ON DELETE CASCADE,
    FOREIGN KEY (id_ressource) REFERENCES Ressource (id_ressource)
        ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS Debloque_recette (
    id_utilisateur INTEGER NOT NULL,
    id_recette INTEGER NOT NULL,
    possede INTEGER NOT NULL DEFAULT 0 CHECK (possede IN (0, 1)),
    PRIMARY KEY (id_utilisateur, id_recette),
    FOREIGN KEY (id_utilisateur) REFERENCES Utilisateur (id_utilisateur)
        ON UPDATE CASCADE ON DELETE CASCADE,
    FOREIGN KEY (id_recette) REFERENCES Recette (id_recette)
        ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS Objectif_predefini (
    id_objectif_pred INTEGER PRIMARY KEY,
    categorie TEXT NOT NULL,
    libelle_template TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS Objectif (
    id_objectif INTEGER PRIMARY KEY,
    id_utilisateur INTEGER NOT NULL,
    libelle_final TEXT NOT NULL,
    est_complete INTEGER NOT NULL DEFAULT 0 CHECK (est_complete IN (0, 1)),
    date_creation TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    est_predefini INTEGER NOT NULL DEFAULT 0 CHECK (est_predefini IN (0, 1)),
    valide INTEGER NOT NULL DEFAULT 0 CHECK (valide IN (0, 1)),
    valeur_cible INTEGER,
    FOREIGN KEY (id_utilisateur) REFERENCES Utilisateur (id_utilisateur)
        ON UPDATE CASCADE ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS Objectif_modele (
    id_objectif INTEGER NOT NULL,
    id_objectif_pred INTEGER NOT NULL,
    PRIMARY KEY (id_objectif, id_objectif_pred),
    FOREIGN KEY (id_objectif) REFERENCES Objectif (id_objectif)
        ON UPDATE CASCADE ON DELETE CASCADE,
    FOREIGN KEY (id_objectif_pred) REFERENCES Objectif_predefini (id_objectif_pred)
        ON UPDATE CASCADE ON DELETE RESTRICT
);

INSERT OR IGNORE INTO Objectif_predefini (id_objectif_pred, categorie, libelle_template) VALUES
    (1, 'Monnaie du jeu', 'Avoir {cible} pièces étoile'),
    (2, 'Monnaie du jeu', 'Avoir {cible} dreamlight'),
    (3, 'Animaux', 'Monter {animal} au niveau {cible}'),
    (4, 'Animaux', 'Nourrir {animal}'),
    (5, 'Personnages', 'Monter {personnage} au niveau {cible}'),
    (6, 'Personnages', 'Débloquer {personnage}');

CREATE INDEX IF NOT EXISTS idx_personnage_extension
    ON Personnage (id_extension);
CREATE INDEX IF NOT EXISTS idx_biome_extension
    ON Biome (id_extension);
CREATE INDEX IF NOT EXISTS idx_animal_biome
    ON Animal (id_biome);
CREATE INDEX IF NOT EXISTS idx_ressource_extension
    ON Ressource (id_extension);
CREATE INDEX IF NOT EXISTS idx_ressource_biome
    ON Ressource (id_biome);
CREATE INDEX IF NOT EXISTS idx_recette_extension
    ON Recette (id_extension);
CREATE INDEX IF NOT EXISTS idx_contient_ressource
    ON Contient (id_ressource);
CREATE INDEX IF NOT EXISTS idx_debloque_perso_personnage
    ON Debloque_perso (id_perso);
CREATE INDEX IF NOT EXISTS idx_debloque_animal_animal
    ON Debloque_animal (id_animal);
CREATE INDEX IF NOT EXISTS idx_debloque_ressource_ressource
    ON Debloque_ressource (id_ressource);
CREATE INDEX IF NOT EXISTS idx_debloque_recette_recette
    ON Debloque_recette (id_recette);
CREATE INDEX IF NOT EXISTS idx_objectif_utilisateur
    ON Objectif (id_utilisateur);
CREATE INDEX IF NOT EXISTS idx_objectif_modele_predefini
    ON Objectif_modele (id_objectif_pred);
