import React from 'react';
import { motion } from 'framer-motion';

// Why this layout is chosen: 
// A split layout (Text Narrative on the left, Bento-style Grid on the right) naturally guides the eye 
// and balances the heavy aesthetic. It prevents massive walls of text which typically cause user drop-off.
// 
// Why content is short:
// Visitors on modern developer portfolios spend very few seconds scanning before scrolling away. 
// A scannable grid with punchy bullet/statistic titles instantly communicates value, tech stack, and seniority.
//
// Alternative design options:
// 1. A timeline-based approach: Often too vertical and forces the user to drag scroll heavily.
// 2. A massive paragraph with highlighted bold keywords: Too dense and visually boring.
// The bento box grid approach below is currently the gold standard for premium SaaS/Developer portfolios.

const highlights = [
  {
    title: "Full Stack Mastery",
    desc: "React, Next.js, Node.js, databases and scalable backends.",
    icon: "⚡"
  },
  {
    title: "Cinematic UI/UX",
    desc: "Performant animations via Tailwind, Framer, and Three.js.",
    icon: "✨"
  },
  {
    title: "Scalable Architecture",
    desc: "System design built rigidly around performance & security.",
    icon: "🏗️"
  },
  {
    title: "AI Integrations",
    desc: "LLMs, AI-assisted automations, and modern intelligent tools.",
    icon: "🤖"
  }
];

// Staggered animation wrapper for the Bento grid
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 } // Delays each card appearance slightly for a ripple effect
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const About = () => {
  return (
    <section id="about" className="relative py-24 md:py-32 flex items-center justify-center overflow-hidden">
      {/* Visual Integration Enhancements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle radial glows placed carefully to avoid overwhelming the dark space theme */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[400px] h-[400px] bg-blue-600/10 blur-[100px] rounded-full mix-blend-screen" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-center">
          
          {/* Left Column: Narrative Summary (Takes up 2/5 of space on large screens) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-2 space-y-8 relative z-20" // Higher z-index to ensure it sits cleanly over the background asteroid
          >
            <div>
              <h2 className="text-primary font-orbitron text-sm tracking-[0.3em] uppercase mb-4 font-semibold drop-shadow-[0_0_10px_rgba(124,58,237,0.5)]">
                Who I Am
              </h2>
              <h3 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
                Engineer. <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-blue-400">
                  Architect. Creator.
                </span>
              </h3>
              <p className="text-white/70 text-lg leading-relaxed font-light mb-8 max-w-md">
                I am a Full Stack Developer specializing in building hyper-performant, scalable applications. 
                I bridge the gap between heavy systemic architecture and award-winning cinematic user experiences.
              </p>
            </div>

            {/* Clear Call-To-Action pulling users deeper into the funnel */}
            <a href="#projects" className="inline-block px-8 py-4 border border-white/20 bg-white/5 rounded-xl hover:bg-white/10 hover:border-white/40 transition-all duration-300 font-medium text-white shadow-sm transform hover:-translate-y-1 backdrop-blur-md text-center">
              View My Projects
            </a>
          </motion.div>

          {/* Right Column: Highlights Bento Grid (Takes up 3/5 of space) */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-20"
          >
            {highlights.map((item, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                // Glassmorphism structure with hover lift and soft border transitions
                className="relative group p-8 rounded-2xl bg-white/2 border border-white/5 hover:border-purple-500/30 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(124,58,237,0.15)] overflow-hidden"
              >
                {/* Embedded hovering background glow accent */}
                <div className="absolute inset-0 bg-linear-to-br from-purple-500/0 via-transparent to-blue-500/0 opacity-0 group-hover:from-purple-500/10 group-hover:to-blue-500/10 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="text-4xl mb-5 opacity-90 drop-shadow-md">{item.icon}</div>
                  <h4 className="text-xl font-bold text-white mb-3 tracking-wide">{item.title}</h4>
                  <p className="text-sm text-white/60 font-light leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
