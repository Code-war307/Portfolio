import React, { useRef, Suspense } from 'react';
import { useScroll } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Preload } from '@react-three/drei';
import Hero from './Hero';
import About from './About';
import Projects from './Projects';
import Skills from './Skills';
import Experience from './Experience';
import Achievements from './Achievements';
import Contact from './Contact';
import Asteroid from './Asteroid';

const MainScrollWrapper = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={containerRef} className="relative w-full">
      {/* 
        Sticky 3D Canvas Container
        Fixed behind all content sections to provide a persistent background layer.
      */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="sticky top-0 h-dvh w-full flex justify-center items-center">
          
          <Canvas camera={{ position: [0, 0, 7.5], fov: 45 }}>
            <Suspense fallback={null}>
              {/* Cinematic Lighting Setup */}
              <ambientLight intensity={0.25} color="#ffffff" />
              <directionalLight 
                position={[5, 4, 3]} 
                intensity={4.5} 
                color="#ffffff" 
                castShadow
              />
              <pointLight 
                position={[-4, -3, -2]} 
                intensity={2} 
                color="#8a9cff" 
              />
              
              <Asteroid scrollYProgress={scrollYProgress} />

              <Preload all />
            </Suspense>
          </Canvas>

        </div>
      </div>

      {/* Main Content Sections */}
      <div className="relative z-10 w-full flex flex-col">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Contact />
      </div>
    </div>
  );
};

export default MainScrollWrapper;
