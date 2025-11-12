import "./index.css";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Service from "./pages/Service";
import Booking from "./pages/Booking";

createRoot(document.getElementById("root")!).render(
  <Router>
    <div className="max-w-7xl mx-auto">
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/service" element={<Service />} />
        <Route path="/booking" element={<Booking />} />
      </Routes>
      <Footer />
    </div>
  </Router>
);
