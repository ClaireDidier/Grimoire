import { useEffect, useMemo, useState } from "react";
import { Clock3, Home, MapPin, Utensils } from "lucide-react";
import { characters as allCharacters, extensions } from "../data/mockData.js";
import { PageHeader } from "../components/PageHeader.jsx";
import CharacterDetailModal from "../components/CharacterDetailModal.jsx";

const availabilityIcon = {
  Maison: Home,
  Restaurant: Utensils,
  Vadrouille: MapPin,
  Indisponible: Clock3,
};

export default function CharactersPage({ preferences, characterLevels, setCharacterLevels, characterDaily, setCharacterDaily, initialCharacterId }) {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("Tous les rôles");
  const [underTen, setUnderTen] = useState(false);
  const [extension, setExtension] = useState("Toutes les extensions");
  const [selected, setSelected] = useState(null);
  useEffect(() => {
    if (initialCharacterId) {
      const character = allCharacters.find((item) => item.id === initialCharacterId);
      if (character && preferences.extensions.includes(character.extension)) setSelected(character);
    }
  }, [initialCharacterId, preferences.extensions]);
  const availableCharacters = allCharacters.filter((character) => preferences.extensions.includes(character.extension));
  const roles = [...new Set(availableCharacters.map((character) => character.role))];
  const filtered = useMemo(() => availableCharacters.filter((character) => {
    const level = characterLevels[character.id] ?? character.level;
    return character.name.toLocaleLowerCase("fr").includes(search.toLocaleLowerCase("fr"))
      && (role === "Tous les rôles" || character.role === role)
      && (!underTen || level < 10)
      && (extension === "Toutes les extensions" || character.extension === extension);
  }), [availableCharacters, characterLevels, extension, role, search, underTen]);

  return (
    <div className="page">
      <PageHeader eyebrow="TON PETIT VILLAGE" title="Personnages" description="Suis tes amitiés et retrouve les quêtes de chacun." search={{ value: search, placeholder: "Rechercher un personnage…" }} onSearch={setSearch} />
      <div className="filters-row">
        <select aria-label="Filtrer par rôle" value={role} onChange={(event) => setRole(event.target.value)}><option>Tous les rôles</option>{roles.map((item) => <option key={item}>{item}</option>)}</select>
        <select aria-label="Filtrer par extension" value={extension} onChange={(event) => setExtension(event.target.value)}><option>Toutes les extensions</option>{extensions.filter((item) => preferences.extensions.includes(item.id)).map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
        <label className="filter-check"><input type="checkbox" checked={underTen} onChange={(event) => setUnderTen(event.target.checked)} /> Niveau &lt; 10</label>
      </div>
      <p className="results-note">{filtered.length} personnage{filtered.length !== 1 ? "s" : ""}</p>
      <div className="character-grid">
        {filtered.map((character) => {
          const level = characterLevels[character.id] ?? character.level;
          const AvailabilityIcon = availabilityIcon[character.availability];
          return (
            <button className="character-card" key={character.id} onClick={() => setSelected(character)}>
              <span className="card-topline"><span className="level-badge">♡ {level}</span><span className={`availability ${character.availability === "Indisponible" ? "unavailable" : ""}`} title={character.availability}><AvailabilityIcon size={15} /> <span>{character.availability}</span></span></span>
              <span className="character-avatar">{character.emoji}</span>
              <strong className="card-name">{character.name}</strong>
              <span className="card-role">{character.role}</span>
              <span className="card-progress-label">Quêtes <span>{character.quests}/{character.totalQuests}</span></span>
              <span className="mini-progress"><span style={{ width: `${character.quests / character.totalQuests * 100}%` }} /></span>
            </button>
          );
        })}
        {!filtered.length && <p className="empty-state">Aucun personnage ne correspond à ces filtres.</p>}
      </div>
      {selected && (
        <CharacterDetailModal
          character={selected}
          level={characterLevels[selected.id] ?? selected.level}
          onLevelChange={(level) => setCharacterLevels({ ...characterLevels, [selected.id]: level })}
          daily={characterDaily[selected.id] ?? {}}
          onDailyChange={(daily) => setCharacterDaily({ ...characterDaily, [selected.id]: daily })}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
