import { X, Clock3, MapPin, Utensils } from "lucide-react";

export default function AnimalDetailModal({ animal, onClose, onFeed, fedToday }) {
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
        <button className="button button-primary feed-button" disabled={fedToday} onClick={onFeed}>
          {fedToday ? "Nourri aujourd’hui ✓" : "Nourri aujourd’hui"}
        </button>
      </section>
    </div>
  );
}
