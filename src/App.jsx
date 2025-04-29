import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import MapPage from "./pages/MapPage";
import TimelinePage from "./pages/TimelinePage";
import FoodMenuPage from "./pages/FoodMenuPage";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cities" element={<MapPage />} />
        <Route path="/history" element={<TimelinePage />} />
        <Route path="/food" element={<FoodMenuPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;