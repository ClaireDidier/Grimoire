import { Search } from "lucide-react";

export function PageHeader({ eyebrow, title, description, search, onSearch }) {
  return (
    <header className="page-header">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p className="muted page-description">{description}</p>}
      </div>
      {search && (
        <label className="search-box">
          <Search size={18} aria-hidden="true" />
          <input value={search.value} onChange={(event) => onSearch(event.target.value)} placeholder={search.placeholder} />
        </label>
      )}
    </header>
  );
}
