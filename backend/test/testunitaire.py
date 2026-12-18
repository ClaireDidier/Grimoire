import json
import shutil
import sqlite3
import subprocess
import sys
import tempfile
import time
import unittest
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen


BACKEND_DIR = Path(__file__).resolve().parents[1]
DATABASE_SOURCE = BACKEND_DIR / "data" / "grimoire.db"
PORT = 31987
BASE_URL = f"http://127.0.0.1:{PORT}"


class GrimoireApiTestCase(unittest.TestCase):
    """Base commune pour les tests HTTP de l'API."""

    @classmethod
    def setUpClass(cls):
        cls.temp_dir = tempfile.TemporaryDirectory(ignore_cleanup_errors=True)
        cls.database_path = Path(cls.temp_dir.name) / "grimoire-test.db"
        shutil.copy2(DATABASE_SOURCE, cls.database_path)

        cls.server = subprocess.Popen(
            ["node", "server.js"],
            cwd=BACKEND_DIR,
            env={
                **dict(__import__("os").environ),
                "PORT": str(PORT),
                "DB_PATH": str(cls.database_path),
            },
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )

        for _ in range(40):
            try:
                cls.request("GET", "/api/health")
                break
            except (HTTPError, URLError, TimeoutError):
                time.sleep(0.1)
        else:
            cls.server.terminate()
            cls.server.wait(timeout=5)
            raise RuntimeError("Le serveur API de test ne démarre pas")

        connection = sqlite3.connect(cls.database_path)
        try:
            cls.character_id = connection.execute(
                "SELECT id_perso FROM Personnage ORDER BY id_perso LIMIT 1"
            ).fetchone()[0]
            cls.animal_id = connection.execute(
                "SELECT id_animal FROM Animal ORDER BY id_animal LIMIT 1"
            ).fetchone()[0]
            cls.animal_biome = connection.execute(
                """
                SELECT b.nom
                FROM Animal a
                JOIN Biome b ON b.id_biome = a.id_biome
                WHERE a.id_animal = ?
                """,
                (cls.animal_id,),
            ).fetchone()[0]
        finally:
            connection.close()

    @classmethod
    def tearDownClass(cls):
        cls.server.terminate()
        cls.server.wait(timeout=5)
        time.sleep(0.2)
        cls.temp_dir.cleanup()

    @classmethod
    def request(cls, method, path, body=None):
        data = None if body is None else json.dumps(body).encode("utf-8")
        request = Request(
            BASE_URL + path,
            data=data,
            method=method,
            headers={"Content-Type": "application/json"},
        )
        with urlopen(request, timeout=2) as response:
            payload = response.read()
            if not payload:
                return response.status, None
            content_type = response.headers.get("Content-Type", "")
            if "application/json" in content_type:
                return response.status, json.loads(payload)
            return response.status, payload.decode("utf-8")

    def setUp(self):
        connection = sqlite3.connect(self.database_path)
        try:
            connection.execute(
                "DELETE FROM Debloque_perso WHERE id_utilisateur = 1 AND id_perso = ?",
                (self.character_id,),
            )
            connection.execute(
                "DELETE FROM Debloque_animal WHERE id_utilisateur = 1 AND id_animal = ?",
                (self.animal_id,),
            )
            connection.commit()
        finally:
            connection.close()


class TestCalculPourcentagePossessions(GrimoireApiTestCase):
    """Tests du calcul du pourcentage d'éléments possédés."""

    def test_calcul_correct_du_pourcentage(self):
        script = (
            f"import('{(BACKEND_DIR / 'routes' / 'player.js').as_uri()}')"
            ".then(module => console.log(module.calculateProgressPercentage(4, 1)))"
        )
        result = subprocess.run(
            ["node", "--input-type=module", "-e", script],
            cwd=BACKEND_DIR,
            capture_output=True,
            text=True,
            check=True,
        )
        self.assertEqual(result.stdout.strip(), "25")

    def test_zero_element_donne_zero_pourcent(self):
        script = (
            f"import('{(BACKEND_DIR / 'routes' / 'player.js').as_uri()}')"
            ".then(module => console.log(module.calculateProgressPercentage(0, 0)))"
        )
        result = subprocess.run(
            ["node", "--input-type=module", "-e", script],
            cwd=BACKEND_DIR,
            capture_output=True,
            text=True,
            check=True,
        )
        self.assertEqual(result.stdout.strip(), "0")

    def test_route_progression_retourne_un_pourcentage(self):
        status, payload = self.request("GET", "/api/player/progress")

        self.assertEqual(status, 200)
        self.assertIn("percentage", payload)
        self.assertGreaterEqual(payload["percentage"], 0)
        self.assertLessEqual(payload["percentage"], 100)


