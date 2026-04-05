import React from 'react';
import { motion } from 'framer-motion';

// Mock Data: Using high quality Unsplash placeholders to establish the premium aesthetic layout.
const projects = [
  {
    id: 1,
    title: "AuraOS Workspace",
    description: "A real-time collaborative workspace environment featuring live cursors, AI-assisted writing, and modular kanban boards.",
    image: "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?auto=format&fit=crop&q=80&w=800",
    tags: ["React", "Node.js", "Socket.io", "Tailwind"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: 2,
    title: "Nexus Finance Dashboard",
    description: "Enterprise-grade financial dashboard with predictive AI charting, instantaneous transaction sync, and bank-level secure auth.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    tags: ["Next.js", "PostgreSQL", "Prisma", "Framer"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: 3,
    title: "Starlight 3D Configurator",
    description: "Web-based interactive 3D product configurator natively utilizing raw Three.js shaders and physically based rendering.",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800",
    tags: ["Three.js", "R3F", "Zustand", "WebGL"],
    liveUrl: "#",
    githubUrl: "#"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const Projects = () => {
  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-primary font-orbitron text-sm tracking-[0.3em] uppercase mb-4 font-semibold drop-shadow-[0_0_10px_rgba(124,58,237,0.5)]">
            Featured Projects
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Proof of Work
          </h3>
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <motion.div 
              key={project.id}
              variants={cardVariants}
              className="group relative rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(124,58,237,0.2)] backdrop-blur-md"
            >
              {/* Image Container with Hover Scale */}
              <div className="relative h-56 w-full overflow-hidden">
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 group-hover:opacity-0 transition-opacity duration-500" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Content Container */}
              <div className="p-8">
                <h4 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h4>
                <p className="text-white/60 font-light text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className="px-3 py-1 text-xs font-medium text-white/80 bg-white/5 border border-white/10 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTAs */}
                <div className="flex items-center gap-4">
                  <a href={project.liveUrl} className="flex-1 text-center py-3 bg-white/10 hover:bg-white/20 border border-white/10 text-white text-sm font-semibold rounded-xl transition-all duration-300 shadow-xs hover:shadow-primary/30 hover:shadow-md">
                    Live Demo
                  </a>
                  <a href={project.githubUrl} className="flex-1 text-center py-3 bg-transparent hover:bg-white/5 border border-white/10 text-white/70 hover:text-white text-sm font-semibold rounded-xl transition-all duration-300">
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;
