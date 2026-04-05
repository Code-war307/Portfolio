import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-black py-16 border-t border-white/5 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent blur-sm" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold tracking-wider text-white">
            PORTFOLIO
          </h3>
          <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
            Engineer focused on building scalable, performant, and intelligent
            systems. Crafting the future of web one pixel at a time.
          </p>
        </div>

        {/* Links */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-white/50">
            Quick Links
          </h3>
          <ul className="space-y-2">
            {["Projects", "Experience", "Contact", "Blog"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="text-text-secondary hover:text-primary transition-colors text-sm"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Social - simple implementation */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-white/50">
            Connect
          </h3>
          <div className="flex gap-4">
            {[Github, Linkedin, Twitter].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.1, color: "#7C7CFF" }}
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-white/10 transition-colors"
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-16 pt-8 border-t border-white/5 text-center text-xs text-white/30 flex items-center justify-center gap-2">
        <span>© 2026</span>
        <span className="w-1 h-1 rounded-full bg-white/30" />
        <span className="flex items-center gap-1">
          Crafted with <Heart size={10} className="text-accent" /> & React
        </span>
      </div>
    </footer>
  );
};

export default Footer;
