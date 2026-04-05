import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Why CSS Orbit System (Option 2) over React Three Fiber (Option 1)?
// 1. Performance Integration: Forcing a secondary 3D Canvas context midway down the page causes extreme stuttering on mid-tier mobile devices. CSS `transform` runs strictly on the GPU compositor at exactly 60fps natively.
// 2. Accessibility & DOM: Creating interactive HTML nodes allows standard screen readers and touch events to function naturally without complex Three.js raycasting logic.
// 3. Thematic Consistency: It perfectly mimics the 3D Asteroid Hero rotation while maintaining the 2D glassmorphism UI design language established in the rest of the application.

const categories = [
  {
    id: "frontend",
    title: "Frontend",
    color: "from-pink-500 to-rose-500",
    shadow: "shadow-pink-500/50",
    orbitSize: "w-[300px] h-[300px]",
    duration: "25s",
    skills: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Three.js"]
  },
  {
    id: "backend",
    title: "Backend",
    color: "from-blue-500 to-cyan-400",
    shadow: "shadow-blue-500/50",
    orbitSize: "w-[450px] h-[450px]",
    duration: "35s",
    skills: ["Node.js", "Express", "Python", "REST APIs"]
  },
  {
    id: "database",
    title: "Database",
    color: "from-emerald-400 to-teal-500",
    shadow: "shadow-emerald-500/50",
    orbitSize: "w-[600px] h-[600px]",
    duration: "45s",
    skills: ["MongoDB", "PostgreSQL", "Redis", "Prisma"]
  },
  {
    id: "tools",
    title: "Tools",
    color: "from-purple-500 to-indigo-500",
    shadow: "shadow-purple-500/50",
    orbitSize: "w-[750px] h-[750px]",
    duration: "55s",
    skills: ["Git", "Docker", "AWS / Vercel", "Socket.IO"]
  }
];

