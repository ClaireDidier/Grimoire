import { useState } from "react";
import { Check, Copy, Lightbulb, Sprout, Ticket } from "lucide-react";
import { PageHeader } from "../components/PageHeader.jsx";

const icons = [Lightbulb, Sprout, Ticket];
const tips = [
  { title: "Prépare tes ressources", text: "Rassemble les ingrédients utiles avant de lancer une recette." },
  { title: "Routine quotidienne", text: "Consulte les rencontres disponibles et ton suivi amical chaque jour." },
  { title: "Mode démonstration", text: "Cette aide présente uniquement des éléments locaux de démonstration." },
];

export default function GuidesPage() {
  const [copyState, setCopyState] = useState("");

  async function copyCode(code) {
    try {
      await navigator.clipboard.writeText(code);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    window.setTimeout(() => setCopyState(""), 2400);
  }

  return (
    <div className="page">
      <PageHeader eyebrow="NOTES & ASTUCES" title="Aides" description="Des conseils doux pour t’accompagner dans ton aventure." />
      <div className="guide-grid">
        {tips.map((tip, index) => {
          const Icon = icons[index];
          return (
            <article className="guide-card" key={tip.title}>
              <span className="guide-icon"><Icon size={20} /></span>
              <p className="eyebrow">CONSEIL {String(index + 1).padStart(2, "0")}</p>
              <h2>{tip.title}</h2>
              <p className="muted">{tip.text}</p>
              {index === 2 && (
                <div className="code-demo">
                  <div><span className="code-status" /> Exemple de démonstration uniquement</div>
                  <code>GRIMOIRE-DEMO</code>
                  <button className="button button-secondary" onClick={() => copyCode("GRIMOIRE-DEMO")}>
                    {copyState === "copied" ? <Check size={15} /> : <Copy size={15} />}
                    {copyState === "copied" ? "Copié" : "Copier"}
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
      {copyState === "failed" && <p className="inline-notice" role="status">Le presse-papiers n’est pas accessible dans ce navigateur.</p>}
      <p className="demo-disclaimer">Le code affiché est fictif et sert uniquement à tester le bouton de copie.</p>
    </div>
  );
}