class TestIncrementationNiveauxAmitie(GrimoireApiTestCase):
    """Tests de mise à jour des niveaux d'amitié."""

    def test_incrementer_niveau_personnage_met_a_jour_le_compteur(self):
        status, _ = self.request(
            "PUT",
            f"/api/characters/{self.character_id}",
            {"niveau_amitie": 3},
        )
        self.assertEqual(status, 200)

        status, character = self.request("GET", f"/api/characters/{self.character_id}")

        self.assertEqual(status, 200)
        self.assertEqual(character["level"], 3)
        self.assertTrue(character["owned"])

    def test_incrementer_niveau_animal_met_a_jour_le_compteur(self):
        status, _ = self.request(
            "PUT",
            f"/api/animals/{self.animal_id}",
            {"niveau_amitie": 2},
        )
        self.assertEqual(status, 200)

        status, animals = self.request("GET", "/api/animals")
        animal = next(item for item in animals if item["id"] == self.animal_id)

        self.assertEqual(status, 200)
        self.assertEqual(animal["level"], 2)
        self.assertTrue(animal["owned"])


class TestLimitesNiveauxAmitie(GrimoireApiTestCase):
    """Tests des bornes acceptées pour les niveaux d'amitié."""

    def test_personnage_ne_peut_pas_depasser_10(self):
        with self.assertRaises(HTTPError) as context:
            self.request("PUT", f"/api/characters/{self.character_id}", {"niveau_amitie": 11})
        self.assertEqual(context.exception.code, 400)

    def test_personnage_ne_peut_pas_etre_negatif(self):
        with self.assertRaises(HTTPError) as context:
            self.request("PUT", f"/api/characters/{self.character_id}", {"niveau_amitie": -1})
        self.assertEqual(context.exception.code, 400)

    def test_animal_ne_peut_pas_depasser_5(self):
        with self.assertRaises(HTTPError) as context:
            self.request("PUT", f"/api/animals/{self.animal_id}", {"niveau_amitie": 6})
        self.assertEqual(context.exception.code, 400)

    def test_animal_ne_peut_pas_etre_negatif(self):
        with self.assertRaises(HTTPError) as context:
            self.request("PUT", f"/api/animals/{self.animal_id}", {"niveau_amitie": -1})
        self.assertEqual(context.exception.code, 400)


class TestFiltresAnimaux(GrimoireApiTestCase):
    """Tests des filtres de la liste des animaux."""

    def test_filtre_biome_affiche_uniquement_le_biome_demande(self):
        status, animals = self.request(
            "GET",
            f"/api/animals?biome={self.animal_biome}",
        )

        self.assertEqual(status, 200)
        self.assertGreater(len(animals), 0)
        self.assertTrue(all(animal["biome"] == self.animal_biome for animal in animals))

    def test_filtre_non_possede_affiche_uniquement_des_animaux_non_possedes(self):
        status, animals = self.request("GET", "/api/animals?non_possede=true")

        self.assertEqual(status, 200)
        self.assertTrue(all(not animal["owned"] for animal in animals))

    def test_filtre_disponibilite_separe_les_animaux_disponibles(self):
        status, available = self.request("GET", "/api/animals?dispo_aujourdhui=true")
        self.assertEqual(status, 200)
        self.assertTrue(all(animal["availableToday"] for animal in available))

        status, unavailable = self.request("GET", "/api/animals?dispo_aujourdhui=false")
        self.assertEqual(status, 200)
        self.assertTrue(all(not animal["availableToday"] for animal in unavailable))


class TestIdentifiantsInexistants(GrimoireApiTestCase):
    """Tests des réponses 404 pour des identifiants inexistants."""

    def test_personnage_inexistant_retourne_404(self):
        with self.assertRaises(HTTPError) as context:
            self.request("GET", "/api/characters/999999999")
        self.assertEqual(context.exception.code, 404)

    def test_animal_inexistant_retourne_404(self):
        with self.assertRaises(HTTPError) as context:
            self.request("PUT", "/api/animals/999999999", {"niveau_amitie": 1})
        self.assertEqual(context.exception.code, 404)


class TestNiveauxAmitieNegatifs(GrimoireApiTestCase):
    """Tests spécifiques du rejet d'un niveau d'amitié négatif."""

    def test_niveau_personnage_negatif_rejete(self):
        with self.assertRaises(HTTPError) as context:
            self.request("PUT", f"/api/characters/{self.character_id}", {"niveau_amitie": -1})
        self.assertEqual(context.exception.code, 400)

    def test_niveau_animal_negatif_rejete(self):
        with self.assertRaises(HTTPError) as context:
            self.request("PUT", f"/api/animals/{self.animal_id}", {"niveau_amitie": -1})
        self.assertEqual(context.exception.code, 400)


if __name__ == "__main__":
    unittest.main()

