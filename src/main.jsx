import SkyMotion from "./Components/SkyMotion.jsx";
import { useT } from "./i18n/translate";
import LanguageProvider from "./i18n/LanguageProvider.jsx";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import "./index.css";
import Home from "./Pages/Home.jsx";
import PokemonInfoPage from "./Pages/PokemonInfopage.jsx";
import AbilityInfoPage from "./Pages/AblityInfoPage.jsx";
import TypeInfoPage from "./Pages/TypeInfoPage.jsx";
import MoveInfoPage from "./Pages/MoveInfoPage.jsx";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import {
  ThemeToggle,
  ThemeProvider,
  useTheme,
} from "./Components/ThemeToggle.jsx";
import ItemInfoPage from "./Pages/ItemInfoPage.jsx";
import CharacteristicInfoPage from "./Pages/CharacteristicInfoPage.jsx";
// 1. Import the necessary items from TanStack Query
import Navbar from "./Components/Navbar.jsx";
import Footer from "./Components/Footer.jsx";
// In your main.jsx file...

// Import the new page
import ItemsIndexPage from './Pages/ItemsIndexPage.jsx';
import ContestsPage from "./Pages/ContestPage.jsx";
import MovesPage from "./Pages/MovesPage.jsx";
import ExplorePage from "./Pages/ExplorePage.jsx";
import ResourceListPage from "./Pages/ResourceListPage.jsx";
import ResourceDetailPage from "./Pages/ResourceDetailPage.jsx";

import GamePage from './Pages/GamePage.jsx';
import GameMenuPage from './Pages/GameMenuPage.jsx';

// ... inside your <Routes> component, update the route for "/items"
const NotFound = () => useT()('Page not found.');

function App() {
  
  return (
    <LanguageProvider>
    <Router>
      <div className="sky-bg min-h-screen flex flex-col font-sans">
        <SkyMotion />
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-start p-0 sm:p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pokemon/:id" element={<PokemonInfoPage />} />
            <Route path="/ability/:id" element={<AbilityInfoPage />} />
            <Route path="/type/:id" element={<TypeInfoPage />} />
            <Route path="/move/:id" element={<MoveInfoPage />} />
            <Route path="/item/:id" element={<ItemInfoPage />} />
            <Route path="/characteristic/:id" element={<CharacteristicInfoPage />} />
            <Route path="/items" element={<ItemsIndexPage />} />
            <Route path="/contests" element={<ContestsPage />} />
            <Route path="/moves" element={<MovesPage />} />
            <Route path="/play" element={<GameMenuPage />} />
            <Route path="/play/:slug" element={<GamePage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/explore/:resource" element={<ResourceListPage />} />
            <Route path="/explore/:resource/:id" element={<ResourceDetailPage />} />
            <Route path="*" element={<p className="on-sky mt-20 text-xl"><NotFound /></p>} />
  
          </Routes>
        </div>
        <Footer />
      </div>
      
    </Router>
    </LanguageProvider>
    
  );
}


const root = createRoot(document.getElementById("root"));
export default App;
root.render(
  <StrictMode>
      <App />
  </StrictMode>
);