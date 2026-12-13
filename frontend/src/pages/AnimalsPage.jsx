import { useEffect, useMemo, useState } from "react";
import { Check, Circle } from "lucide-react";
import { api } from "../api.js";
import { PageHeader } from "../components/PageHeader.jsx";
import AnimalDetailModal from "../components/AnimalDetailModal.jsx";

export default function AnimalsPage({ preferences, initialAnimalId }) {
  const [animals, setAnimals] = useState([]);
  const [biomes, setBiomes] = useState([]);
  const [search, setSearch] = useState("");
  const [unownedOnly, setUnownedOnly] = useState(false);
  const [biome, setBiome] = useState("Tous les biomes");
  const [availability, setAvailability] = useState("Toutes les disponibilités");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    Promise.all([api.getAnimals(), api.getBiomes()])
      .then(([animalsData, biomesData]) => {
        setAnimals(animalsData);
        setBiomes(biomesData);
        if (initialAnimalId) setSelected(animalsData.find((item) => item.id === initialAnimalId) ?? null);
      })
      .catch(() => setAnimals([]));
  }, [initialAnimalId]);

  const availableAnimals = animals.filter((animal) =>
    preferences.extensions.includes(String(animal.extension)),
  );
  const filtered = useMemo(() => availableAnimals.filter((animal) =>
    animal.name.toLocaleLowerCase("fr").includes(search.toLocaleLowerCase("fr"))
    && (!unownedOnly || !animal.owned)
    && (biome === "Tous les biomes" || animal.biome === biome)
    && (availability === "Toutes les disponibilités"
      || (availability === "Disponible aujourd’hui" ? animal.availableToday : !animal.availableToday)),
  ), [availableAnimals, availability, biome, search, unownedOnly]);
  const species = [...new Set(filtered.map((animal) => animal.species))];

  async function toggleOwned(animal) {
    await api.updateAnimal(animal.id, { possede: !animal.owned });
    setAnimals((current) => current.map((item) =>
      item.id === animal.id ? { ...item, owned: !item.owned } : item,
    ));
  }

  async function feedAnimal(animal) {
    await api.updateAnimal(animal.id, {
      nourri_aujourdhui: true,
      nb_fois_nourri: animal.feedCount + 1,
    });
    setAnimals((current) => current.map((item) =>
      item.id === animal.id
        ? { ...item, fedToday: true, feedCount: item.feedCount + 1 }
        : item,
    ));
    setSelected((current) => current?.id === animal.id
      ? { ...current, fedToday: true, feedCount: current.feedCount + 1 }
      : current);
  }

  return (
    <div className="page">
      <PageHeader eyebrow="RENCONTRES DU VILLAGE" title="Animaux" description="Découvre les créatures et suis tes rencontres." search={{ value: search, placeholder: "Rechercher un animal…" }} onSearch={setSearch} />
      <div className="filters-row">
        <label className="filter-check"><input type="checkbox" checked={unownedOnly} onChange={(event) => setUnownedOnly(event.target.checked)} /> Non possédés</label>
        <select aria-label="Filtrer par biome" value={biome} onChange={(event) => setBiome(event.target.value)}><option>Tous les biomes</option>{biomes.filter((item) => preferences.extensions.includes(String(item.extensionId))).map((item) => <option key={item.id}>{item.name}</option>)}</select>
        <select aria-label="Filtrer par disponibilité" value={availability} onChange={(event) => setAvailability(event.target.value)}><option>Toutes les disponibilités</option><option>Disponible aujourd’hui</option><option>Pas aujourd’hui</option></select>
      </div>
      {species.map((group) => (
        <section className="animal-group" key={group}>
          <div className="section-heading"><h2>{group}</h2><span className="count-pill">{filtered.filter((animal) => animal.species === group).length}</span></div>
          <div className="animal-grid">
            {filtered.filter((animal) => animal.species === group).map((animal) => (
              <article className={`animal-card${animal.owned ? " owned" : ""}`} key={animal.id}>
                <label className="owned-toggle" onClick={(event) => event.stopPropagation()}>
                  <input type="checkbox" checked={animal.owned} onChange={() => toggleOwned(animal)} />
                  <span><Check size={13} /></span><span className="sr-only">Possédé : {animal.name}</span>
                </label>
                {animal.availableToday && <span className="available-badge">Dispo</span>}
                <button className="animal-card-content" onClick={() => setSelected(animal)}>
                  <span className="animal-avatar">✦</span>
                  <strong>{animal.name}</strong>
                  <small>{animal.biome}</small>
                </button>
                <div className="feed-dots" aria-label={`${animal.feedCount} nourrissages sur ${animal.feedsRequired} requis`}>
                  {Array.from({ length: animal.feedsRequired }, (_, index) =>
                    <Circle key={index} size={11} className={index < animal.feedCount ? "feed-dot filled" : "feed-dot"} />,
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
      {!filtered.length && <p className="empty-state">Aucun animal ne correspond à ces filtres.</p>}
      {selected && (
        <AnimalDetailModal
          animal={selected}
          fedToday={selected.fedToday}
          onFeed={() => feedAnimal(selected)}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
