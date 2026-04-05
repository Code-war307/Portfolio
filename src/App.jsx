import React from "react";
import Navbar from "./components/Navbar";
import MainScrollWrapper from "./components/MainScrollWrapper";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import SpaceBackground from "./components/SpaceBackground";

function App() {
  return (
    <div className="min-h-screen bg-background text-textPrimary selection:bg-primary/30 flex flex-col relative">
      <SpaceBackground />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <MainScrollWrapper />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
