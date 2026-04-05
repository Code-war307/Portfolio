import React, { useEffect, useRef } from 'react';

const SpaceBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let stars = [];

    // Resize canvas and re-initialize stars to maintain density
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    };

    const initStars = () => {
      stars = [];
      // Sparse distribution: 1 star per 4000 square pixels
      const numStars = Math.floor((canvas.width * canvas.height) / 4000); 
      for (let i = 0; i < numStars; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          // Small, low-opacity stars (radius 0.5 to 1.5)
          radius: Math.random() * 1 + 0.5,
          // Extremely slow drift (parallax simulation)
          vx: (Math.random() - 0.5) * 0.1,
          vy: (Math.random() - 0.5) * 0.1,
          // Base alpha for twinkling
          alpha: Math.random() * 0.5 + 0.1,
          pulseRate: (Math.random() * 0.01) + 0.005,
          pulseDir: Math.random() > 0.5 ? 1 : -1,
        });
      }
    };

    const draw = () => {
      // Clear canvas with transparent color (background is handled by CSS)
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      stars.forEach((star) => {
        // Twinkling logic (pulse alpha)
        star.alpha += star.pulseRate * star.pulseDir;
        if (star.alpha <= 0.1) {
          star.alpha = 0.1;
          star.pulseDir = 1;
        } else if (star.alpha >= 0.8) {
          star.alpha = 0.8;
          star.pulseDir = -1;
        }

        // Drifting logic
        star.x += star.vx;
        star.y += star.vy;

        // Wrap around screen edges smoothly
        if (star.x > canvas.width) star.x = 0;
        if (star.x < 0) star.x = canvas.width;
        if (star.y > canvas.height) star.y = 0;
        if (star.y < 0) star.y = canvas.height;

        // Draw star
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        // Pure white stars acting as distance focal points
        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#05050A]">
      {/* 
        Layer 1: Base Background 
        Deep, minimal blackish space atmosphere without any glowing tints
      */}
      <div className="absolute inset-0 bg-[#0B0D10]" />

      {/* Layer 2: Canvas Star Field (Twinkling space stars) */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-90" />
    </div>
  );
};

export default SpaceBackground;