const Skills = () => {
  const [activeNode, setActiveNode] = useState(null);

  return (
    <section id="skills" className="relative py-24 md:py-32 overflow-hidden flex flex-col items-center">
      
      {/* Dynamic Keyframe Injection for the localized orbit engine */}
      <style>
        {`
          @keyframes spin-forward {
            to { transform: rotate(360deg); }
          }
          @keyframes spin-backward {
            to { transform: rotate(-360deg); }
          }
          /* This critically pauses the entire localized solar system simulation when hovering ANY part of it */
          .orbit-system:hover .orbit-anim {
            animation-play-state: paused !important;
          }
        `}
      </style>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 mb-12 md:mb-16 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-secondary font-orbitron text-sm tracking-[0.3em] uppercase mb-4 font-semibold drop-shadow-[0_0_10px_rgba(0,245,212,0.5)]">
            Technical Ecosystem
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            Orbital Core System
          </h3>
        </motion.div>
      </div>

      {/* DESKTOP SOLAR SYSTEM (Reveals only on very large screens) */}
      <div className="hidden lg:flex relative w-full h-[800px] items-center justify-center orbit-system">
        
        {/* Core Node: The Sun */}
        <div className="absolute z-50 flex items-center justify-center w-36 h-36 rounded-full bg-linear-to-br from-primary to-secondary shadow-[0_0_40px_rgba(124,58,237,0.5)] border border-white/20">
          <div className="text-center">
            <h4 className="text-white font-bold text-[13px] uppercase tracking-widest leading-tight">
              Full Stack
            </h4>
            <span className="text-white/70 text-xs font-light tracking-wide mt-1 block">Developer</span>
          </div>
          {/* Constant slow ambient pulse ring */}
          <div className="absolute inset-0 rounded-full animate-ping opacity-20 bg-primary duration-3000" />
        </div>

        {/* Dynamic Orbit Tracks & Planet Nodes */}
        {categories.map((cat) => (
          <div 
            key={cat.id} 
            className={`absolute rounded-full border border-white/5 ${cat.orbitSize} orbit-anim`}
            style={{ animation: `spin-forward ${cat.duration} linear infinite` }}
          >
            {/* The individual interactive planet wrapper attached strictly to the track rim */}
            <div 
              className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 cursor-pointer group"
              onMouseEnter={() => setActiveNode(cat.id)}
              onMouseLeave={() => setActiveNode(null)}
            >
              {/* Planetary counter-rotation so text never flips upside down as it revolves */}
              <div 
                className={`relative flex items-center justify-center w-16 h-16 rounded-full bg-background border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)] transition-all duration-300 orbit-anim ${activeNode === cat.id ? `scale-125 z-50 shadow-lg border-white/30 ${cat.shadow}` : 'hover:scale-110'}`}
                style={{ animation: `spin-backward ${cat.duration} linear infinite` }}
              >
                {/* Visual planetary hot-core */}
                <div className={`w-6 h-6 rounded-full bg-linear-to-br ${cat.color} blur-[3px]`} />
                <div className={`absolute w-3 h-3 rounded-full bg-white opacity-80 shadow-md`} />
                
                {/* Floating Title (Always Upright) */}
                <span className={`absolute -top-7 text-[11px] font-bold text-white uppercase tracking-widest whitespace-nowrap transition-all duration-300 drop-shadow-md ${activeNode === cat.id || !activeNode ? 'opacity-100' : 'opacity-0'}`}>
                  {cat.title}
                </span>

                {/* Highly structured expanded Skills tooltip/panel revealing exclusively on hover */}
                <div className="absolute top-20 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-5 w-56 shadow-2xl opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-400 transform translate-y-4 group-hover:translate-y-0">
                  <h5 className="text-white font-bold text-sm mb-3 border-b border-white/10 pb-2 uppercase tracking-wide">
                    {cat.title} Stack
                  </h5>
                  <ul className="space-y-2">
                    {cat.skills.map(skill => (
                      <li key={skill} className="text-white/80 text-sm font-medium flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full bg-linear-to-r ${cat.color} shadow-sm`} />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MOBILE SAFEFALLBACK: Stacked Glassmorphic Card Layout */}
      <div className="flex lg:hidden flex-col gap-6 relative z-10 w-full max-w-md mx-auto px-6">
        
        {/* Mobile Sun Equivalent Core Node */}
        <div className="flex items-center gap-4 bg-primary/10 border border-primary/30 p-5 rounded-2xl mb-6 shadow-[0_0_20px_rgba(124,58,237,0.15)]">
          <div className="w-14 h-14 rounded-full bg-linear-to-br from-primary to-secondary shadow-lg shrink-0 animate-pulse border border-white/20" />
          <div>
            <h4 className="text-white font-bold tracking-widest uppercase text-sm">Full Stack Developer</h4>
            <p className="text-primary/80 text-xs font-semibold tracking-wide mt-1">CORE SYSTEM</p>
          </div>
        </div>

        {/* Render stacked cards mimicking orbital groupings cleanly */}
        {categories.map((cat, i) => (
          <motion.div 
            key={cat.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden group"
          >
            {/* Implied orbital glow reflecting the category specific aesthetic */}
            <div className={`absolute top-0 right-0 w-32 h-32 bg-linear-to-br ${cat.color} opacity-[0.08] blur-2xl rounded-full translate-x-1/3 -translate-y-1/3 group-hover:opacity-[0.15] transition-opacity duration-300`} />
            
            <div className="flex items-center gap-4 mb-6 relative z-10">
              <div className={`relative w-10 h-10 rounded-full bg-linear-to-br ${cat.color} shadow-lg flex items-center justify-center`}>
                 <div className="w-3 h-3 bg-white rounded-full opacity-90 shadow-sm" />
              </div>
              <h5 className="text-white font-bold text-lg tracking-widest uppercase">{cat.title}</h5>
            </div>
            
            <div className="flex flex-wrap gap-2 relative z-10">
              {cat.skills.map(skill => (
                <span key={skill} className="px-3 py-1.5 bg-background/50 border border-white/5 rounded-lg text-sm text-white/70 font-medium tracking-wide shadow-xs">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
};

export default Skills;
