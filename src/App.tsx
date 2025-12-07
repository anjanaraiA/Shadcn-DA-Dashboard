import { Routes, Route, Link } from "react-router-dom";
import Dashboard from "./page/Dashboard";
import AccordionPage from "./page/Accordion";
import ChartPage from "./page/Chart";
import CarouselPage from "./page/Carousel";
import DrawerPage from "./page/Drawer";

export default function App() {
  return (
    <div className="flex">
      <nav className="w-64 min-h-screen bg-gray-900 text-white p-4">
        <ul className="space-y-3">
          <li><Link to="/">Dashboard</Link></li>
          <li><Link to="/accordion">Accordion</Link></li>
          <li><Link to="/chart">Chart</Link></li>
          <li><Link to="/carousel">Carousel</Link></li>
          <li><Link to="/drawer">Drawer</Link></li>
        </ul>
      </nav>

      <main className="flex-1 p-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/accordion" element={<AccordionPage />} />
          <Route path="/chart" element={<ChartPage />} />
          <Route path="/carousel" element={<CarouselPage/>} />
          <Route path="/drawer" element={<DrawerPage />} />
        </Routes>
      </main>
    </div>
  );
}
