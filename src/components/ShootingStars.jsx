import React, { useEffect, useState } from "react";

// Why CSS transforms instead of animating top/left properties?
// Animating `top` and `left` triggers heavy browser layout reflows (CPU bound).
// Animating `transform: translateX` is fully GPU-accelerated. We only use top/left for the static initial spawn point.

// Alternative Approaches (Canvas / Three.js):
// A robust Three.js canvas particle system could perfectly manage thousands of stars, but for 2-4 shooting stars every 5-10 seconds,
// the sheer overhead of a dedicated requestAnimationFrame loop and context rendering is massive compared to CSS keyframes.
// Using localized CSS preserves all 60fps calculation power exclusively for your 3D Hero Asteroid.

const ShootingStars = () => {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    let timeoutId;
    
    // Slower, more deliberate motion improves UX because it guarantees the user physically notices
    // the premium UI detail instead of it flashing past subliminally. Variation creates an organic, 
    // natural feel (realistic space debris) rather than a rigid synthetic screen saver.
    const triggerStars = () => {
      // Every 5 to 10 seconds (5000ms - 10000ms)
      const nextSpawnDelay = Math.random() * 5000 + 5000;
      
      // Batch spawn: 2 to 4 stars together
      const numStars = Math.floor(Math.random() * 3) + 2; // Random 2, 3, or 4
      
      const newStars = Array.from({ length: numStars }).map((_, index) => {
        return {
          id: Date.now() + index, // Ensure unique key per batched star
          // Start position tightly grouped in the top-left area/quadrant
          top: `${Math.random() * 40 - 20}vh`, // -20vh to 20vh
          left: `${Math.random() * 40 - 20}vw`, // -20vw to 20vw
          // Slower duration for much clearer visibility (1.2s to 2.2s)
          duration: Math.random() * 1.0 + 1.2,
          // Natural staggered delay between stars in the same batch (0.1s - 0.3s gap per star)
          delay: index * (Math.random() * 0.2 + 0.1),
          // Slight random angle divergence to avoid completely parallel identical paths (+/- 10 degrees)
          angle: 45 + (Math.random() * 20 - 10),
          // Vary the tail length drastically (150px to 300px)
          length: `${Math.floor(Math.random() * 150) + 150}px`, 
          // Slight opacity variation for 3D depth illusion (0.6 to 1.0)
          opacity: Math.random() * 0.4 + 0.6, 
        };
      });

      // Strict enforcement: Replace active batch. Max visible at once is inherently capped by `numStars` (4).
      setStars(newStars);

      // Determine longest animation time in this batch to coordinate total DOM cleanup
      const maxLifeTime = Math.max(...newStars.map(s => s.duration + s.delay));

      // Cleanup logic: Completely discard the objects from the DOM exactly when the last star finishes
      setTimeout(() => {
        setStars([]);
      }, maxLifeTime * 1000 + 200);

      // Queue the next meteor shower
      timeoutId = setTimeout(triggerStars, nextSpawnDelay);
    };

    // Initialize loop
    timeoutId = setTimeout(triggerStars, 3000);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className="absolute inset-0 z-1 overflow-hidden pointer-events-none opacity-90 mix-blend-screen">
      {stars.map((star) => (
        <div
          key={star.id}
          className="star-trail"
          style={{
            top: star.top,
            left: star.left,
            width: star.length,
            height: "1px",
            // Pass dynamic configurations via raw CSS variables to our @keyframes
            "--star-angle": `${star.angle}deg`,
            "--star-opacity": star.opacity,
            // GPU-optimized transform animation
            animation: `shooting-star ${star.duration}s linear ${star.delay}s forwards`,
          }}
        />
      ))}
    </div>
  );
};

export default ShootingStars;
