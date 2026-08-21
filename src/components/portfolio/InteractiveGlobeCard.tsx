// @ts-nocheck
/* eslint-disable */
"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { soundFx } from "@/lib/soundFx";

const locations = [
  { name: "Islamabad, PK", lat: 33.6844, lon: 73.0479, label: "HQ / Full-Stack & Mobile" },
  { name: "New York, USA", lat: 40.7128, lon: -74.006, label: "Enterprise FinTech Client" },
  { name: "London, UK", lat: 51.5074, lon: -0.1278, label: "E-Commerce Architecture" },
  { name: "Dubai, UAE", lat: 25.2048, lon: 55.2708, label: "Fleet & GPS Telemetry" },
  { name: "San Francisco, USA", lat: 37.7749, lon: -122.4194, label: "AI Workflows & SaaS" },
  { name: "Riyadh, KSA", lat: 24.7136, lon: 46.6753, label: "Supply Chain & ERP" },
];

export function InteractiveGlobeCard() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeCity, setActiveCity] = useState("Islamabad, PK");

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 300;
    const height = container.clientHeight || 280;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 240;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Globe Group
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Base Sphere
    const sphereGeo = new THREE.SphereGeometry(75, 48, 48);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x090b10,
      wireframe: false,
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    globeGroup.add(sphere);

    // Dot grid particles covering the sphere (landmass representation)
    const particleCount = 1800;
    const posArray = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const phi = Math.acos(-1 + (2 * i) / particleCount);
      const theta = Math.sqrt(particleCount * Math.PI) * phi;
      const r = 75.5;

      posArray[i * 3] = r * Math.cos(theta) * Math.sin(phi);
      posArray[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
      posArray[i * 3 + 2] = r * Math.cos(phi);
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(posArray, 3));
    const particlesMat = new THREE.PointsMaterial({
      size: 1.8,
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.7,
    });
    const pointCloud = new THREE.Points(particlesGeo, particlesMat);
    globeGroup.add(pointCloud);

    // Location Pins on Globe
    const pinGroup = new THREE.Group();
    locations.forEach((loc) => {
      const latRad = (loc.lat * Math.PI) / 180;
      const lonRad = ((-loc.lon + 90) * Math.PI) / 180;
      const r = 77;

      const x = r * Math.cos(latRad) * Math.sin(lonRad);
      const y = r * Math.sin(latRad);
      const z = r * Math.cos(latRad) * Math.cos(lonRad);

      const pinGeo = new THREE.SphereGeometry(2.5, 16, 16);
      const pinMat = new THREE.MeshBasicMaterial({
        color: loc.name.includes("Islamabad") ? 0x10b981 : 0x38bdf8,
      });
      const pinMesh = new THREE.Mesh(pinGeo, pinMat);
      pinMesh.position.set(x, y, z);
      pinGroup.add(pinMesh);

      // Ring pulse around pin
      const ringGeo = new THREE.RingGeometry(3, 4.5, 24);
      const ringMat = new THREE.MeshBasicMaterial({
        color: loc.name.includes("Islamabad") ? 0x10b981 : 0x38bdf8,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.6,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.set(x, y, z);
      ringMesh.lookAt(0, 0, 0);
      pinGroup.add(ringMesh);
    });
    globeGroup.add(pinGroup);

    // Glow Atmosphere Ring
    const atmosphereGeo = new THREE.SphereGeometry(79, 32, 32);
    const atmosphereMat = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
      transparent: true,
      opacity: 0.1,
      wireframe: true,
    });
    const atmosphere = new THREE.Mesh(atmosphereGeo, atmosphereMat);
    globeGroup.add(atmosphere);

    // Mouse Drag interaction
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      globeGroup.rotation.y += deltaX * 0.006;
      globeGroup.rotation.x += deltaY * 0.006;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    container.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    // Animation Loop
    let animationId: number;
    let cityCycleTimer = 0;
    let cityIndex = 0;

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      if (!isDragging) {
        globeGroup.rotation.y += 0.0035;
      }

      cityCycleTimer++;
      if (cityCycleTimer % 240 === 0) {
        cityIndex = (cityIndex + 1) % locations.length;
        setActiveCity(locations[cityIndex].name);
      }

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      container.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("resize", handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative group bg-[#111215] border border-white/10 rounded-2xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden min-h-[380px] transition-all duration-300 hover:border-white/20">
      {/* Top Header & Download CV */}
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2 text-zinc-400 font-mono text-[11px] uppercase tracking-wider">
          <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>MY EXPERIENCE</span>
        </div>
        <a
          href="/Muhammad_Faizan_Resume.pdf"
          target="_blank"
          onClick={() => soundFx.playClick()}
          className="flex items-center gap-1 text-[11px] font-mono font-medium px-3 py-1 bg-white/5 border border-white/10 rounded-full text-zinc-200 hover:bg-white hover:text-black transition-all"
        >
          <span>Download CV</span>
          <span className="text-xs">↗</span>
        </a>
      </div>

      {/* 3D WebGL Globe Container */}
      <div className="relative flex-1 my-2 flex items-center justify-center cursor-grab active:cursor-grabbing">
        <div ref={mountRef} className="w-full h-56 sm:h-64 flex items-center justify-center" />

        {/* Floating Active Location Badge */}
        <div className="absolute bottom-2 left-4 bg-[#14161d]/90 border border-cyan-500/30 rounded-lg px-3 py-1.5 backdrop-blur-md text-[11px] font-mono text-cyan-300 shadow-xl flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span>{activeCity}</span>
        </div>
      </div>

      {/* Footer Info */}
      <div className="flex items-center justify-between text-xs text-zinc-500 font-mono relative z-10">
        <span>Drag to rotate globe</span>
        <span className="text-zinc-400">Clients in 6+ countries</span>
      </div>
    </div>
  );
}


