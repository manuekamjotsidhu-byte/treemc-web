"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export interface ServerNodeCanvasProps {
  accentHex?: string;
  speed?: number;
  label?: string;
}

export default function ServerNodeCanvas({
  accentHex = "#d4f45a",
  speed = 1,
  label = "Interactive 3D server node",
}: ServerNodeCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const propsRef = useRef({ accentHex, speed });
  propsRef.current = { accentHex, speed };
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setFallback(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFallback(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth || 320, container.clientHeight || 280);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      (container.clientWidth || 320) / (container.clientHeight || 280),
      0.1,
      100
    );
    camera.position.set(0, 0.25, 5.4);

    // Three-point lighting
    const ambient = new THREE.AmbientLight(0x94a3b8, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(new THREE.Color(accentHex), 3.4, 14);
    rimLight.position.set(-3.5, -2.5, 3);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0x38bdf8, 1.4, 12);
    fillLight.position.set(3.5, 2.0, -3);
    scene.add(fillLight);

    const root = new THREE.Group();
    scene.add(root);

    // Core metallic icosahedron + wireframe shell
    const coreGeo = new THREE.IcosahedronGeometry(1.05, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.72,
      roughness: 0.28,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    root.add(coreMesh);

    const wireGeo = new THREE.IcosahedronGeometry(1.24, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(accentHex),
      wireframe: true,
      transparent: true,
      opacity: 0.48,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    root.add(wireMesh);

    // Two orbital latency rings
    const ringGeo1 = new THREE.TorusGeometry(1.85, 0.016, 12, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: new THREE.Color(accentHex),
      transparent: true,
      opacity: 0.42,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.12, 0);
    root.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.2, 0.012, 12, 96);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x64748b,
      transparent: true,
      opacity: 0.35,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI * 0.32, Math.PI * 0.28, 0);
    root.add(ring2);

    // Instanced micro-nodes (48 cubes)
    const count = 48;
    const nodeGeo = new THREE.BoxGeometry(0.085, 0.085, 0.085);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(accentHex),
      emissive: new THREE.Color(accentHex),
      emissiveIntensity: 0.35,
      roughness: 0.3,
      metalness: 0.5,
    });
    const instanced = new THREE.InstancedMesh(nodeGeo, nodeMat, count);
    const dummy = new THREE.Object3D();
    const seeds = Array.from({ length: count }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 1.65 + (i % 3) * 0.28;
      return { phi, theta, radius, speed: 0.18 + (i % 5) * 0.04 };
    });
    root.add(instanced);

    // Pointer interaction
    let targetRotX = 0.15;
    let targetRotY = 0;
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        prevX = e.clientX;
        prevY = e.clientY;
        targetRotY += dx * 0.008;
        targetRotX = Math.max(-0.8, Math.min(0.8, targetRotX + dy * 0.008));
      } else if (rect.width > 0 && rect.height > 0) {
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetRotY = nx * 0.55;
        targetRotX = ny * 0.35;
      }
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.style.touchAction = "pan-y";
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 280;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let raf = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    const targetColor = new THREE.Color(accentHex);

    const animate = (now: number) => {
      raf = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!visible) return;

      const { accentHex: hex, speed: spd } = propsRef.current;
      elapsed += dt * spd;
      targetColor.set(hex);

      wireMat.color.lerp(targetColor, 0.08);
      ringMat1.color.lerp(targetColor, 0.08);
      nodeMat.color.lerp(targetColor, 0.08);
      nodeMat.emissive.lerp(targetColor, 0.08);
      rimLight.color.lerp(targetColor, 0.08);

      coreMesh.rotation.y += dt * 0.28 * spd;
      coreMesh.rotation.x += dt * 0.12 * spd;
      wireMesh.rotation.y -= dt * 0.18 * spd;
      wireMesh.rotation.z += dt * 0.1 * spd;
      ring1.rotation.z += dt * 0.35 * spd;
      ring2.rotation.z -= dt * 0.25 * spd;

      root.rotation.x += (targetRotX - root.rotation.x) * 0.06;
      root.rotation.y += (targetRotY - root.rotation.y) * 0.06;

      for (let i = 0; i < count; i++) {
        const s = seeds[i];
        const a = s.theta + elapsed * s.speed;
        dummy.position.set(
          Math.sin(s.phi) * Math.cos(a) * s.radius,
          Math.cos(s.phi) * s.radius,
          Math.sin(s.phi) * Math.sin(a) * s.radius
        );
        dummy.rotation.set(a, s.phi, 0);
        const pulse = 0.8 + 0.3 * Math.sin(elapsed * 2 + i);
        dummy.scale.setScalar(pulse);
        dummy.updateMatrix();
        instanced.setMatrixAt(i, dummy.matrix);
      }
      instanced.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, []);

  if (fallback) {
    return (
      <div
        role="img"
        aria-label={label}
        className="flex h-full w-full items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center"
      >
        <div className="space-y-2">
          <div className="mx-auto h-16 w-16 rounded-2xl border-2 border-dashed border-lime-600/50 dark:border-[var(--lime)]/50" />
          <p className="text-xs font-semibold text-[var(--muted)]">{label}</p>
        </div>
      </div>
    );
  }

  return <div ref={hostRef} aria-label={label} className="h-full w-full cursor-grab active:cursor-grabbing" />;
}
