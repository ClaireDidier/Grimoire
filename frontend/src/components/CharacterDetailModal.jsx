import { X, Minus, Plus, Home, MapPin, Sparkles, BriefcaseBusiness } from "lucide-react";

export default function CharacterDetailModal({ character, level, onLevelChange, onClose, daily, onDailyChange, onOwnedChange }) {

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
              <button className="icon-button" onClick={() => onLevelChange(Math.max(0, level - 1))} aria-label="Diminuer le niveau"><Minus size={16} /></button>
              <span>Niveau d’amitié <strong>{level}/10</strong></span>
              <button className="icon-button" onClick={() => onLevelChange(Math.min(10, level + 1))} aria-label="Augmenter le niveau"><Plus size={16} /></button>
            </div>
          </div>
        </div>

        <div className="detail-facts">
          <p><Sparkles size={16} /><span><b>Extension</b>{character.extensionName}</span></p>
          <p><MapPin size={16} /><span><b>Localisation</b>{character.location}</span></p>
          <p><Home size={16} /><span><b>Maison</b>{character.home}</span></p>
          <p><BriefcaseBusiness size={16} /><span><b>Rôle</b>{character.role}</span></p>
        </div>

        <label className="possession-toggle">
          <input type="checkbox" checked={Boolean(character.owned)} disabled={level > 0} onChange={(event) => onOwnedChange(event.target.checked)} />
          <span aria-hidden="true">✓</span>
          <strong>Personnage possédé</strong>
        </label>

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

      </section>
    </div>
  );
}

