"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export interface ServerNodeCanvasProps {
  accentHex?: string;
  speed?: number;
  label?: string;
  attackIntensity?: number;
}

const ATTACK_COUNT = 54;
const CLEAN_COUNT = 34;
const SPARK_COUNT = 24;

interface AttackPacket {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  blocked: boolean;
  life: number;
  scale: number;
}

interface CleanPacket {
  x: number;
  y: number;
  z: number;
  speed: number;
  phase: number;
  scale: number;
}

interface Spark {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
}

function resetAttackPacket(p: AttackPacket, stagger: boolean): void {
  p.x = stagger ? -3.6 + Math.random() * 3.4 : -3.6 - Math.random() * 0.9;
  p.y = (Math.random() - 0.5) * 1.9;
  p.z = (Math.random() - 0.5) * 1.5;
  p.vx = 1.9 + Math.random() * 1.3;
  p.vy = (Math.random() - 0.5) * 0.12;
  p.vz = (Math.random() - 0.5) * 0.12;
  p.blocked = false;
  p.life = 1;
  p.scale = 0.8 + Math.random() * 0.5;
}

function resetCleanPacket(p: CleanPacket, stagger: boolean): void {
  p.x = stagger ? -3.4 + Math.random() * 6.2 : -3.5 - Math.random() * 0.8;
  p.y = (Math.random() - 0.5) * 1.25;
  p.z = (Math.random() - 0.5) * 1.05;
  p.speed = 1.55 + Math.random() * 0.75;
  p.phase = Math.random() * Math.PI * 2;
  p.scale = 0.85 + Math.random() * 0.35;
}

