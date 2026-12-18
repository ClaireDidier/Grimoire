import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Check, Clock3, Plus, Settings, Sparkles, Trash2, X } from "lucide-react";
import { api } from "../api.js";

export default function HomePage({ preferences, setPreferences }) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [characters, setCharacters] = useState([]);
  const [animals, setAnimals] = useState([]);
  const [extensions, setExtensions] = useState([]);
  const [progress, setProgress] = useState(0);
  const [checklist, setChecklist] = useState([]);
  const [objectiveOpen, setObjectiveOpen] = useState(false);
  const [objectiveMode, setObjectiveMode] = useState("predefined");
  const [templates, setTemplates] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedTemplateId, setSelectedTemplateId] = useState("");
  const [customTitle, setCustomTitle] = useState("");
  const [target, setTarget] = useState("");
  const [entityId, setEntityId] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    Promise.all([
      api.getCharacters(),
      api.getAnimals(),
      api.getExtensions(),
      api.getProgress(),
      api.getChecklist(),
      api.getChecklistTemplates(),
    ]).then(([charactersData, animalsData, extensionsData, progressData, checklistData, templatesData]) => {
      setCharacters(charactersData);
      setAnimals(animalsData);
      setExtensions(extensionsData);
      setProgress(progressData.percentage);
      setChecklist(checklistData);
      setTemplates(templatesData);
      setSelectedCategory(templatesData[0]?.category ?? "");
      setSelectedTemplateId(String(templatesData[0]?.id ?? ""));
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
  const categories = [...new Set(templates.map((template) => template.category))];
  const categoryTemplates = templates.filter((template) => template.category === selectedCategory);
  const selectedTemplate = templates.find((template) => template.id === Number(selectedTemplateId));
  const canSubmitObjective = objectiveMode === "custom"
    ? customTitle.trim().length > 0
    : Boolean(selectedTemplate
      && (!selectedTemplate.needsTarget || (Number.isInteger(Number(target)) && Number(target) >= 1 && (!selectedTemplate.template.includes("niveau") || Number(target) <= (selectedTemplate.category === "Animaux" ? 5 : 10))))
      && (!selectedTemplate.needsAnimal || Boolean(entityId))
      && (!selectedTemplate.needsCharacter || Boolean(entityId)));

  async function submitObjective() {
    if (!canSubmitObjective) return;
    const created = objectiveMode === "custom"
      ? await api.addChecklistItem(customTitle)
      : await api.addChecklistItem({
          templateId: selectedTemplate.id,
          target: selectedTemplate.needsTarget ? Number(target) : undefined,
          animalId: selectedTemplate.needsAnimal ? Number(entityId) : undefined,
          characterId: selectedTemplate.needsCharacter ? Number(entityId) : undefined,
        });
    setChecklist((current) => [created, ...current]);
    setObjectiveOpen(false);
    setCustomTitle("");
    setTarget("");
    setEntityId("");
  }

  async function deleteObjective(id) {
    const previous = checklist;
    setChecklist((current) => current.filter((item) => item.id !== id));
    try {
      await api.deleteChecklistItem(id);
    } catch {
      setChecklist(previous);
    }
  }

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
          <div className="mission-heading-actions">
            <span className="count-pill">{completedMissions}/{checklist.length} terminées</span>
            <button className="icon-button add-objective-button" onClick={() => setObjectiveOpen(true)} aria-label="Ajouter un objectif"><Plus size={18} /></button>
          </div>
        </div>
        <div className="mission-card">
          {checklist.map((item) => (
            <div className={`mission-row${item.done ? " checked" : ""}`} key={item.id}>
              <label className="mission-check">
                <input type="checkbox" checked={item.done} onChange={async (event) => {
                  const done = event.target.checked;
                  const previousDone = item.done;
                  setChecklist((current) => current.map((entry) => entry.id === item.id ? { ...entry, done } : entry));
                  try {
                    await api.updateChecklistItem(item.id, done);
                  } catch {
                    setChecklist((current) => current.map((entry) => entry.id === item.id ? { ...entry, done: previousDone } : entry));
                  }
                }} />
                <span className="custom-check"><Check size={14} /></span>
                <span>{item.title}</span>
              </label>
              <button className="mission-delete" onClick={() => deleteObjective(item.id)} aria-label={`Supprimer ${item.title}`}><Trash2 size={15} /></button>
            </div>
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

      {objectiveOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setObjectiveOpen(false)}>
          <section className="modal objective-modal" role="dialog" aria-modal="true" aria-labelledby="objective-title">
            <button className="icon-button modal-close" onClick={() => setObjectiveOpen(false)} aria-label="Fermer"><X size={20} /></button>
            <p className="eyebrow">NOUVEL OBJECTIF</p>
            <h2 id="objective-title">Ajouter une tâche</h2>
            <div className="objective-mode">
              <button className={objectiveMode === "predefined" ? "selected" : ""} onClick={() => setObjectiveMode("predefined")}>Prédéfini</button>
              <button className={objectiveMode === "custom" ? "selected" : ""} onClick={() => setObjectiveMode("custom")}>Personnalisé</button>
            </div>

            {objectiveMode === "custom" ? (
              <label className="field-label">Titre de l’objectif
                <input value={customTitle} maxLength={120} onChange={(event) => setCustomTitle(event.target.value)} placeholder="Exemple : terminer la cuisine extérieure" />
              </label>
            ) : (
              <div className="objective-fields">
                <label className="field-label">Catégorie
                  <select value={selectedCategory} onChange={(event) => {
                    const category = event.target.value;
                    setSelectedCategory(category);
                    setSelectedTemplateId(String(templates.find((template) => template.category === category)?.id ?? ""));
                    setTarget("");
                    setEntityId("");
                  }}>
                    {categories.map((category) => <option key={category}>{category}</option>)}
                  </select>
                </label>
                <label className="field-label">Objectif
                  <select value={selectedTemplateId} onChange={(event) => {
                    setSelectedTemplateId(event.target.value);
                    setTarget("");
                    setEntityId("");
                  }}>
                    {categoryTemplates.map((template) => <option key={template.id} value={String(template.id)}>{template.template.replace("{cible}", "…").replace("{animal}", "…").replace("{personnage}", "…")}</option>)}
                  </select>
                </label>

                {selectedTemplate?.needsTarget && (
                  <label className="field-label">Valeur cible
                    <input type="number" min="1" max={selectedTemplate.template.includes("niveau") ? (selectedTemplate.category === "Animaux" ? 5 : 10) : 999999999} value={target} onChange={(event) => setTarget(event.target.value)} placeholder={selectedTemplate.template.includes("niveau") ? (selectedTemplate.category === "Animaux" ? "1 à 5" : "1 à 10") : "Montant"} />
                  </label>
                )}
                {selectedTemplate?.needsAnimal && (
                  <label className="field-label">Animal
                    <select value={entityId} onChange={(event) => setEntityId(event.target.value)}>
                      <option value="">Choisir un animal</option>
                      {[...animals].sort((a, b) => a.name.localeCompare(b.name, "fr")).map((animal) =>
                        <option key={animal.id} value={String(animal.id)}>{animal.name}</option>,
                      )}
                    </select>
                  </label>
                )}
                {selectedTemplate?.needsCharacter && (
                  <label className="field-label">Personnage
                    <select value={entityId} onChange={(event) => setEntityId(event.target.value)}>
                      <option value="">Choisir un personnage</option>
                      {[...characters].sort((a, b) => a.name.localeCompare(b.name, "fr")).map((character) =>
                        <option key={character.id} value={String(character.id)}>{character.name}</option>,
                      )}
                    </select>
                  </label>
                )}
              </div>
            )}
            <button className="button button-primary objective-submit" disabled={!canSubmitObjective} onClick={submitObjective}>Ajouter à la checklist</button>
          </section>
        </div>
      )}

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
            <button className="button button-primary settings-done" onClick={async () => {
              const pseudo = preferences.name.trim();
              if (pseudo) {
                await api.updatePlayer(pseudo).catch(() => {});
              }
              setSettingsOpen(false);
            }}>Terminé</button>
          </section>
        </div>
      )}
    </div>
  );
}
