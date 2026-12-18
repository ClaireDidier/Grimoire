import { useEffect, useMemo, useState } from "react";
import { Check } from "lucide-react";
import { api } from "../api.js";
import { PageHeader } from "../components/PageHeader.jsx";

export default function ResourcesPage() {
  const [search, setSearch] = useState("");
  const [resources, setResources] = useState([]);
  const [category, setCategory] = useState("Fruit");

  useEffect(() => {
    api.getResources()
      .then(setResources)
      .catch(() => setResources([]));
  }, []);

  const categories = useMemo(
    () => [...new Set(resources.map((resource) => resource.category).filter(Boolean))],
    [resources],
  );
  const filtered = useMemo(() => resources.filter((resource) =>
    resource.category === category
    && resource.name.toLocaleLowerCase("fr").includes(search.toLocaleLowerCase("fr")),
  ), [category, resources, search]);

  async function toggleObtained(resource) {
    await api.updateResource(resource.id, !resource.obtained);
    setResources((current) => current.map((item) =>
      item.id === resource.id ? { ...item, obtained: !item.obtained } : item,
    ));
  }

  return (
    <div className="page">
      <PageHeader eyebrow="CARNET DE COLLECTE" title="Ressources" description="Réserve tes récoltes et suis les objets obtenus." search={{ value: search, placeholder: "Rechercher une ressource…" }} onSearch={setSearch} />
      <div className="category-tabs" role="tablist" aria-label="Catégories de ressources">
        {categories.map((item) => <button key={item} role="tab" aria-selected={category === item} className={category === item ? "selected" : ""} onClick={() => setCategory(item)}>{item}</button>)}
      </div>
      <p className="results-note">{filtered.length} élément{filtered.length !== 1 ? "s" : ""} · {category}</p>
      <div className="resource-grid">
        {filtered.map((resource) => (
          <article className={`resource-card${resource.obtained ? " obtained" : ""}`} key={resource.id}>
            <label className="owned-toggle" onClick={(event) => event.stopPropagation()}>
              <input type="checkbox" checked={resource.obtained} onChange={() => toggleObtained(resource)} />
              <span><Check size={13} /></span><span className="sr-only">Obtenue : {resource.name}</span>
            </label>
            <span className="resource-emoji" aria-hidden="true">{resource.emoji || "✦"}</span>
            <div className="resource-card-title"><strong>{resource.name}</strong><span className="resource-tag">{resource.category}</span></div>
            <div className="resource-facts">
              <span><small>Vente</small><b>{resource.salePrice ?? "—"} pièces</b></span>
              <span><small>Énergie</small><b>{resource.energy === null ? "—" : `+${resource.energy}`}</b></span>
              <span><small>Biome</small><b>{resource.biome ?? "—"}</b></span>
            </div>
          </article>
        ))}
        {!filtered.length && <p className="empty-state">Aucun résultat dans cette catégorie.</p>}
      </div>
    </div>
  );
}
