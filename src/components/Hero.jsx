import React, { useRef } from "react";
import { motion } from "framer-motion";
import ShootingStars from "./ShootingStars";

const Hero = () => {
  const containerRef = useRef(null);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-[100dvh] flex items-center overflow-hidden bg-transparent"
    >
      {/* Cinematic Shooting Stars Effect */}
      <ShootingStars />
      
      {/* 
        3D Asteroid Context (Moved to HeroAboutWrapper)
        Keeping the radial glow here so it's tied to the Hero section
      */}
      <div className="absolute right-0 top-[10%] w-full lg:w-[55%] h-[90%] z-0 pointer-events-none flex justify-center items-center">
        {/* Subtle radial glow behind the asteroid to separate it from the deep background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.15)_0%,transparent_50%)] blur-2xl pointer-events-none mix-blend-screen" />
      </div>

      {/* Main Text Content - Strongly positioned on the left with high visual priority */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-24 text-left pointer-events-auto mix-blend-normal">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="relative max-w-3xl"
        >
          {/* Tagline */}
          <h2 className="text-primary font-orbitron text-xs md:text-sm tracking-[0.4em] uppercase mb-6 font-semibold drop-shadow-[0_0_10px_rgba(124,58,237,0.5)]">
            Senior Frontend Engineer
          </h2>
          
          {/* Main Headline - Controlled Gradient (Purple -> Blue -> Cyan) */}
          <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-extrabold tracking-tight mb-8 leading-[1.1] drop-shadow-2xl text-white">
            Crafting the <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-500 via-blue-500 to-cyan-400">
              Future of Web
            </span>
          </h1>
        </motion.div>

        {/* Subtext - Broken into 2 clean, high-contrast lines */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-white/85 text-lg md:text-xl max-w-xl mb-12 drop-shadow-lg leading-relaxed font-light"
        >
          Building award-winning digital experiences.<br />
          Cinematic performance meets structural perfection.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, delay: 0.4 }}
           className="flex flex-col sm:flex-row items-start sm:items-center gap-5"
        >
          {/* Primary Button: Gradient, subtle glow, lift interaction */}
          <a href="#projects" className="px-8 py-4 bg-linear-to-r from-purple-600 to-blue-600 text-white font-bold rounded-xl shadow-[0_4px_20px_rgba(124,58,237,0.4)] hover:shadow-[0_4px_30px_rgba(124,58,237,0.7)] transition-all duration-300 transform hover:-translate-y-1.5 active:translate-y-0 text-center">
            View Projects
          </a>
          
          {/* Secondary Button: Transparent background, subtle border, clear focus */}
          <a href="#about" className="px-8 py-4 border border-white/20 bg-white/5 rounded-xl hover:bg-white/10 hover:border-white/40 transition-all duration-300 font-medium text-white shadow-sm transform hover:-translate-y-1 active:translate-y-0 backdrop-blur-sm text-center">
            About Me
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-6 md:left-12 lg:left-24 text-white/50"
      >
        <div className="w-5 h-8 border-2 border-white/20 rounded-full flex justify-center p-1 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
          <div className="w-1 h-1.5 bg-white rounded-full animate-scroll shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
