"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export interface ServerNodeCanvasProps {
  accentHex?: string;
  speed?: number;
  label?: string;
  attackIntensity?: number;
}

const MAX_ATTACK = 96;
const CLEAN_COUNT = 38;
const SPARK_COUNT = 36;
const RIPPLE_COUNT = 18;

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
  verifiedFlash: number;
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

interface Ripple {
  y: number;
  z: number;
  life: number;
  maxScale: number;
}

function resetAttackPacket(p: AttackPacket, stagger: boolean): void {
  p.x = stagger ? -4.0 + Math.random() * 3.8 : -4.0 - Math.random() * 1.1;
  p.y = (Math.random() - 0.5) * 2.1;
  p.z = (Math.random() - 0.5) * 1.7;
  p.vx = 2.1 + Math.random() * 1.5;
  p.vy = (Math.random() - 0.5) * 0.14;
  p.vz = (Math.random() - 0.5) * 0.14;
  p.blocked = false;
  p.life = 1;
  p.scale = 0.75 + Math.random() * 0.55;
}

function resetCleanPacket(p: CleanPacket, stagger: boolean): void {
  p.x = stagger ? -3.8 + Math.random() * 6.5 : -3.9 - Math.random() * 0.9;
  p.y = (Math.random() - 0.5) * 1.25;
  p.z = (Math.random() - 0.5) * 1.05;
  p.speed = 1.65 + Math.random() * 0.7;
  p.phase = Math.random() * Math.PI * 2;
  p.scale = 0.85 + Math.random() * 0.35;
  p.verifiedFlash = 0;
}

