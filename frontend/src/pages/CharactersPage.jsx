import { useEffect, useMemo, useState } from "react";
import { Check, Circle } from "lucide-react";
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

  function getCurrentLocation(character) {
    const now = new Date();
    const minutes = now.getHours() * 60 + now.getMinutes();
    const inSchedule = (schedule) => {
      if (!schedule) return false;
      return schedule.split("/").some((range) => {
        const times = [...range.matchAll(/(\d{1,2})h(?:(\d{2}))?/g)].map((match) =>
          Number(match[1]) * 60 + Number(match[2] ?? 0),
        );
        if (times.length < 2) return false;
        const [start, end] = times;
        return start <= end ? minutes >= start && minutes <= end : minutes >= start || minutes <= end;
      });
    };

    if (inSchedule(character.restaurantHours)) return "Restaurant";
    if (inSchedule(character.shopHours)) return "Magasin";
    if (inSchedule(character.sleepHours)) return "Maison";
    return "Village";
  }

  async function updateCharacter(id, data) {
    const level = data.niveau_amitie;
    const update = level !== undefined
      ? { ...data, possede: level > 0 }
      : data;
    await api.updateCharacter(id, update);
    setCharacters((current) => current.map((character) =>
      character.id === id
        ? {
            ...character,
            ...update,
            level: update.niveau_amitie ?? character.level,
            owned: update.possede ?? character.owned,
            daily: update.discussion_quotidienne !== undefined
              ? {
                  discussed: update.discussion_quotidienne,
                  gifts: [
                    Boolean(update.cadeau1_valide),
                    Boolean(update.cadeau2_valide),
                    Boolean(update.cadeau3_valide),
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
          <article className={`character-card${character.owned ? " owned" : ""}`} key={character.id}>
            <label className="owned-toggle" onClick={(event) => event.stopPropagation()}>
              <input type="checkbox" checked={character.owned} disabled={character.level > 0} onChange={() => updateCharacter(character.id, { possede: !character.owned })} />
              <span><Check size={13} /></span><span className="sr-only">Possédé : {character.name}</span>
            </label>
            {character.owned && (
              <span className="character-location-badge">{getCurrentLocation(character)}</span>
            )}
            <button className="character-card-content" onClick={() => setSelected(character)}>
              <span className="character-avatar">✦</span>
              <div className="friendship-dots character-friendship-dots" aria-label={`Niveau d’amitié ${character.level ?? 0} sur 10`}>
                {Array.from({ length: 10 }, (_, index) =>
                  <Circle key={index} size={8} className={index < (character.level ?? 0) ? "friendship-dot filled" : "friendship-dot"} />,
                )}
              </div>
              <strong className="card-name">{character.name}</strong>
              <span className="card-role">{character.role}</span>
            </button>
          </article>
        ))}
        {!filtered.length && <p className="empty-state">Aucun personnage ne correspond à ces filtres.</p>}
      </div>
      {selected && (
        <CharacterDetailModal
          character={selected}
          onOwnedChange={(owned) => {
            if (selected.level > 0 && !owned) return;
            updateCharacter(selected.id, { possede: owned });
            setSelected((current) => ({ ...current, owned }));
          }}
          level={selected.level}
          onLevelChange={(level) => {
            updateCharacter(selected.id, { niveau_amitie: level, possede: level > 0 });
            setSelected((current) => ({ ...current, level, owned: level > 0 }));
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
