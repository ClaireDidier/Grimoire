import { useState } from "react";
import { X, Minus, Plus, Home, MapPin, Sparkles, BriefcaseBusiness } from "lucide-react";
import { extensions, quests } from "../data/mockData.js";

export default function CharacterDetailModal({ character, level, onLevelChange, onClose, daily, onDailyChange }) {
  const [spoilersOpen, setSpoilersOpen] = useState({});
  const characterQuests = quests.filter((quest) => quest.characterId === character.id);
  const extensionName = extensions.find((extension) => extension.id === character.extension)?.name;

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal character-modal" role="dialog" aria-modal="true" aria-labelledby="character-modal-title">
        <button className="icon-button modal-close" onClick={onClose} aria-label="Fermer"><X size={20} /></button>
        <div className="detail-intro">
          <div className="portrait character-portrait">{character.emoji}</div>
          <div>
            <p className="eyebrow">{character.role}</p>
            <h2 id="character-modal-title">{character.name}</h2>
            <div className="level-control">
              <button className="icon-button" onClick={() => onLevelChange(Math.max(1, level - 1))} aria-label="Diminuer le niveau"><Minus size={16} /></button>
              <span>Niveau d’amitié <strong>{level}/10</strong></span>
              <button className="icon-button" onClick={() => onLevelChange(Math.min(10, level + 1))} aria-label="Augmenter le niveau"><Plus size={16} /></button>
            </div>
          </div>
        </div>

        <div className="detail-facts">
          <p><Sparkles size={16} /><span><b>Extension</b>{extensionName}</span></p>
          <p><MapPin size={16} /><span><b>Localisation</b>{character.location}</span></p>
          <p><Home size={16} /><span><b>Maison</b>{character.home}</span></p>
          <p><BriefcaseBusiness size={16} /><span><b>Rôle</b>{character.role}</span></p>
        </div>

        <section className="daily-tracker">
          <h3>Suivi quotidien</h3>
          <label className="check-row"><input type="checkbox" checked={Boolean(daily.discussed)} onChange={(event) => onDailyChange({ ...daily, discussed: event.target.checked })} /> Discussion journalière</label>
          <div className="gift-checks">
            {[0, 1, 2].map((index) => (
              <label className="check-row" key={index}>
                <input type="checkbox" checked={Boolean(daily.gifts?.[index])} onChange={(event) => {
                  const gifts = [...(daily.gifts ?? [false, false, false])];
                  gifts[index] = event.target.checked;
                  onDailyChange({ ...daily, gifts });
                }} />
                Cadeau {index + 1}
              </label>
            ))}
          </div>
        </section>

        <section className="quest-list">
          <h3>Quêtes</h3>
          {characterQuests.length ? characterQuests.map((quest) => (
            <article className="quest-item" key={quest.id}>
              <h4>{quest.title}</h4>
              <p>{quest.detail}</p>
              <button className="spoiler-toggle" onClick={() => setSpoilersOpen((current) => ({ ...current, [quest.id]: !current[quest.id] }))}>
                {spoilersOpen[quest.id] ? "Masquer la solution" : "Afficher la solution"}
              </button>
              {spoilersOpen[quest.id] && <p className="spoiler-content">{quest.solution}</p>}
            </article>
          )) : <p className="muted">Aucune quête de démonstration renseignée.</p>}
        </section>
      </section>
    </div>
  );
}