export default function ServerNodeCanvas({
  accentHex = "#d4f45a",
  speed = 1,
  label = "DDoS Scrubbing & Traffic Filtering",
  attackIntensity = 1,
}: ServerNodeCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const intensityRef = useRef(attackIntensity);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    intensityRef.current = attackIntensity;
  }, [attackIntensity]);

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
    camera.position.set(0.15, 1.45, 6.4);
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
    scene.add(new THREE.AmbientLight(0xffffff, 0.85));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    keyLight.position.set(3, 5, 4);
    scene.add(keyLight);

    const accentColor = new THREE.Color(accentHex);

    const shieldLight = new THREE.PointLight(accentColor, 1.8, 8);
    shieldLight.position.set(0, 0, 1.4);
    root.add(shieldLight);

    const redGlow = new THREE.PointLight(0xef4444, 1.25, 5.5);
    redGlow.position.set(-1.8, 0, 0.9);
    root.add(redGlow);

    const greenGlow = new THREE.PointLight(0x22c55e, 1.35, 5.5);
    greenGlow.position.set(2.3, 0, 0.9);
    root.add(greenGlow);

    // Subtle spatial floor grid for depth perception
    const gridHelper = new THREE.GridHelper(8.4, 14, 0x475569, 0x334155);
    gridHelper.position.set(0, -1.42, 0);
    const gridMats = Array.isArray(gridHelper.material)
      ? gridHelper.material
      : [gridHelper.material];
    for (const m of gridMats) {
      m.transparent = true;
      m.opacity = 0.22;
      track(m);
    }
    track(gridHelper.geometry);
    root.add(gridHelper);

    // Traffic lane guide rails
    const railGeo = track(new THREE.CylinderGeometry(0.011, 0.011, 7.2, 8));
    railGeo.rotateZ(Math.PI / 2);
    const railMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x64748b,
        transparent: true,
        opacity: 0.22,
      })
    );
    const railOffsets = [
      [-0.7, -0.5],
      [0.7, -0.5],
      [-0.7, 0.5],
      [0.7, 0.5],
    ];
    for (const [ry, rz] of railOffsets) {
      const rail = new THREE.Mesh(railGeo, railMat);
      rail.position.set(0, ry, rz);
      root.add(rail);
    }

    // Central Mitigation Shield / Scrubbing Wall at x = 0
    const shieldGroup = new THREE.Group();
    root.add(shieldGroup);

    const shieldPanelGeo = track(new THREE.BoxGeometry(0.06, 2.65, 2.25));
    const shieldPanelMat = track(
      new THREE.MeshPhysicalMaterial({
        color: accentColor,
        transparent: true,
        opacity: 0.13,
        roughness: 0.15,
        metalness: 0.1,
        transmission: 0.45,
      })
    );
    const shieldPanel = new THREE.Mesh(shieldPanelGeo, shieldPanelMat);
    shieldGroup.add(shieldPanel);

    // Wireframe hex/grid lattice on the shield plane
    const shieldLatticeGeo = track(new THREE.PlaneGeometry(2.22, 2.62, 7, 8));
    shieldLatticeGeo.rotateY(Math.PI / 2);
    const shieldLatticeMat = track(
      new THREE.MeshBasicMaterial({
        color: accentColor,
        wireframe: true,
        transparent: true,
        opacity: 0.2,
      })
    );
    const shieldLattice = new THREE.Mesh(shieldLatticeGeo, shieldLatticeMat);
    shieldLattice.position.x = -0.01;
    shieldGroup.add(shieldLattice);

    const shieldFrameGeo = track(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(0.11, 2.68, 2.28))
    );
    const shieldFrameMat = track(
      new THREE.LineBasicMaterial({
        color: accentColor,
        transparent: true,
        opacity: 0.9,
      })
    );
    shieldGroup.add(new THREE.LineSegments(shieldFrameGeo, shieldFrameMat));

    // Vertical scanning laser bar sweeping up and down the shield
    const scanBarGeo = track(new THREE.BoxGeometry(0.09, 0.045, 2.22));
    const scanBarMat = track(
      new THREE.MeshBasicMaterial({
        color: accentColor,
        transparent: true,
        opacity: 0.75,
      })
    );
    const scanBar = new THREE.Mesh(scanBarGeo, scanBarMat);
    shieldGroup.add(scanBar);

    // Dual counter-rotating hexagonal scrubber rings
    const innerRingGeo = track(new THREE.RingGeometry(0.56, 0.63, 6));
    innerRingGeo.rotateY(Math.PI / 2);
    const innerRingMat = track(
      new THREE.MeshBasicMaterial({
        color: accentColor,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85,
      })
    );
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.position.x = -0.03;
    shieldGroup.add(innerRing);

    const outerRingGeo = track(new THREE.RingGeometry(0.88, 0.93, 6));
    outerRingGeo.rotateY(Math.PI / 2);
    const outerRingMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x22c55e,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.45,
      })
    );
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.position.x = 0.03;
    shieldGroup.add(outerRing);

    // Protected Origin Node on the right (x = 3.05)
    const originGroup = new THREE.Group();
    originGroup.position.set(3.05, 0, 0);
    root.add(originGroup);

    const coreGeo = track(new THREE.BoxGeometry(0.86, 1.56, 0.96));
    const coreMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        metalness: 0.7,
        roughness: 0.24,
      })
    );
    originGroup.add(new THREE.Mesh(coreGeo, coreMat));

    const coreEdgeGeo = track(new THREE.EdgesGeometry(coreGeo));
    const coreEdgeMat = track(
      new THREE.LineBasicMaterial({
        color: 0x22c55e,
        transparent: true,
        opacity: 0.9,
      })
    );
    originGroup.add(new THREE.LineSegments(coreEdgeGeo, coreEdgeMat));

    // Illuminated green status blades on protected node
    const ledGeo = track(new THREE.BoxGeometry(0.05, 0.075, 0.72));
    const ledMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x4ade80,
      })
    );
    for (let i = -3; i <= 3; i++) {
      const led = new THREE.Mesh(ledGeo, ledMat);
      led.position.set(-0.44, i * 0.19, 0);
      originGroup.add(led);
    }

    // Orbiting green health halo around protected node
    const haloGeo = track(new THREE.TorusGeometry(0.76, 0.018, 8, 36));
    haloGeo.rotateX(Math.PI / 2);
    const haloMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x4ade80,
        transparent: true,
        opacity: 0.5,
      })
    );
    const originHalo = new THREE.Mesh(haloGeo, haloMat);
    originHalo.position.y = -0.88;
    originGroup.add(originHalo);

    // InstancedMesh: Red Attack Packets (sharp elongated tetra/octa shards)
    const attackGeo = track(new THREE.OctahedronGeometry(0.095, 0));
    const attackMat = track(
      new THREE.MeshStandardMaterial({
        color: 0xef4444,
        emissive: 0xdc2626,
        emissiveIntensity: 0.95,
        roughness: 0.22,
      })
    );
    const attackMesh = new THREE.InstancedMesh(attackGeo, attackMat, MAX_ATTACK);
    attackMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    root.add(attackMesh);

    // InstancedMesh: Green Clean Packets (smooth streamlined capsules/spheres)
    const cleanGeo = track(new THREE.SphereGeometry(0.078, 12, 12));
    const cleanMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x22c55e,
        emissive: 0x16a34a,
        emissiveIntensity: 0.85,
        roughness: 0.18,
      })
    );
    const cleanMesh = new THREE.InstancedMesh(cleanGeo, cleanMat, CLEAN_COUNT);
    cleanMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    root.add(cleanMesh);

    // InstancedMesh: Red deflection sparks
    const sparkGeo = track(new THREE.BoxGeometry(0.048, 0.048, 0.048));
    const sparkMat = track(
      new THREE.MeshBasicMaterial({
        color: 0xf87171,
        transparent: true,
        opacity: 0.92,
      })
    );
    const sparkMesh = new THREE.InstancedMesh(sparkGeo, sparkMat, SPARK_COUNT);
    sparkMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    root.add(sparkMesh);

    // InstancedMesh: Expanding red impact ripples on the shield plane
    const rippleGeo = track(new THREE.RingGeometry(0.08, 0.12, 18));
    rippleGeo.rotateY(Math.PI / 2);
    const rippleMat = track(
      new THREE.MeshBasicMaterial({
        color: 0xf87171,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8,
      })
    );
    const rippleMesh = new THREE.InstancedMesh(rippleGeo, rippleMat, RIPPLE_COUNT);
    rippleMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    root.add(rippleMesh);

    const attacks: AttackPacket[] = Array.from({ length: MAX_ATTACK }, () => {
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
      const p: CleanPacket = {
        x: 0,
        y: 0,
        z: 0,
        speed: 1.8,
        phase: 0,
        scale: 1,
        verifiedFlash: 0,
      };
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

    const ripples: Ripple[] = Array.from({ length: RIPPLE_COUNT }, () => ({
      y: 0,
      z: 0,
      life: 0,
      maxScale: 2.2,
    }));

    let sparkCursor = 0;
    let rippleCursor = 0;

    const spawnImpact = (y: number, z: number) => {
      const s = sparks[sparkCursor % SPARK_COUNT];
      sparkCursor += 1;
      s.x = -0.06;
      s.y = y;
      s.z = z;
      s.vx = -(0.7 + Math.random() * 1.3);
      s.vy = (Math.random() - 0.5) * 2.4;
      s.vz = (Math.random() - 0.5) * 2.4;
      s.life = 1;

      const r = ripples[rippleCursor % RIPPLE_COUNT];
      rippleCursor += 1;
      r.y = y;
      r.z = z;
      r.life = 1;
      r.maxScale = 1.9 + Math.random() * 1.3;
    };

    // Pointer interaction (drag to rotate)
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = -0.16;
    let targetRotX = 0.1;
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
    let originPulse = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isVisible) return;

      const intensity = intensityRef.current;
      const activeAttackCount = Math.min(
        MAX_ATTACK,
        Math.round(intensity > 1.2 ? MAX_ATTACK : 48)
      );
      const simSpeed = speed * (intensity > 1.2 ? 1.35 : 1.0);

      if (!isDragging) {
        targetRotY += (Math.sin(now * 0.0004) * 0.045 - targetRotY - 0.16) * 0.01;
      }
      currentRotY += (targetRotY - currentRotY) * 0.08;
      currentRotX += (targetRotX - currentRotX) * 0.08;
      root.rotation.y = currentRotY;
      root.rotation.x = currentRotX;

      // Shield animations
      innerRing.rotation.x += dt * 0.85 * simSpeed;
      outerRing.rotation.x -= dt * 0.5 * simSpeed;
      scanBar.position.y = Math.sin(now * 0.0022 * simSpeed) * 1.22;

      shieldPulse = Math.max(0, shieldPulse - dt * 3.8);
      originPulse = Math.max(0, originPulse - dt * 3.2);

      shieldPanelMat.opacity = 0.11 + shieldPulse * 0.16;
      shieldLatticeMat.opacity = 0.16 + shieldPulse * 0.28;
      shieldLight.intensity = 1.5 + shieldPulse * 2.2;
      redGlow.intensity = intensity > 1.2 ? 1.85 : 1.15;
      haloMat.opacity = 0.4 + originPulse * 0.45;
      originHalo.rotation.z += dt * 0.8;

      // Red Attack Packets
      for (let i = 0; i < MAX_ATTACK; i++) {
        if (i >= activeAttackCount) {
          dummy.position.set(0, -50, 0);
          dummy.scale.setScalar(0.001);
          dummy.updateMatrix();
          attackMesh.setMatrixAt(i, dummy.matrix);
          continue;
        }

        const p = attacks[i];
        if (!p.blocked) {
          p.x += p.vx * dt * simSpeed;
          p.y += p.vy * dt * simSpeed;
          p.z += p.vz * dt * simSpeed;

          if (p.x >= -0.11) {
            p.blocked = true;
            p.x = -0.11;
            p.vx = -(0.9 + Math.random() * 1.1);
            p.vy = (p.y >= 0 ? 1 : -1) * (0.95 + Math.random() * 1.4);
            p.vz = (Math.random() - 0.5) * 1.8;
            shieldPulse = Math.min(1, shieldPulse + 0.32);
            spawnImpact(p.y, p.z);
          }
        } else {
          p.x += p.vx * dt * simSpeed;
          p.y += p.vy * dt * simSpeed;
          p.z += p.vz * dt * simSpeed;
          p.life -= dt * 2.4 * simSpeed;
          if (p.life <= 0) {
            resetAttackPacket(p, false);
          }
        }

        const s = p.scale * (p.blocked ? Math.max(0.01, p.life) : 1);
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(now * 0.004 + i, now * 0.003 + i, 0);
        dummy.scale.set(s * (p.blocked ? 1 : 1.45), s * 0.85, s * 0.85);
        dummy.updateMatrix();
        attackMesh.setMatrixAt(i, dummy.matrix);
      }
      attackMesh.instanceMatrix.needsUpdate = true;

      // Green Clean Packets
      for (let i = 0; i < CLEAN_COUNT; i++) {
        const p = cleans[i];
        const prevX = p.x;
        p.x += p.speed * dt * speed;
        if (prevX < 0 && p.x >= 0) {
          p.verifiedFlash = 1;
        }
        p.verifiedFlash = Math.max(0, p.verifiedFlash - dt * 3.5);

        const bob = Math.sin(now * 0.003 + p.phase) * 0.04;
        if (p.x >= 2.8) {
          originPulse = Math.min(1, originPulse + 0.25);
          resetCleanPacket(p, false);
        }

        const funnel = p.x > 0 ? Math.max(0.42, 1 - p.x * 0.15) : 1;
        const boost = 1 + p.verifiedFlash * 0.45;
        dummy.position.set(p.x, p.y * funnel + bob, p.z * funnel);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(p.scale * 1.45 * boost, p.scale * 0.82 * boost, p.scale * 0.82 * boost);
        dummy.updateMatrix();
        cleanMesh.setMatrixAt(i, dummy.matrix);
      }
      cleanMesh.instanceMatrix.needsUpdate = true;

      // Sparks
      for (let i = 0; i < SPARK_COUNT; i++) {
        const s = sparks[i];
        if (s.life > 0) {
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.z += s.vz * dt;
          s.life -= dt * 3.2;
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

      // Shield Impact Ripples
      for (let i = 0; i < RIPPLE_COUNT; i++) {
        const r = ripples[i];
        if (r.life > 0) {
          r.life -= dt * 2.6;
          const progress = 1 - Math.max(0, r.life);
          const scale = 0.4 + progress * r.maxScale;
          dummy.position.set(-0.07, r.y, r.z);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.setScalar(scale * Math.max(0.01, r.life));
        } else {
          dummy.position.set(0, -50, 0);
          dummy.scale.setScalar(0.001);
        }
        dummy.updateMatrix();
        rippleMesh.setMatrixAt(i, dummy.matrix);
      }
      rippleMesh.instanceMatrix.needsUpdate = true;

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
  }, [accentHex, speed, reducedMotion]);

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
