import React from 'react';
import { motion } from 'framer-motion';

// Mock Data targeting a premium, authoritative timeline flow
const timelineData = [
  {
    id: 1,
    role: "Senior Frontend Engineer",
    company: "TechNova Solutions",
    period: "2023 - Present",
    description: "Lead the frontend architecture for an enterprise-level SaaS platform. Migrated legacy React codebases to Next.js 14, improving LCP by 40% and overall Lighthouse scores to 95+.",
    icon: "🚀"
  },
  {
    id: 2,
    role: "Full Stack Developer",
    company: "Creative Labs",
    period: "2021 - 2023",
    description: "Built scalable internal tooling and client-facing dashboards using React, Node.js, and PostgreSQL. Integrated OpenAI APIs for automated data analysis.",
    icon: "💻"
  },
  {
    id: 3,
    role: "UI/UX Designer & Dev",
    company: "Freelance",
    period: "2019 - 2021",
    description: "Designed and developed highly interactive, award-winning marketing websites using Three.js, GSAP, and Framer Motion for various international clients.",
    icon: "🎨"
  }
];

const Experience = () => {
  return (
    <section id="experience" className="relative py-24 md:py-32 overflow-hidden">
      <div className="relative z-10 max-w-5xl mx-auto px-6">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-primary font-orbitron text-sm tracking-[0.3em] uppercase mb-4 font-semibold drop-shadow-[0_0_10px_rgba(124,58,237,0.5)]">
            Career Progression
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            The Journey
          </h3>
        </motion.div>

        {/* Vertical Timeline Structure */}
        <div className="relative space-y-12">
          {/* Main glowing structural line down the center (desktop) / left (mobile) */}
          <div className="absolute top-0 bottom-0 left-[29px] md:left-1/2 md:-ml-px w-[2px] bg-linear-to-b from-primary via-secondary to-transparent opacity-60" />

          {timelineData.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative flex flex-col md:flex-row items-start md:items-center justify-between ${isEven ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline Node / Pulsing Icon */}
                <div className="absolute left-3 md:left-1/2 -ml-[24px] mt-2 md:mt-0 w-12 h-12 bg-background border-2 border-primary rounded-full flex items-center justify-center z-10 shadow-[0_0_20px_rgba(124,58,237,0.6)]">
                  <span className="text-xl">{item.icon}</span>
                </div>

                {/* Content Card Wrapper */}
                <div className="w-full md:w-1/2 pl-20 md:pl-0">
                  <div className={`w-full flex ${isEven ? 'md:pl-16 md:justify-start' : 'md:pr-16 md:justify-end text-left md:text-right'}`}>
                    
                    {/* Glassmorphic Experience Card */}
                    <div className="group bg-white/5 border border-white/10 backdrop-blur-md p-8 rounded-2xl hover:bg-white/10 hover:border-primary/50 transition-all duration-300 shadow-xl w-full max-w-[450px]">
                      <span className="inline-block px-3 py-1 bg-white/5 border border-white/10 text-primary font-mono text-xs rounded-full mb-4 tracking-wider">
                        {item.period}
                      </span>
                      <h4 className="text-2xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                        {item.role}
                      </h4>
                      <h5 className="text-secondary/90 text-sm font-semibold mb-4 uppercase tracking-wide">
                        {item.company}
                      </h5>
                      <p className="text-white/60 font-light leading-relaxed text-sm">
                        {item.description}
                      </p>
                    </div>

                  </div>
                </div>
                
                {/* Empty balancing div for alternative flex-side rendering */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Experience;
