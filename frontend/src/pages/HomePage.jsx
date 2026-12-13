import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Check, ChevronRight, Clock3, Settings, Sparkles } from "lucide-react";
import { api } from "../api.js";

export default function HomePage({ preferences, setPreferences }) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [characters, setCharacters] = useState([]);
  const [animals, setAnimals] = useState([]);
  const [extensions, setExtensions] = useState([]);
  const [progress, setProgress] = useState(0);
  const [checklist, setChecklist] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    Promise.all([
      api.getCharacters(),
      api.getAnimals(),
      api.getExtensions(),
      api.getProgress(),
      api.getChecklist(),
    ]).then(([charactersData, animalsData, extensionsData, progressData, checklistData]) => {
      setCharacters(charactersData);
      setAnimals(animalsData);
      setExtensions(extensionsData);
      setProgress(progressData.percentage);
      setChecklist(checklistData);
    }).catch(() => {});
  }, []);
  const availableCharacters = characters.filter((character) => preferences.extensions.includes(String(character.extension)));
  const leastAdvanced = useMemo(
    () => [...availableCharacters].sort((a, b) => a.level - b.level).slice(0, 3),
    [availableCharacters],
  );
  const availableAnimals = animals.filter((animal) =>
    animal.availableToday && !animal.owned && preferences.extensions.includes(String(animal.extension)),
  );
  const completedMissions = checklist.filter((item) => item.done).length;

  return (
    <div className="page home-page">
      <header className="home-topbar">
        <div className="brand-mark">✦ <span>LE GRIMOIRE</span></div>
        <button className="icon-button settings-button" aria-label="Ouvrir les paramètres" onClick={() => setSettingsOpen(true)}><Settings size={19} /></button>
      </header>
      <section className="welcome-panel">
        <div className="welcome-copy">
          <p className="eyebrow">TON COMPAGNON DU JOUR</p>
          <h1>Hello {preferences.name || "Ami·e"} <span className="wave">✦</span></h1>
          <p>Un petit pas dans ton aventure, chaque jour.</p>
        </div>
        <div className="progress-card">
          <div className="progress-heading"><span>Progression globale</span><strong>{progress}%</strong></div>
          <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
          <span className="progress-caption">Calculée selon les extensions activées</span>
        </div>
        <span className="welcome-decoration">✺</span>
      </section>

      <section className="home-section">
        <div className="section-heading">
          <div><p className="eyebrow">À TON RYTHME</p><h2>Pour aujourd’hui</h2></div>
          <span className="count-pill">{completedMissions}/{checklist.length} terminées</span>
        </div>
        <div className="mission-card">
          {checklist.map((item) => (
            <label className={`mission-row${item.done ? " checked" : ""}`} key={item.id}>
              <input type="checkbox" checked={item.done} onChange={async (event) => {
                await api.updateChecklistItem(item.id, event.target.checked);
                setChecklist((current) => current.map((entry) => entry.id === item.id ? { ...entry, done: event.target.checked } : entry));
              }} />
              <span className="custom-check"><Check size={14} /></span>
              <span>{item.title}</span>
              <ChevronRight className="row-chevron" size={17} />
            </label>
          ))}
          {!checklist.length && <p className="empty-state">Aucun objectif dans ta checklist.</p>}
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading">
          <div><p className="eyebrow">UN PEU D’ATTENTION</p><h2>À rencontrer bientôt</h2></div>
          <button className="text-button" onClick={() => navigate("/personnages")}>Tout voir <ArrowRight size={15} /></button>
        </div>
        <div className="shortcut-grid">
          {leastAdvanced.map((character) => (
            <button className="shortcut-card" key={character.id} onClick={() => navigate("/personnages", { state: { characterId: character.id } })}>
              <span className="shortcut-avatar">✦</span>
              <span className="shortcut-info"><strong>{character.name}</strong><small>Niveau {character.level}/10</small></span>
              <span className="mini-progress"><span style={{ width: `${character.level * 10}%` }} /></span>
              <ChevronRight size={16} className="row-chevron" />
            </button>
          ))}
          {!leastAdvanced.length && <p className="empty-state">Active une extension dans les paramètres pour afficher les personnages.</p>}
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading">
          <div><p className="eyebrow">RENCONTRES DU JOUR</p><h2>Animaux à découvrir</h2></div>
          <button className="text-button" onClick={() => navigate("/animaux")}>Tout voir <ArrowRight size={15} /></button>
        </div>
        <div className="animal-today-grid">
          {availableAnimals.slice(0, 3).map((animal) => (
            <button className="today-animal" key={animal.id} onClick={() => navigate("/animaux")}>
              <span className="today-animal-emoji">✦</span><strong>{animal.name}</strong><small><Clock3 size={13} /> Aujourd’hui</small>
            </button>
          ))}
          {!availableAnimals.length && <p className="empty-state">Aucun animal disponible aujourd’hui selon tes extensions.</p>}
        </div>
      </section>

      <p className="legal-note"><Sparkles size={14} /> Le Grimoire est un guide non officiel développé par un fan.</p>

      {settingsOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setSettingsOpen(false)}>
          <section className="modal settings-modal" role="dialog" aria-modal="true" aria-labelledby="settings-title">
            <button className="icon-button modal-close" onClick={() => setSettingsOpen(false)} aria-label="Fermer"><span aria-hidden="true">×</span></button>
            <p className="eyebrow">TON ESPACE</p><h2 id="settings-title">Paramètres</h2>
            <label className="field-label">Prénom ou pseudo
              <input value={preferences.name} maxLength={24} onChange={(event) => setPreferences({ ...preferences, name: event.target.value })} placeholder="Comment t’appelles-tu ?" />
            </label>
            <fieldset className="extension-options"><legend>Extensions possédées</legend>
              {extensions.map((extension) => (
                <label className="check-row" key={extension.id}>
                  <input type="checkbox" checked={preferences.extensions.includes(String(extension.id))} onChange={(event) => {
                    const selected = event.target.checked
                      ? [...preferences.extensions, String(extension.id)]
                      : preferences.extensions.filter((id) => id !== String(extension.id));
                    setPreferences({ ...preferences, extensions: selected });
                  }} />
                  {extension.name}
                </label>
              ))}
            </fieldset>
            <p className="legal-panel">Le Grimoire est un guide non officiel développé par un fan. Tes préférences restent enregistrées localement sur cet appareil.</p>
            <button className="button button-primary settings-done" onClick={() => setSettingsOpen(false)}>Terminé</button>
          </section>
        </div>
      )}
    </div>
  );
}
