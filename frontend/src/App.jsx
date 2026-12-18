import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import BottomNav from "./components/BottomNav.jsx";
import AnimalsPage from "./pages/AnimalsPage.jsx";
import CharactersPage from "./pages/CharactersPage.jsx";
import GuidesPage from "./pages/GuidesPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import ResourcesPage from "./pages/ResourcesPage.jsx";
import { api } from "./api.js";

function getLocalDateKey() {
  const date = new Date();
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part) => String(part).padStart(2, "0"))
    .join("-");
}

function useLocalState(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = window.localStorage.getItem(key);
    return stored === null ? initialValue : JSON.parse(stored);
  });

  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

function AppLayout() {
  const location = useLocation();
  const [preferences, setPreferences] = useLocalState("grimoire.preferences", {
    name: "",
    extensions: ["1", "2", "3"],
  });
  const today = getLocalDateKey();

  useEffect(() => {
    api.getPlayer()
      .then((player) => setPreferences((current) => ({ ...current, name: player.pseudo })))
      .catch(() => {});
  }, [setPreferences]);

  return (
    <div className="app-shell">
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage preferences={preferences} setPreferences={setPreferences} />} />
          <Route path="/personnages" element={<CharactersPage preferences={preferences} initialCharacterId={location.state?.characterId} />} />
          <Route path="/animaux" element={<AnimalsPage preferences={preferences} initialAnimalId={location.state?.animalId} />} />
          <Route path="/ressources" element={<ResourcesPage />} />
          <Route path="/aides" element={<GuidesPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}