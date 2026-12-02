import { useEffect, useMemo, useState } from "react";
import { Check, Circle } from "lucide-react";
import { animals as allAnimals, extensions } from "../data/mockData.js";
import { PageHeader } from "../components/PageHeader.jsx";
import AnimalDetailModal from "../components/AnimalDetailModal.jsx";

function getLocalDateKey() {
  const date = new Date();
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part) => String(part).padStart(2, "0"))
    .join("-");
}

export default function AnimalsPage({ preferences, ownedAnimalIds, setOwnedAnimalIds, animalFeedLog, setAnimalFeedLog, initialAnimalId }) {
  const [search, setSearch] = useState("");
  const [unownedOnly, setUnownedOnly] = useState(false);
  const [biome, setBiome] = useState("Tous les biomes");
  const [availability, setAvailability] = useState("Toutes les disponibilités");
  const [selected, setSelected] = useState(null);
  useEffect(() => {
    if (initialAnimalId) {
      const animal = allAnimals.find((item) => item.id === initialAnimalId);
      if (animal && preferences.extensions.includes(animal.extension)) setSelected(animal);
    }
  }, [initialAnimalId, preferences.extensions]);
  const animals = allAnimals.filter((animal) => preferences.extensions.includes(animal.extension));
  const biomes = [...new Set(animals.map((animal) => animal.biome))];
  const filtered = useMemo(() => animals.filter((animal) =>
    animal.name.toLocaleLowerCase("fr").includes(search.toLocaleLowerCase("fr"))
    && (!unownedOnly || !ownedAnimalIds.includes(animal.id))
    && (biome === "Tous les biomes" || animal.biome === biome)
    && (availability === "Toutes les disponibilités" || (availability === "Disponible aujourd’hui" ? animal.availableToday : !animal.availableToday)),
  ), [animals, availability, biome, ownedAnimalIds, search, unownedOnly]);
  const species = [...new Set(filtered.map((animal) => animal.species))];

  return (
    <div className="page">
      <PageHeader eyebrow="RENCONTRES DU VILLAGE" title="Animaux" description="Découvre les créatures et suis tes rencontres." search={{ value: search, placeholder: "Rechercher un animal…" }} onSearch={setSearch} />
      <div className="filters-row">
        <label className="filter-check"><input type="checkbox" checked={unownedOnly} onChange={(event) => setUnownedOnly(event.target.checked)} /> Non possédés</label>
        <select aria-label="Filtrer par biome" value={biome} onChange={(event) => setBiome(event.target.value)}><option>Tous les biomes</option>{biomes.map((item) => <option key={item}>{item}</option>)}</select>
        <select aria-label="Filtrer par disponibilité" value={availability} onChange={(event) => setAvailability(event.target.value)}><option>Toutes les disponibilités</option><option>Disponible aujourd’hui</option><option>Pas aujourd’hui</option></select>
      </div>
      {species.map((group) => (
        <section className="animal-group" key={group}>
          <div className="section-heading"><h2>{group}</h2><span className="count-pill">{filtered.filter((animal) => animal.species === group).length}</span></div>
          <div className="animal-grid">
            {filtered.filter((animal) => animal.species === group).map((animal) => {
              const owned = ownedAnimalIds.includes(animal.id);
              const feedCount = animalFeedLog[animal.id]?.count ?? animal.fed;
              return (
                <article className={`animal-card${owned ? " owned" : ""}`} key={animal.id}>
                  <label className="owned-toggle" onClick={(event) => event.stopPropagation()}>
                    <input type="checkbox" checked={owned} onChange={() => setOwnedAnimalIds(owned ? ownedAnimalIds.filter((id) => id !== animal.id) : [...ownedAnimalIds, animal.id])} />
                    <span><Check size={13} /></span><span className="sr-only">Possédé : {animal.name}</span>
                  </label>
                  {animal.availableToday && <span className="available-badge">Dispo</span>}
                  <button className="animal-card-content" onClick={() => setSelected(animal)}>
                    <span className="animal-avatar">{animal.emoji}</span>
                    <strong>{animal.name}</strong>
                    <small>{animal.biome}</small>
                  </button>
                  <div className="feed-dots" aria-label={`${feedCount} nourrissages sur ${animal.feedsRequired} requis`}>
                    {Array.from({ length: animal.feedsRequired }, (_, index) => <Circle key={index} size={11} className={index < feedCount ? "feed-dot filled" : "feed-dot"} />)}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
      {!filtered.length && <p className="empty-state">Aucun animal ne correspond à ces filtres.</p>}
      {selected && (
        <AnimalDetailModal
          animal={selected}
          fedToday={animalFeedLog[selected.id]?.date === getLocalDateKey()}
          onFeed={() => {
            const current = animalFeedLog[selected.id];
          const today = getLocalDateKey();
            if (current?.date !== today) setAnimalFeedLog({ ...animalFeedLog, [selected.id]: { date: today, count: (current?.count ?? selected.fed) + 1 } });
          }}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
