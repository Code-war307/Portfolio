import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, Moon, Sun } from "lucide-react";

const navItems = [
  { label: "About", target: "#about" },
  { label: "Skills", target: "#skills" },
  { label: "Projects", target: "#projects" },
  { label: "Experience", target: "#experience" },
  { label: "Contact", target: "#contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [hoveredTab, setHoveredTab] = useState(null);

  const scrollTimeout = useRef(null);
  const { scrollY } = useScroll();

  // Animation Logic: Idle vs Scroll Behavior
  // Pause breathing animation when scrolling for stability, resume gently when stopped.
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 20);
    setIsScrolling(true);

    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

    scrollTimeout.current = setTimeout(() => {
      setIsScrolling(false);
    }, 150);
  });

  useEffect(() => {
    if (document.documentElement.classList.contains("light")) {
      setTheme("light");
    } else {
      document.documentElement.classList.add("dark");
      setTheme("dark");
    }
    
    return () => {
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add(newTheme);
  };

  // Breathing animation configuration
  const capsuleVariants = {
    idle: {
      y: [0, -3, 0],
      transition: { duration: 4, ease: "easeInOut", repeat: Infinity },
    },
    scrolling: {
      y: 0,
      transition: { duration: 0.3, ease: "easeOut" },
    },
  };

  return (
    <>
      {/* Theme Toggle Button (Floating Top-Right) */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        onClick={toggleTheme}
        className="fixed top-6 right-6 z-60 p-2.5 rounded-full bg-white/40 dark:bg-black/40 backdrop-blur-xl border border-black/5 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.15)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)] text-textPrimary hover:bg-white/60 dark:hover:bg-white/10 transition-all cursor-pointer flex items-center justify-center group"
        style={{
          boxShadow: theme === "dark" 
            ? "0 10px 30px -10px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.15)"
            : "0 10px 30px -10px rgba(0,0,0,0.1), inset 0 1px 1px rgba(255,255,255,1)"
        }}
        aria-label="Toggle Theme"
      >
        <div className="relative w-4 h-4 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {theme === "dark" ? (
              <motion.div
                key="moon"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute"
              >
                <Moon size={16} className="text-secondary drop-shadow-[0_0_8px_rgba(0,245,212,0.8)]" />
              </motion.div>
            ) : (
              <motion.div
                key="sun"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute"
              >
                <Sun size={16} className="text-orange-500 drop-shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.button>

      {/* Floating Capsule Navbar Wrapper */}
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] sm:w-[85%] max-w-[650px] px-2 perspective-1000"
      >
        <motion.div
          variants={capsuleVariants}
          animate={isScrolling ? "scrolling" : "idle"}
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className={`relative flex items-center justify-between px-2 py-1.5 sm:px-3 sm:py-2 rounded-4xl transition-colors duration-500 overflow-hidden ${
            isScrolled
              ? "bg-white/60 dark:bg-[#0B0D10]/70 backdrop-blur-2xl"
              : "bg-white/30 dark:bg-[#0B0D10]/50 backdrop-blur-xl"
          }`}
          style={{
            // 3D Styling: primary shadow + inset rim highlight + inset base for volume depth
            boxShadow: theme === "dark"
              ? "0 20px 40px -10px rgba(0,0,0,0.8), inset 0 1px 1px rgba(255,255,255,0.08), inset 0 -1px 2px rgba(0,0,0,0.8)"
              : "0 20px 40px -10px rgba(0,0,0,0.15), inset 0 1px 1px rgba(255,255,255,1), inset 0 -1px 2px rgba(0,0,0,0.05)",
            border: theme === "dark" ? "1px solid rgba(255,255,255,0.05)" : "1px solid rgba(255,255,255,0.4)"
          }}
        >
          {/* Subtle glossy reflection effect sweeping across the top half */}
          <div className="absolute inset-0 bg-linear-to-b from-white/10 to-transparent dark:from-white/5 pointer-events-none rounded-4xl h-[50%]" />

          {/* Left: Name / Logo (Futuristic Font) */}
          <a href="#hero" className="flex items-center gap-2.5 cursor-pointer group relative z-10 pl-1.5">
            <div className="w-8 h-8 rounded-full bg-linear-to-tr from-primary to-secondary flex items-center justify-center text-background font-bold text-[12px] relative overflow-hidden group-hover:scale-105 transition-transform duration-300 shadow-[0_0_12px_rgba(124,124,255,0.6)] font-orbitron">
              <span className="relative z-10">FP</span>
              <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </div>
            {/* Logo Text: Orbitron + tight tracking for sci-fi feel */}
            <span className="font-orbitron font-medium text-[13px] tracking-[0.2em] text-textPrimary hidden sm:block">
              PORTFOLIO
            </span>
          </a>

          {/* Center: Navigation Links (Clean UI Font) */}
          <div 
            className="hidden md:flex items-center gap-1.5 relative z-10"
            onMouseLeave={() => setHoveredTab(null)}
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.target}
                onMouseEnter={() => setHoveredTab(item.label)}
                // Size slightly increased, relaxed tracking for breathability
                className="relative px-4 py-2 text-[14px] font-medium tracking-wide text-textSecondary hover:text-textPrimary transition-colors duration-200 group"
              >
                {/* Sliding highlight animation using Framer Motion layoutId */}
                {hoveredTab === item.label && (
                  <motion.div
                    layoutId="nav-highlight"
                    className="absolute inset-0 bg-primary/10 dark:bg-primary/20 rounded-full -z-10 border border-primary/20 dark:border-primary/30 shadow-[0_0_15px_rgba(124,124,255,0.3)]"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                {/* Subtle outer glow text effect on hover */}
                <span className="relative z-10 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] inline-block transition-all duration-200">
                  {item.label}
                </span>
              </a>
            ))}
          </div>

          {/* Right: Mobile Menu Toggle */}
          <button
            className="md:hidden p-1.5 text-textPrimary hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors relative z-10 ml-auto mr-1"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </motion.div>
      </motion.div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-sm bg-white/90 dark:bg-[#0B0D10]/90 backdrop-blur-3xl border border-black/10 dark:border-primary/20 rounded-3xl p-5 md:hidden shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
          >
            <div className="flex flex-col gap-1.5">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.target}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx }}
                  className="px-4 py-3 rounded-2xl text-[16px] tracking-wide font-medium text-textPrimary hover:bg-primary/10 dark:hover:bg-primary/20 hover:shadow-[0_0_15px_rgba(124,124,255,0.2)] transition-all flex items-center justify-between group"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity text-primary drop-shadow-[0_0_5px_rgba(124,124,255,0.8)]">→</span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
