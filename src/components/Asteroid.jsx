import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

export default function Asteroid({ scrollYProgress, ...props }) {
  const groupRef = useRef();
  const materialRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });

  // Procedural Rock Generation
  const rockyGeometry = useMemo(() => {
    const geometry = new THREE.IcosahedronGeometry(1.2, 128); 
    
    const positions = geometry.attributes.position;
    const v = new THREE.Vector3();
    const colors = [];
    
    // Deeper grey tones for better background contrast and text readability
    const baseColor = new THREE.Color("#4A4A4A"); 
    const peakColor = new THREE.Color("#6B6B6B"); 
    const craterColor = new THREE.Color("#1F1F1F"); 
    
    for (let i = 0; i < positions.count; i++) {
        v.fromBufferAttribute(positions, i);
        
        const largeNoise = Math.sin(v.x * 2.2) * Math.cos(v.y * 2.2) * Math.sin(v.z * 2.2) * 0.35;
        const midNoise = Math.cos(v.x * 5) * Math.sin(v.y * 5) * Math.cos(v.z * 5) * 0.1;
        const fineNoise = Math.sin(v.x * 20) * Math.sin(v.y * 20) * Math.sin(v.z * 20) * 0.02;
        
        const spots = Math.sin(v.x * 6) * Math.sin(v.y * 6) * Math.sin(v.z * 6);
        let craterEffect = 0;
        
        if (spots > 0.3) {
            const depth = (spots - 0.3) / 0.7; 
            craterEffect = -Math.pow(depth, 1.5) * 0.25; 
        }

        const totalDisplacement = largeNoise + midNoise + fineNoise + craterEffect;
        v.multiplyScalar(1 + totalDisplacement);
        positions.setXYZ(i, v.x, v.y, v.z);
        
        let finalColor = new THREE.Color();
        
        if (craterEffect < 0) {
            const craterIntensity = Math.min(1, Math.abs(craterEffect) / 0.25);
            finalColor.copy(baseColor).lerp(craterColor, craterIntensity);
        } else {
            const heightNorm = Math.max(0, Math.min(1, (largeNoise + midNoise + 0.2) / 0.5));
            const colorNoise = Math.abs(Math.sin(v.x * 10) * Math.cos(v.y * 10)) * 0.3;
            finalColor.copy(baseColor).lerp(peakColor, heightNorm * 0.7 + colorNoise);
        }
        
        colors.push(finalColor.r, finalColor.g, finalColor.b);
    }
    
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geometry.computeVertexNormals();
    return geometry;
  }, []);

  // Mouse Interaction Setup
  useEffect(() => {
    const handleMouseMove = (event) => {
      mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Fluid Animation Loop
  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.elapsedTime;
      
      const progress = scrollYProgress ? scrollYProgress.get() : 0;
      
      // 1. Initial Transition (Hero -> About) - Completes early (within first 25% of page)
      const introProgress = Math.min(1, progress * 4);
      const easeIntro = 1 - Math.pow(1 - introProgress, 3);
      
      // 2. Final Exit (Achievements -> Contact) - Starts late (after 80% of page)
      const exitProgress = Math.max(0, (progress - 0.8) * 5);
      const easeExit = Math.pow(exitProgress, 2);

      const isMobile = window.innerWidth < 768;

      // Position Logic
      // Start: x=2, y=-0.5 (Hero)
      // Mid: x=-2.5, y=0.5 (About/Projects)
      // End: x=-4, y=1 (Contact/Exit)
      const targetX = THREE.MathUtils.lerp(
        THREE.MathUtils.lerp(2, isMobile ? -0.5 : -2.5, easeIntro),
        -5,
        easeExit
      );
      
      const targetYBase = THREE.MathUtils.lerp(
        THREE.MathUtils.lerp(-0.5, 0.5, easeIntro),
        1.5,
        easeExit
      );
      
      // Scale Logic
      const targetScale = THREE.MathUtils.lerp(
        THREE.MathUtils.lerp(1.2, isMobile ? 0.35 : 0.55, easeIntro),
        0.2,
        easeExit
      );
      
      // Motion Damping
      const floatAmplitude = THREE.MathUtils.lerp(0.12, 0.02, easeIntro);
      const rotSpeed = THREE.MathUtils.lerp(0.04, 0.015, easeIntro);
      const baseRotationY = time * rotSpeed;

      const baseFloatY = targetYBase + Math.sin(time * 0.7) * floatAmplitude;
      
      const targetRotationX = mouse.current.y * 0.3;
      const targetRotationY = baseRotationY + (mouse.current.x * 0.5);
      
      // Interpolate positional transforms
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.06);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, baseFloatY, 0.06);
      
      const currentScale = groupRef.current.scale.x;
      const nextScale = THREE.MathUtils.lerp(currentScale, targetScale, 0.06);
      groupRef.current.scale.setScalar(nextScale);

      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.05);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotationY, 0.05);

      // Interpolate Opacity
      if (materialRef.current) {
        const targetOpacity = THREE.MathUtils.lerp(
            THREE.MathUtils.lerp(0.95, 0.55, easeIntro),
            0.0,
            easeExit
        );
        materialRef.current.opacity = THREE.MathUtils.lerp(materialRef.current.opacity, targetOpacity, 0.05);
      }
    }
  });

  return (
    <group ref={groupRef} {...props}>
      <mesh geometry={rockyGeometry} castShadow receiveShadow>
        <meshStandardMaterial 
          ref={materialRef}
          vertexColors={true}
          roughness={0.95} 
          metalness={0.05} 
          flatShading={false} 
          transparent={true}
          opacity={0.95} // Initial Hero opacity
        />
      </mesh>
      
      <ContactShadows 
         position={[0, -2.5, 0]} 
         opacity={0.6} 
         scale={6} 
         blur={2.5} 
         far={4} 
         color="#000000"
      />
    </group>
  );
}
