import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./PortFolio/Navbar";
import Hero from "./PortFolio/Hero";
import About from "./PortFolio/About";
import Projects from "./PortFolio/Projects";
import Contact from "./PortFolio/Contact";
import Footer from "./PortFolio/Footer";
import ProjectDetails from "./PortFolio/ProjectDetails";

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:projectId" element={<ProjectDetails />} />
          <Route path="/contact" element={<Contact />} />
          {/* Optional: Redirect any unknown routes to home */}
          <Route path="*" element={<Hero />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;