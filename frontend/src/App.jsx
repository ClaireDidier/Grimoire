import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import BottomNav from "./components/BottomNav.jsx";
import { animals } from "./data/mockData.js";
import AnimalsPage from "./pages/AnimalsPage.jsx";
import CharactersPage from "./pages/CharactersPage.jsx";
import GuidesPage from "./pages/GuidesPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import ResourcesPage from "./pages/ResourcesPage.jsx";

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
    extensions: ["base", "foret", "ile"],
  });
  const today = getLocalDateKey();
  const [missionProgress, setMissionProgress] = useLocalState(`grimoire.missions.${today}`, {});
  const [characterLevels, setCharacterLevels] = useLocalState("grimoire.characterLevels", {});
  const [characterDaily, setCharacterDaily] = useLocalState(`grimoire.characterDaily.${today}`, {});
  const [ownedAnimalIds, setOwnedAnimalIds] = useLocalState("grimoire.ownedAnimals", animals.filter((animal) => animal.owned).map((animal) => animal.id));
  const [animalFeedLog, setAnimalFeedLog] = useLocalState("grimoire.animalFeedLog", {});

  return (
    <div className="app-shell">
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage preferences={preferences} setPreferences={setPreferences} missionProgress={missionProgress} setMissionProgress={setMissionProgress} characterLevels={characterLevels} ownedAnimalIds={ownedAnimalIds} />} />
          <Route path="/personnages" element={<CharactersPage preferences={preferences} characterLevels={characterLevels} setCharacterLevels={setCharacterLevels} characterDaily={characterDaily} setCharacterDaily={setCharacterDaily} initialCharacterId={location.state?.characterId} />} />
          <Route path="/animaux" element={<AnimalsPage preferences={preferences} ownedAnimalIds={ownedAnimalIds} setOwnedAnimalIds={setOwnedAnimalIds} animalFeedLog={animalFeedLog} setAnimalFeedLog={setAnimalFeedLog} initialAnimalId={location.state?.animalId} />} />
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