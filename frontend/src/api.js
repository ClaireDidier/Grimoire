const API_ROOT = "/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_ROOT}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers ?? {}) },
    ...options,
  });
  if (!response.ok) {
    throw new Error(`Erreur API ${response.status}`);
  }
  if (response.status === 204) return null;
  const contentType = response.headers.get("content-type");
  return contentType?.includes("application/json") ? response.json() : null;
}

export const api = {
  getExtensions: () => request("/extensions"),
  getBiomes: () => request("/biomes"),
  getAnimals: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.biome) params.set("biome", filters.biome);
    if (filters.nonOwned) params.set("non_possede", "true");
    if (filters.availableToday !== undefined) params.set("dispo_aujourdhui", String(filters.availableToday));
    const query = params.toString();
    return request(`/animals${query ? `?${query}` : ""}`);
  },
  updateAnimal: (id, data) => request(`/animals/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  getCharacters: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.role) params.set("role", filters.role);
    if (filters.underTen) params.set("niveau_pas_10", "true");
    const query = params.toString();
    return request(`/characters${query ? `?${query}` : ""}`);
  },
  getCharacter: (id) => request(`/characters/${id}`),
  updateCharacter: (id, data) => request(`/characters/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  getResources: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.category) params.set("categorie", filters.category);
    if (filters.biome) params.set("biome", filters.biome);
    if (filters.search) params.set("recherche", filters.search);
    const query = params.toString();
    return request(`/resources${query ? `?${query}` : ""}`);
  },
  updateResource: (id, obtained) => request(`/resources/${id}`, { method: "PUT", body: JSON.stringify({ obtenu: obtained }) }),
  getRecipes: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.category) params.set("categorie", filters.category);
    if (filters.stars) params.set("etoile", String(filters.stars));
    if (filters.search) params.set("recherche", filters.search);
    const query = params.toString();
    return request(`/recipes${query ? `?${query}` : ""}`);
  },
  updateRecipe: (id, obtained) => request(`/recipes/${id}`, { method: "PUT", body: JSON.stringify({ obtenu: obtained }) }),
  getChecklist: () => request("/checklist"),
  getChecklistTemplates: () => request("/checklist/templates"),
  addChecklistItem: (data) => request("/checklist", {
    method: "POST",
    body: JSON.stringify(typeof data === "string" ? { title: data } : data),
  }),
  updateChecklistItem: (id, done) => request(`/checklist/${id}`, { method: "PUT", body: JSON.stringify({ termine: done }) }),
  deleteChecklistItem: (id) => request(`/checklist/${id}`, { method: "DELETE" }),
  getPlayer: () => request("/player"),
  updatePlayer: (pseudo) => request("/player", { method: "PUT", body: JSON.stringify({ pseudo }) }),
  getProgress: () => request("/player/progress"),
};