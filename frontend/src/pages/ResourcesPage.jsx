import { useMemo, useState } from "react";
import { resources as allResources } from "../data/mockData.js";
import { PageHeader } from "../components/PageHeader.jsx";

const categories = ["Ingrédients", "Recettes", "Poissons", "Gemmes", "Cultures"];

export default function ResourcesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const resources = useMemo(() => allResources.filter((resource) =>
    resource.category === category && resource.name.toLocaleLowerCase("fr").includes(search.toLocaleLowerCase("fr")),
  ), [category, search]);

  return (
    <div className="page">
      <PageHeader eyebrow="CARNET DE COLLECTE" title="Ressources" description="Quelques repères pour tes récoltes et recettes." search={{ value: search, placeholder: "Rechercher une ressource…" }} onSearch={setSearch} />
      <div className="category-tabs" role="tablist" aria-label="Catégories de ressources">
        {categories.map((item) => <button key={item} role="tab" aria-selected={category === item} className={category === item ? "selected" : ""} onClick={() => setCategory(item)}>{item}</button>)}
      </div>
      <p className="results-note">{resources.length} élément{resources.length !== 1 ? "s" : ""} · {category}</p>
      <div className="resource-grid">
        {resources.map((resource) => (
          <article className="resource-card" key={resource.id}>
            <span className="resource-emoji">{resource.emoji}</span>
            <div className="resource-card-title"><strong>{resource.name}</strong><span className="resource-tag">{resource.category}</span></div>
            <div className="resource-facts">
              <span><small>Vente</small><b>{resource.price} pièces</b></span>
              <span><small>Énergie</small><b>{resource.energy === null ? "—" : `+${resource.energy}`}</b></span>
              <span><small>Lieu</small><b>{resource.location}</b></span>
            </div>
          </article>
        ))}
        {!resources.length && <p className="empty-state">Aucun résultat dans cette catégorie.</p>}
      </div>
    </div>
  );
}
