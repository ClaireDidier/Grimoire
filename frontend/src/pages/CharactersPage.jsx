import { useEffect, useMemo, useState } from "react";
import { Clock3, Home, MapPin, Utensils } from "lucide-react";
import { api } from "../api.js";
import { PageHeader } from "../components/PageHeader.jsx";
import CharacterDetailModal from "../components/CharacterDetailModal.jsx";

export default function CharactersPage({ preferences, initialCharacterId }) {
  const [characters, setCharacters] = useState([]);
  const [extensions, setExtensions] = useState([]);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("Tous les rôles");
  const [underTen, setUnderTen] = useState(false);
  const [extension, setExtension] = useState("Toutes les extensions");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    Promise.all([api.getCharacters(), api.getExtensions()])
      .then(([charactersData, extensionsData]) => {
        setCharacters(charactersData);
        setExtensions(extensionsData);
        if (initialCharacterId) {
          setSelected(charactersData.find((item) => item.id === initialCharacterId) ?? null);
        }
      })
      .catch(() => setCharacters([]));
  }, [initialCharacterId]);

  const availableCharacters = characters.filter((character) =>
    preferences.extensions.includes(String(character.extension)),
  );
  const roles = [...new Set(availableCharacters.map((character) => character.role))];
  const filtered = useMemo(() => availableCharacters.filter((character) =>
    character.name.toLocaleLowerCase("fr").includes(search.toLocaleLowerCase("fr"))
    && (role === "Tous les rôles" || character.role === role)
    && (!underTen || character.level < 10)
    && (extension === "Toutes les extensions" || String(character.extension) === extension),
  ), [availableCharacters, extension, role, search, underTen]);

  async function updateCharacter(id, data) {
    await api.updateCharacter(id, data);
    setCharacters((current) => current.map((character) =>
      character.id === id
        ? {
            ...character,
            ...data,
            level: data.niveau_amitie ?? character.level,
            owned: data.possede ?? character.owned,
            daily: data.discussion_quotidienne !== undefined
              ? {
                  discussed: data.discussion_quotidienne,
                  gifts: [
                    Boolean(data.cadeau1_valide),
                    Boolean(data.cadeau2_valide),
                    Boolean(data.cadeau3_valide),
                  ],
                }
              : character.daily,
          }
        : character,
    ));
  }

  return (
    <div className="page">
      <PageHeader eyebrow="TON PETIT VILLAGE" title="Personnages" description="Suis tes amitiés et retrouve les quêtes de chacun." search={{ value: search, placeholder: "Rechercher un personnage…" }} onSearch={setSearch} />
      <div className="filters-row">
        <select aria-label="Filtrer par rôle" value={role} onChange={(event) => setRole(event.target.value)}><option>Tous les rôles</option>{roles.map((item) => <option key={item}>{item}</option>)}</select>
        <select aria-label="Filtrer par extension" value={extension} onChange={(event) => setExtension(event.target.value)}><option>Toutes les extensions</option>{extensions.filter((item) => preferences.extensions.includes(String(item.id))).map((item) => <option key={item.id} value={String(item.id)}>{item.name}</option>)}</select>
        <label className="filter-check"><input type="checkbox" checked={underTen} onChange={(event) => setUnderTen(event.target.checked)} /> Niveau &lt; 10</label>
      </div>
      <p className="results-note">{filtered.length} personnage{filtered.length !== 1 ? "s" : ""}</p>
      <div className="character-grid">
        {filtered.map((character) => (
          <button className="character-card" key={character.id} onClick={() => setSelected(character)}>
            <span className="card-topline"><span className="level-badge">♡ {character.level}</span></span>
            <span className="character-avatar">✦</span>
            <strong className="card-name">{character.name}</strong>
            <span className="card-role">{character.role}</span>
          </button>
        ))}
        {!filtered.length && <p className="empty-state">Aucun personnage ne correspond à ces filtres.</p>}
      </div>
      {selected && (
        <CharacterDetailModal
          character={selected}
          onOwnedChange={(owned) => {
            updateCharacter(selected.id, { possede: owned });
            setSelected((current) => ({ ...current, owned }));
          }}
          level={selected.level}
          onLevelChange={(level) => {
            updateCharacter(selected.id, { niveau_amitie: level });
            setSelected((current) => ({ ...current, level }));
          }}
          daily={selected.daily ?? { discussed: false, gifts: [false, false, false] }}
          onDailyChange={(daily) => {
            updateCharacter(selected.id, {
              discussion_quotidienne: daily.discussed,
              cadeau1_valide: daily.gifts?.[0],
              cadeau2_valide: daily.gifts?.[1],
              cadeau3_valide: daily.gifts?.[2],
            });
            setSelected((current) => ({ ...current, daily }));
          }}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
