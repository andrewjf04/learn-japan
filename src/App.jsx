import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import MapPage from "./pages/MapPage";
import TimelinePage from "./pages/TimelinePage";
import FoodMenuPage from "./pages/FoodMenuPage";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/timeline" element={<TimelinePage />} />
        <Route path="/food-menu" element={<FoodMenuPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;