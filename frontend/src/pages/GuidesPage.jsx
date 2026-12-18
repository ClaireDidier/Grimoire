import { PageHeader } from "../components/PageHeader.jsx";

export default function GuidesPage() {
  return (
    <div className="page">
      <PageHeader eyebrow="À PROPOS" title="Aides" />
      <div className="guide-grid">
        <article className="guide-card">
          <p className="eyebrow">LE GRIMOIRE</p>
          <p className="muted">
            Le Grimoire est un guide compagnon non officiel pour retrouver des personnages,
            animaux et ressources, suivre tes objectifs et garder une vue simple sur ta progression.
          </p>
        </article>
      </div>
    </div>
  );
}
