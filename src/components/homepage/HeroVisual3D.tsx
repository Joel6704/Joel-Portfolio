import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import * as THREE from 'three';

export const HeroVisual3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Mouse Parallax for surrounding lighting elements
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 120 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const auraShiftX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const auraShiftY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setPrefersReducedMotion(mediaQuery.matches);
    }
  }, []);

  // Three.js Scene Setup & Render Loop
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let animId: number = 0;
    let isVisible = true;

    // Dimensions
    const getWidth = () => mount.clientWidth || 480;
    const getHeight = () => mount.clientHeight || 520;

    let width = getWidth();
    let height = getHeight();

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.2);

    // WebGL Renderer
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    mount.appendChild(renderer.domElement);

    // ── LIGHTING RIG ──
    const ambientLight = new THREE.AmbientLight(0x06112c, 1.8);
    scene.add(ambientLight);

    // Primary Electric Cyan Point Light
    const cyanLight = new THREE.PointLight(0x00f0ff, 7.5, 28);
    cyanLight.position.set(3.5, 2.5, 4.0);
    scene.add(cyanLight);

    // Vivid Blue Core Light
    const blueLight = new THREE.PointLight(0x008cff, 6.0, 24);
    blueLight.position.set(-3.5, -2.0, 3.5);
    scene.add(blueLight);

    // Cyber Purple Rim Light
    const purpleLight = new THREE.PointLight(0xc084fc, 4.5, 22);
    purpleLight.position.set(0, 4.0, -3.0);
    scene.add(purpleLight);

    // Cursor Follow Light
    const mouseLight = new THREE.PointLight(0x38bdf8, 3.0, 16);
    mouseLight.position.set(0, 0, 4.5);
    scene.add(mouseLight);

    // ── MASTER 3D ROOT GROUP ──
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // ── 1. CENTRAL HOLOGRAPHIC DIGITAL CORE ──
    const coreGroup = new THREE.Group();
    rootGroup.add(coreGroup);

    // (A) Inner Solid Faceted Geometry (Dodecahedron)
    const coreGeo = new THREE.DodecahedronGeometry(1.3, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x051638,
      emissive: 0x0055c4,
      emissiveIntensity: 0.45,
      metalness: 0.9,
      roughness: 0.2,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    // (B) Outer Glowing Wireframe Lattice (Icosahedron)
    const wireGeo = new THREE.IcosahedronGeometry(1.42, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    coreGroup.add(wireMesh);

    // (C) Vertex Data Points on the Wireframe
    const pointsGeo = new THREE.IcosahedronGeometry(1.42, 1);
    const pointsMat = new THREE.PointsMaterial({
      color: 0x00f0ff,
      size: 0.075,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
    });
    const pointsMesh = new THREE.Points(pointsGeo, pointsMat);
    coreGroup.add(pointsMesh);

    // (D) Radiant Inner Sphere Glow
    const glowGeo = new THREE.SphereGeometry(0.75, 32, 32);
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });
    const glowMesh = new THREE.Mesh(glowGeo, glowMat);
    coreGroup.add(glowMesh);

    // ── 2. THREE CONCENTRIC ORBITAL GYRO RINGS ──
    const ringsGroup = new THREE.Group();
    rootGroup.add(ringsGroup);

    // Ring 1 (Inner Cyan Ring)
    const ring1Geo = new THREE.TorusGeometry(2.15, 0.024, 16, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.88,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 4;
    ring1.rotation.y = Math.PI / 6;
    ringsGroup.add(ring1);

    // Ring 1 Satellites
    const sat1Geo = new THREE.SphereGeometry(0.085, 16, 16);
    const sat1Mat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      blending: THREE.AdditiveBlending,
    });
    const sat1A = new THREE.Mesh(sat1Geo, sat1Mat);
    const sat1B = new THREE.Mesh(sat1Geo, sat1Mat);
    ring1.add(sat1A);
    ring1.add(sat1B);

    // Ring 2 (Middle Royal Blue / Indigo Ring)
    const ring2Geo = new THREE.TorusGeometry(2.65, 0.022, 16, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.8,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 3;
    ring2.rotation.z = Math.PI / 5;
    ringsGroup.add(ring2);

    // Ring 2 Satellites
    const sat2Geo = new THREE.SphereGeometry(0.08, 16, 16);
    const sat2Mat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      blending: THREE.AdditiveBlending,
    });
    const sat2 = new THREE.Mesh(sat2Geo, sat2Mat);
    ring2.add(sat2);

    // Ring 3 (Outer Cyber Purple / Violet Ring)
    const ring3Geo = new THREE.TorusGeometry(3.12, 0.02, 16, 130);
    const ring3Mat = new THREE.MeshBasicMaterial({
      color: 0xc084fc,
      transparent: true,
      opacity: 0.7,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.y = Math.PI / 3;
    ring3.rotation.x = Math.PI / 8;
    ringsGroup.add(ring3);

    // Ring 3 Satellites
    const sat3Geo = new THREE.SphereGeometry(0.075, 16, 16);
    const sat3Mat = new THREE.MeshBasicMaterial({
      color: 0xc084fc,
      blending: THREE.AdditiveBlending,
    });
    const sat3 = new THREE.Mesh(sat3Geo, sat3Mat);
    ring3.add(sat3);

    // ── 3. FLOATING AMBIENT PARTICLE NEBULA ──
    const particleCount = 200;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const colorPalette = [
      new THREE.Color(0x00f0ff), // Cyan
      new THREE.Color(0x38bdf8), // Sky Blue
      new THREE.Color(0x818cf8), // Soft Indigo
      new THREE.Color(0xc084fc), // Violet
    ];

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.0 + Math.random() * 3.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);

      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      particleColors[i * 3] = color.r;
      particleColors[i * 3 + 1] = color.g;
      particleColors[i * 3 + 2] = color.b;
    }

    const nebulaGeo = new THREE.BufferGeometry();
    nebulaGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    nebulaGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const nebulaMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });
    const nebulaMesh = new THREE.Points(nebulaGeo, nebulaMat);
    rootGroup.add(nebulaMesh);

    // ── MOUSE INTERACTION STATE ──
    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = mount.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      targetRotY = normX * 0.45;
      targetRotX = normY * 0.35;

      mouseLight.position.x = normX * 3.5;
      mouseLight.position.y = normY * 3.5;

      mouseX.set(normX);
      mouseY.set(normY);
    };

    const handleMouseLeave = () => {
      targetRotX = 0;
      targetRotY = 0;
      mouseX.set(0);
      mouseY.set(0);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    mount.addEventListener('mouseleave', handleMouseLeave);

    // ── RESIZE HANDLER ──
    const handleResize = () => {
      if (!mount) return;
      width = getWidth();
      height = getHeight();
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // ── INTERSECTION OBSERVER (Performance optimization) ──
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(mount);

    // ── ANIMATION LOOP ──
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);

      if (!isVisible) return;

      clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Smooth mouse lerp
      currentRotX += (targetRotX - currentRotX) * 0.06;
      currentRotY += (targetRotY - currentRotY) * 0.06;

      rootGroup.rotation.x = currentRotX;
      rootGroup.rotation.y = currentRotY;

      // Autonomous smooth motion
      const speedMultiplier = prefersReducedMotion ? 0.2 : 1.0;

      // Core rotation & breathing oscillation
      coreMesh.rotation.y += 0.007 * speedMultiplier;
      coreMesh.rotation.x += 0.004 * speedMultiplier;
      wireMesh.rotation.y -= 0.005 * speedMultiplier;
      wireMesh.rotation.z += 0.004 * speedMultiplier;
      pointsMesh.rotation.y = wireMesh.rotation.y;
      pointsMesh.rotation.z = wireMesh.rotation.z;

      // Gentle vertical floating breathing
      coreGroup.position.y = Math.sin(elapsed * 1.6) * 0.14;

      // Radiant glow pulse
      glowMesh.scale.setScalar(1 + Math.sin(elapsed * 2.5) * 0.08);

      // Ring Rotations
      ring1.rotation.z += 0.012 * speedMultiplier;
      ring2.rotation.z -= 0.009 * speedMultiplier;
      ring3.rotation.z += 0.006 * speedMultiplier;

      // Orbiting satellites
      const t1 = elapsed * 1.4 * speedMultiplier;
      sat1A.position.set(Math.cos(t1) * 2.15, Math.sin(t1) * 2.15, 0);
      sat1B.position.set(Math.cos(t1 + Math.PI) * 2.15, Math.sin(t1 + Math.PI) * 2.15, 0);

      const t2 = -elapsed * 1.0 * speedMultiplier;
      sat2.position.set(Math.cos(t2) * 2.65, Math.sin(t2) * 2.65, 0);

      const t3 = elapsed * 0.7 * speedMultiplier;
      sat3.position.set(Math.cos(t3) * 3.12, Math.sin(t3) * 3.12, 0);

      // Nebula slow drift
      nebulaMesh.rotation.y += 0.0012 * speedMultiplier;

      renderer.render(scene, camera);
    };

    animate();

    // ── CLEANUP ──
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (mount) {
        mount.removeEventListener('mouseleave', handleMouseLeave);
      }
      observer.disconnect();

      if (mount && renderer.domElement && mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }

      // Dispose Three.js objects
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      glowGeo.dispose();
      glowMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      sat1Geo.dispose();
      sat1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      sat2Geo.dispose();
      sat2Mat.dispose();
      ring3Geo.dispose();
      ring3Mat.dispose();
      sat3Geo.dispose();
      sat3Mat.dispose();
      nebulaGeo.dispose();
      nebulaMat.dispose();
      renderer.dispose();
    };
  }, [prefersReducedMotion, mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[560px] lg:max-w-[620px] aspect-square flex items-center justify-center select-none overflow-visible mx-auto"
    >
      {/* 1. Cinematic Deep Aura Halo Glows in Background */}
      <motion.div
        style={{ x: auraShiftX, y: auraShiftY }}
        className="absolute inset-4 sm:inset-8 rounded-full pointer-events-none z-0"
        aria-hidden="true"
      >
        {/* Core Electric Cyan Glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[440px] lg:w-[500px] h-[340px] sm:h-[440px] lg:h-[500px] rounded-full filter blur-[75px] opacity-35"
          style={{
            background:
              'radial-gradient(circle, rgba(0, 240, 255, 0.45) 0%, rgba(0, 140, 255, 0.28) 40%, rgba(168, 85, 247, 0.12) 65%, transparent 80%)',
          }}
        />

        {/* Ambient Outer Halo */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] sm:w-[520px] h-[420px] sm:h-[520px] rounded-full filter blur-[100px] opacity-25"
          style={{
            background:
              'radial-gradient(circle, rgba(0, 140, 255, 0.4) 0%, rgba(139, 92, 246, 0.2) 50%, transparent 75%)',
          }}
        />
      </motion.div>

      {/* 2. Geometric Tech Grid Ring Background Accent */}
      <div
        className="absolute inset-8 sm:inset-12 rounded-full border border-cyan-500/15 pointer-events-none z-0 animate-pulse-slow"
        style={{
          boxShadow: 'inset 0 0 35px rgba(0, 240, 255, 0.08), 0 0 35px rgba(0, 240, 255, 0.05)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-16 sm:inset-20 rounded-full border border-purple-500/15 pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* 3. Three.js Interactive 3D Visual Centerpiece */}
      <div
        ref={mountRef}
        className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing flex items-center justify-center"
        aria-label="Interactive 3D Digital Hologram"
      />
    </div>
  );
};

export default HeroVisual3D;
