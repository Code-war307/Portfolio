import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="relative py-32 md:py-48 flex items-center justify-center overflow-hidden">
      {/* Centered Background Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[800px] h-[800px] bg-primary/10 blur-[150px] rounded-full mix-blend-screen" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-secondary font-orbitron text-sm tracking-[0.4em] uppercase mb-6 font-semibold">
            What's Next?
          </h2>
          <h3 className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-8 drop-shadow-md">
            Let's build something <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">
              amazing together.
            </span>
          </h3>
          <p className="text-white/60 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto leading-relaxed">
            I'm currently looking for new opportunities. Whether you have a question, a massive vision, 
            or just want to say hi, my inbox is always open.
          </p>

          <a 
            href="mailto:hello@example.com"
            className="inline-block relative group transform hover:-translate-y-1 transition-all duration-300"
          >
            {/* Glowing Backdrop behind the CTA button */}
            <div className="absolute -inset-1 bg-linear-to-r from-primary to-secondary rounded-xl blur-md opacity-60 group-hover:opacity-100 transition duration-500 group-hover:duration-200 pointer-events-none" />
            <div className="relative px-12 py-5 bg-background border border-white/20 rounded-xl text-white font-bold text-lg hover:bg-white/5 transition-colors duration-300 backdrop-blur-md">
              Get In Touch
            </div>
          </a>

        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
