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
// In your main.jsx file...

// Import the new page
import ItemsIndexPage from './Pages/ItemsIndexPage.jsx';
import ContestsPage from "./Pages/ContestPage.jsx";

// ... inside your <Routes> component, update the route for "/items"
function App() {
  
  return (
    <Router>
      <Navbar></Navbar>
      <div
        className={`min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex flex-col items-center justify-start pt-16 sm:pt-20 p-4 font-sans transition-colors duration-500`}
      >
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

        </Routes>
      </div>
      
    </Router>
    
  );
}


const root = createRoot(document.getElementById("root"));
export default App;
root.render(
  <StrictMode>
      <App />
  </StrictMode>
);