export default function ServerNodeCanvas({
  accentHex = "#d4f45a",
  speed = 1,
  label = "DDoS Scrubbing & Traffic Filtering",
  attackIntensity = 1,
}: ServerNodeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 300;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0.15, 1.35, 6.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const root = new THREE.Group();
    scene.add(root);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(3, 5, 4);
    scene.add(keyLight);

    const shieldLight = new THREE.PointLight(new THREE.Color(accentHex), 1.6, 8);
    shieldLight.position.set(0, 0, 1.2);
    root.add(shieldLight);

    const redGlow = new THREE.PointLight(0xef4444, 1.1, 5);
    redGlow.position.set(-1.5, 0, 0.8);
    root.add(redGlow);

    const greenGlow = new THREE.PointLight(0x22c55e, 1.2, 5);
    greenGlow.position.set(2.2, 0, 0.8);
    root.add(greenGlow);

    // Subtle traffic lane rails (left incoming -> filter -> right protected)
    const railGeo = track(new THREE.CylinderGeometry(0.012, 0.012, 6.8, 8));
    railGeo.rotateZ(Math.PI / 2);
    const railMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x64748b,
        transparent: true,
        opacity: 0.22,
      })
    );
    const railOffsets = [
      [-0.65, -0.45],
      [0.65, -0.45],
      [-0.65, 0.45],
      [0.65, 0.45],
    ];
    for (const [ry, rz] of railOffsets) {
      const rail = new THREE.Mesh(railGeo, railMat);
      rail.position.set(0, ry, rz);
      root.add(rail);
    }

    // Central Mitigation Shield / Scrubbing Plane at x = 0
    const shieldGroup = new THREE.Group();
    root.add(shieldGroup);

    const shieldPanelGeo = track(new THREE.BoxGeometry(0.08, 2.5, 2.1));
    const shieldPanelMat = track(
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(accentHex),
        transparent: true,
        opacity: 0.14,
        roughness: 0.15,
        metalness: 0.1,
        transmission: 0.45,
      })
    );
    const shieldPanel = new THREE.Mesh(shieldPanelGeo, shieldPanelMat);
    shieldGroup.add(shieldPanel);

    const shieldFrameGeo = track(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.11, 2.54, 2.14)));
    track(shieldFrameGeo);
    const shieldFrameMat = track(
      new THREE.LineBasicMaterial({
        color: new THREE.Color(accentHex),
        transparent: true,
        opacity: 0.85,
      })
    );
    const shieldFrame = new THREE.LineSegments(shieldFrameGeo, shieldFrameMat);
    shieldGroup.add(shieldFrame);

    // Inner hexagonal scrubber ring on the shield
    const ringGeo = track(new THREE.RingGeometry(0.62, 0.68, 6));
    ringGeo.rotateY(Math.PI / 2);
    const ringMat = track(
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(accentHex),
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.75,
      })
    );
    const shieldRing = new THREE.Mesh(ringGeo, ringMat);
    shieldRing.position.x = -0.02;
    shieldGroup.add(shieldRing);

    const outerRingGeo = track(new THREE.RingGeometry(0.92, 0.96, 6));
    outerRingGeo.rotateY(Math.PI / 2);
    const outerRingMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x22c55e,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.35,
      })
    );
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.position.x = 0.02;
    shieldGroup.add(outerRing);

    // Protected Origin Node on the right (x = 2.95)
    const originGroup = new THREE.Group();
    originGroup.position.set(2.95, 0, 0);
    root.add(originGroup);

    const coreGeo = track(new THREE.BoxGeometry(0.82, 1.45, 0.92));
    const coreMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x111827,
        metalness: 0.65,
        roughness: 0.28,
      })
    );
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    originGroup.add(coreMesh);

    const coreEdgeGeo = track(new THREE.EdgesGeometry(coreGeo));
    const coreEdgeMat = track(
      new THREE.LineBasicMaterial({
        color: 0x22c55e,
        transparent: true,
        opacity: 0.85,
      })
    );
    originGroup.add(new THREE.LineSegments(coreEdgeGeo, coreEdgeMat));

    // Status LED strips on the protected origin node
    const ledGeo = track(new THREE.BoxGeometry(0.05, 0.08, 0.68));
    const ledMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x4ade80,
      })
    );
    for (let i = -2; i <= 2; i++) {
      const led = new THREE.Mesh(ledGeo, ledMat);
      led.position.set(-0.42, i * 0.22, 0);
      originGroup.add(led);
    }

    // InstancedMesh: Red Attack Packets (jagged octahedrons)
    const attackGeo = track(new THREE.OctahedronGeometry(0.095, 0));
    const attackMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xef4444,
        emissive: 0xdc2626,
        emissiveIntensity: 0.85,
        roughness: 0.25,
      })
    );
    const attackMesh = new THREE.InstancedMesh(attackGeo, attackMat, ATTACK_COUNT);
    attackMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    root.add(attackMesh);

    // InstancedMesh: Green Clean Packets (smooth spheres/capsules)
    const cleanGeo = track(new THREE.SphereGeometry(0.078, 12, 12));
    const cleanMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x22c55e,
        emissive: 0x16a34a,
        emissiveIntensity: 0.75,
        roughness: 0.2,
      })
    );
    const cleanMesh = new THREE.InstancedMesh(cleanGeo, cleanMat, CLEAN_COUNT);
    cleanMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    root.add(cleanMesh);

    // InstancedMesh: Red deflection sparks at shield impact
    const sparkGeo = track(new THREE.BoxGeometry(0.045, 0.045, 0.045));
    const sparkMat = track(
      new THREE.MeshBasicMaterial({
        color: 0xf87171,
        transparent: true,
        opacity: 0.9,
      })
    );
    const sparkMesh = new THREE.InstancedMesh(sparkGeo, sparkMat, SPARK_COUNT);
    sparkMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    root.add(sparkMesh);

    const attacks: AttackPacket[] = Array.from({ length: ATTACK_COUNT }, () => {
      const p: AttackPacket = {
        x: 0,
        y: 0,
        z: 0,
        vx: 2,
        vy: 0,
        vz: 0,
        blocked: false,
        life: 1,
        scale: 1,
      };
      resetAttackPacket(p, true);
      return p;
    });

    const cleans: CleanPacket[] = Array.from({ length: CLEAN_COUNT }, () => {
      const p: CleanPacket = { x: 0, y: 0, z: 0, speed: 1.8, phase: 0, scale: 1 };
      resetCleanPacket(p, true);
      return p;
    });

    const sparks: Spark[] = Array.from({ length: SPARK_COUNT }, () => ({
      x: 0,
      y: 0,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      life: 0,
    }));
    let sparkCursor = 0;

    const spawnImpactSpark = (y: number, z: number) => {
      const s = sparks[sparkCursor % SPARK_COUNT];
      sparkCursor += 1;
      s.x = -0.06;
      s.y = y;
      s.z = z;
      s.vx = -(0.6 + Math.random() * 1.1);
      s.vy = (Math.random() - 0.5) * 2.2;
      s.vz = (Math.random() - 0.5) * 2.2;
      s.life = 1;
    };

    // Pointer interaction (drag to rotate)
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = -0.14;
    let targetRotX = 0.08;
    let currentRotY = targetRotY;
    let currentRotX = targetRotX;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      targetRotY = Math.max(-0.9, Math.min(0.9, targetRotY + dx * 0.007));
      targetRotX = Math.max(-0.45, Math.min(0.45, targetRotX + dy * 0.005));
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.style.touchAction = "pan-y";
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    // ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    // Pause when off-screen
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const dummy = new THREE.Object3D();
    let rafId = 0;
    let lastTime = performance.now();
    let shieldPulse = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isVisible) return;

      const simSpeed = speed * (0.85 + 0.15 * attackIntensity);

      // Smooth rotation
      if (!isDragging) {
        targetRotY += (Math.sin(now * 0.0004) * 0.04 - targetRotY - 0.14) * 0.01;
      }
      currentRotY += (targetRotY - currentRotY) * 0.08;
      currentRotX += (targetRotX - currentRotX) * 0.08;
      root.rotation.y = currentRotY;
      root.rotation.x = currentRotX;

      // Shield rotation & impact pulse
      shieldRing.rotation.x += dt * 0.75 * simSpeed;
      outerRing.rotation.x -= dt * 0.45 * simSpeed;
      shieldPulse = Math.max(0, shieldPulse - dt * 3.5);
      shieldPanelMat.opacity = 0.12 + shieldPulse * 0.14;
      shieldLight.intensity = 1.4 + shieldPulse * 1.8;

      // Update Red Attack Packets (stopped & deflected at x = -0.1)
      for (let i = 0; i < ATTACK_COUNT; i++) {
        const p = attacks[i];
        if (!p.blocked) {
          p.x += p.vx * dt * simSpeed;
          p.y += p.vy * dt * simSpeed;
          p.z += p.vz * dt * simSpeed;

          if (p.x >= -0.12) {
            p.blocked = true;
            p.x = -0.12;
            p.vx = -(0.85 + Math.random() * 0.9);
            p.vy = (p.y >= 0 ? 1 : -1) * (0.9 + Math.random() * 1.3);
            p.vz = (Math.random() - 0.5) * 1.6;
            shieldPulse = Math.min(1, shieldPulse + 0.35);
            spawnImpactSpark(p.y, p.z);
          }
        } else {
          p.x += p.vx * dt * simSpeed;
          p.y += p.vy * dt * simSpeed;
          p.z += p.vz * dt * simSpeed;
          p.life -= dt * 2.2 * simSpeed;
          if (p.life <= 0) {
            resetAttackPacket(p, false);
          }
        }

        const s = p.scale * (p.blocked ? Math.max(0.01, p.life) : 1);
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(now * 0.004 + i, now * 0.003 + i, 0);
        dummy.scale.setScalar(s);
        dummy.updateMatrix();
        attackMesh.setMatrixAt(i, dummy.matrix);
      }
      attackMesh.instanceMatrix.needsUpdate = true;

      // Update Green Clean Packets (pass straight through shield to protected origin)
      for (let i = 0; i < CLEAN_COUNT; i++) {
        const p = cleans[i];
        p.x += p.speed * dt * simSpeed;
        const bob = Math.sin(now * 0.003 + p.phase) * 0.04;
        if (p.x >= 2.75) {
          resetCleanPacket(p, false);
        }

        // Slight boost & focus as green packet passes through shield
        const funnel = p.x > 0 ? Math.max(0.45, 1 - p.x * 0.14) : 1;
        dummy.position.set(p.x, p.y * funnel + bob, p.z * funnel);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(p.scale * 1.25, p.scale * 0.85, p.scale * 0.85);
        dummy.updateMatrix();
        cleanMesh.setMatrixAt(i, dummy.matrix);
      }
      cleanMesh.instanceMatrix.needsUpdate = true;

      // Update Deflection Sparks
      for (let i = 0; i < SPARK_COUNT; i++) {
        const s = sparks[i];
        if (s.life > 0) {
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.z += s.vz * dt;
          s.life -= dt * 3.0;
          dummy.position.set(s.x, s.y, s.z);
          dummy.scale.setScalar(Math.max(0.001, s.life));
        } else {
          dummy.position.set(0, -50, 0);
          dummy.scale.setScalar(0.001);
        }
        dummy.updateMatrix();
        sparkMesh.setMatrixAt(i, dummy.matrix);
      }
      sparkMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      resizeObserver.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      for (const item of disposables) {
        item.dispose();
      }
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, [accentHex, speed, attackIntensity, reducedMotion]);

  if (reducedMotion) {
    return (
      <div
        role="img"
        aria-label={label}
        className="flex h-full w-full flex-col items-center justify-center gap-3 px-4 text-center"
      >
        <div className="flex items-center gap-3 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/40 bg-red-500/10 px-2.5 py-1 text-red-500">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            Attack Dropped
          </span>
          <span className="text-[var(--muted)]">→</span>
          <span className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-2.5 py-1">
            Scrubber
          </span>
          <span className="text-[var(--muted)]">→</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 text-emerald-500">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Clean Passed
          </span>
        </div>
        <p className="text-xs text-[var(--muted)]">{label}</p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={label}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
}
