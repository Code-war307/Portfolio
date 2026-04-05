import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: "45+", label: "Projects Shipped" },
  { value: "3+", label: "Years Experience" },
  { value: "100k", label: "Lines of Code" },
  { value: "15+", label: "Happy Clients" }
];

const Achievements = () => {
  return (
    <section id="achievements" className="relative py-16 md:py-24 overflow-hidden border-y border-white/5 bg-black/20">
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4 text-center">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative flex flex-col items-center justify-center p-6 group"
            >
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500 rounded-2xl blur-xl" />
              
              <h4 className="relative z-10 text-4xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-linear-to-br from-white to-white/50 mb-3 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] group-hover:from-secondary group-hover:to-primary transition-all duration-500">
                {stat.value}
              </h4>
              <p className="relative z-10 text-white/50 text-xs md:text-sm font-semibold tracking-widest uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
