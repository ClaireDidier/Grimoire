import { Apple, Circle, Clock3, MapPin, Minus, Plus, Utensils, X } from "lucide-react";

export default function AnimalDetailModal({ animal, onClose, onFeed, fedToday, onLevelChange }) {
  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal animal-modal" role="dialog" aria-modal="true" aria-labelledby="animal-modal-title">
        <button className="icon-button modal-close" onClick={onClose} aria-label="Fermer"><X size={20} /></button>
        <div className="detail-intro">
          <div className="portrait animal-portrait">{animal.emoji}</div>
          <div><p className="eyebrow">{animal.species}</p><h2 id="animal-modal-title">{animal.name}</h2><p className="muted">{animal.biome}</p></div>
        </div>
        <div className="detail-facts">
          <p><Utensils size={16} /><span><b>Nourriture favorite</b>{animal.food}</span></p>
          <p><MapPin size={16} /><span><b>Méthode d’approche</b>{animal.approach}</span></p>
          <p><Clock3 size={16} /><span><b>Horaires habituels</b>{animal.hours}</span></p>
        </div>
        {animal.owned ? (
          <div className="animal-friendship">
            <div className="animal-friendship-heading">
              <span>Niveau d’amitié</span>
              <strong>{animal.level ?? 0}/5</strong>
            </div>
            <div className="friendship-dots friendship-dots-large" aria-label={`Niveau d’amitié ${animal.level ?? 0} sur 5`}>
              {Array.from({ length: 5 }, (_, index) =>
                <Circle key={index} size={18} className={index < (animal.level ?? 0) ? "friendship-dot filled" : "friendship-dot"} />,
              )}
            </div>
            <div className="level-control animal-level-control">
              <button className="icon-button" onClick={() => onLevelChange(Math.max(0, (animal.level ?? 0) - 1))} aria-label="Diminuer le niveau d’amitié"><Minus size={16} /></button>
              <span>Niveau d’amitié <strong>{animal.level ?? 0}/5</strong></span>
              <button className="icon-button" onClick={() => onLevelChange(Math.min(5, (animal.level ?? 0) + 1))} aria-label="Augmenter le niveau d’amitié"><Plus size={16} /></button>
            </div>
          </div>
        ) : (
          <>
            <div className="animal-feed-progress" aria-label={`${Math.min(animal.feedCount ?? 0, 5)} nourrissages sur 5 requis`}>
              <span>Nourrissements</span>
              <div className="feed-dots feed-dots-large">
                {Array.from({ length: 5 }, (_, index) =>
                  <Apple key={index} size={20} className={index < Math.min(animal.feedCount ?? 0, 5) ? "feed-apple filled" : "feed-apple"} />,
                )}
              </div>
            </div>
            <button className="button button-primary feed-button" disabled={fedToday} onClick={onFeed}>
              {fedToday ? "Nourri aujourd’hui ✓" : "Nourrir aujourd’hui"}
            </button>
          </>
        )}
      </section>
    </div>
  );
}
