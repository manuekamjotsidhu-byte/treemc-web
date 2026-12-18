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
  label = "Interactive 3D open server rack",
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
    const initW = container.clientWidth || 320;
    const initH = container.clientHeight || 280;
    renderer.setPixelRatio(dpr);
    renderer.setSize(initW, initH);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, initW / initH, 0.1, 100);
    camera.position.set(2.4, 1.85, 4.15);
    camera.lookAt(0, 0.05, 0.25);

    // Three-point lighting so open chassis internals are crisp
    const ambient = new THREE.AmbientLight(0xcbd5e1, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(4.5, 6.5, 4.5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(new THREE.Color(accentHex), 3.2, 12);
    rimLight.position.set(-2.8, 2.2, 2.4);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x93c5fd, 1.0);
    fillLight.position.set(-4, 1.5, -3);
    scene.add(fillLight);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const rackGroup = new THREE.Group();
    scene.add(rackGroup);

    // Shared materials
    const rackSteelMat = track(
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.78, roughness: 0.34 })
    );
    const chassisMat = track(
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.7, roughness: 0.38 })
    );
    const pcbMat = track(
      new THREE.MeshStandardMaterial({ color: 0x064e3b, metalness: 0.3, roughness: 0.65 })
    );
    const heatsinkMat = track(
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.88, roughness: 0.22 })
    );
    const copperMat = track(
      new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.25 })
    );
    const accentLedMat = track(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(accentHex),
        emissive: new THREE.Color(accentHex),
        emissiveIntensity: 1.4,
        roughness: 0.2,
      })
    );
    const linkLedMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.1,
        roughness: 0.25,
      })
    );

    // 1. Open Server Rack Frame (4 posts + top/bottom frames)
    const rackW = 2.05;
    const rackH = 2.55;
    const rackD = 2.05;
    const postGeo = track(new THREE.BoxGeometry(0.08, rackH, 0.08));
    for (const px of [-rackW / 2, rackW / 2]) {
      for (const pz of [-rackD / 2, rackD / 2]) {
        const post = new THREE.Mesh(postGeo, rackSteelMat);
        post.position.set(px, 0, pz);
        rackGroup.add(post);
      }
    }
    const barXGeo = track(new THREE.BoxGeometry(rackW + 0.08, 0.06, 0.08));
    const barZGeo = track(new THREE.BoxGeometry(0.08, 0.06, rackD));
    for (const py of [-rackH / 2 + 0.03, rackH / 2 - 0.03]) {
      for (const pz of [-rackD / 2, rackD / 2]) {
        const bx = new THREE.Mesh(barXGeo, rackSteelMat);
        bx.position.set(0, py, pz);
        rackGroup.add(bx);
      }
      for (const px of [-rackW / 2, rackW / 2]) {
        const bz = new THREE.Mesh(barZGeo, rackSteelMat);
        bz.position.set(px, py, 0);
        rackGroup.add(bz);
      }
    }

    // 2. Top-of-Rack Network Switch (y = +1.05)
    const switchGeo = track(new THREE.BoxGeometry(rackW - 0.14, 0.16, 0.9));
    const torSwitch = new THREE.Mesh(switchGeo, chassisMat);
    torSwitch.position.set(0, 1.04, -0.45);
    rackGroup.add(torSwitch);

    const switchPortGeo = track(new THREE.BoxGeometry(0.045, 0.035, 0.02));
    const switchLeds: THREE.Mesh[] = [];
    for (let i = 0; i < 16; i++) {
      const mat = i % 3 === 0 ? accentLedMat : linkLedMat;
      const led = new THREE.Mesh(switchPortGeo, mat);
      led.position.set(-0.68 + i * 0.09, 1.04, 0.01);
      rackGroup.add(led);
      switchLeds.push(led);
    }

    // 3. Lower Closed Rackmount Units + Bottom UPS
    const unit2UGeo = track(new THREE.BoxGeometry(rackW - 0.14, 0.28, rackD - 0.2));
    for (const uy of [-0.95, -0.58, -0.21]) {
      const unit = new THREE.Mesh(unit2UGeo, chassisMat);
      unit.position.set(0, uy, 0);
      rackGroup.add(unit);
    }

    // 4. Featured OPEN-TOP Physical Server pulled slightly forward (y = +0.36, z = +0.42)
    const openServer = new THREE.Group();
    openServer.position.set(0, 0.36, 0.42);
    rackGroup.add(openServer);

    const srvW = rackW - 0.16;
    const srvD = 1.95;
    const srvH = 0.28;

    // Tray bottom & side walls (open top so internals are 100% visible)
    const baseGeo = track(new THREE.BoxGeometry(srvW, 0.03, srvD));
    const baseMesh = new THREE.Mesh(baseGeo, chassisMat);
    baseMesh.position.y = -srvH / 2;
    openServer.add(baseMesh);

    const sideWallGeo = track(new THREE.BoxGeometry(0.035, srvH, srvD));
    for (const sx of [-srvW / 2 + 0.018, srvW / 2 - 0.018]) {
      const wall = new THREE.Mesh(sideWallGeo, chassisMat);
      wall.position.set(sx, 0, 0);
      openServer.add(wall);
    }
    const backWallGeo = track(new THREE.BoxGeometry(srvW, srvH, 0.035));
    const backWall = new THREE.Mesh(backWallGeo, chassisMat);
    backWall.position.set(0, 0, -srvD / 2 + 0.018);
    openServer.add(backWall);

    // Front NVMe drive bays (8 hot-swap bays) + activity LEDs
    const bayGeo = track(new THREE.BoxGeometry(0.18, 0.18, 0.12));
    const bayLedGeo = track(new THREE.BoxGeometry(0.055, 0.018, 0.02));
    const driveLeds: THREE.Mesh[] = [];
    for (let i = 0; i < 8; i++) {
      const bx = -0.74 + i * 0.21;
      const bay = new THREE.Mesh(bayGeo, rackSteelMat);
      bay.position.set(bx, -0.02, srvD / 2 - 0.06);
      openServer.add(bay);

      const led = new THREE.Mesh(bayLedGeo, i % 2 === 0 ? accentLedMat : linkLedMat);
      led.position.set(bx, 0.04, srvD / 2 + 0.005);
      openServer.add(led);
      driveLeds.push(led);
    }

    // Green/dark PCB Motherboard inside open chassis
    const moboGeo = track(new THREE.BoxGeometry(srvW - 0.14, 0.02, 1.15));
    const mobo = new THREE.Mesh(moboGeo, pcbMat);
    mobo.position.set(0, -srvH / 2 + 0.03, -0.25);
    openServer.add(mobo);

    // CPU Heatsink + Copper heatpipes (center-rear)
    const cpuBaseGeo = track(new THREE.BoxGeometry(0.46, 0.06, 0.46));
    const cpuBase = new THREE.Mesh(cpuBaseGeo, copperMat);
    cpuBase.position.set(-0.08, -srvH / 2 + 0.07, -0.28);
    openServer.add(cpuBase);

    const finGeo = track(new THREE.BoxGeometry(0.44, 0.12, 0.022));
    for (let f = 0; f < 9; f++) {
      const fin = new THREE.Mesh(finGeo, heatsinkMat);
      fin.position.set(-0.08, -srvH / 2 + 0.14, -0.48 + f * 0.05);
      openServer.add(fin);
    }

    // 8 DIMM RAM sticks (InstancedMesh) flanking the CPU
    const ramGeo = track(new THREE.BoxGeometry(0.026, 0.11, 0.42));
    const ramMat = track(
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.35 })
    );
    const ramInst = new THREE.InstancedMesh(ramGeo, ramMat, 8);
    const dummy = new THREE.Object3D();
    for (let r = 0; r < 8; r++) {
      const rx = r < 4 ? -0.48 + r * 0.048 : 0.18 + (r - 4) * 0.048;
      dummy.position.set(rx, -srvH / 2 + 0.09, -0.28);
      dummy.updateMatrix();
      ramInst.setMatrixAt(r, dummy.matrix);
    }
    ramInst.instanceMatrix.needsUpdate = true;
    openServer.add(ramInst);

    // Redundant Power Supply Unit (back-right)
    const psuGeo = track(new THREE.BoxGeometry(0.32, 0.18, 0.52));
    const psu = new THREE.Mesh(psuGeo, heatsinkMat);
    psu.position.set(0.66, -0.02, -0.62);
    openServer.add(psu);

    // 4 Spinning Cooling Fans across mid-plane
    const fanHubGeo = track(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 16));
    const fanBladeGeo = track(new THREE.BoxGeometry(0.24, 0.015, 0.04));
    const fanFrameGeo = track(new THREE.BoxGeometry(0.28, 0.22, 0.06));
    const fanRotors: THREE.Group[] = [];

    for (let i = 0; i < 4; i++) {
      const fx = -0.58 + i * 0.38;
      const fz = 0.46;

      const frame = new THREE.Mesh(fanFrameGeo, rackSteelMat);
      frame.position.set(fx, -0.01, fz);
      openServer.add(frame);

      const rotor = new THREE.Group();
      rotor.position.set(fx, -0.01, fz + 0.032);
      const hub = new THREE.Mesh(fanHubGeo, copperMat);
      hub.rotation.x = Math.PI / 2;
      rotor.add(hub);

      for (let b = 0; b < 3; b++) {
        const blade = new THREE.Mesh(fanBladeGeo, accentLedMat);
        blade.rotation.z = (b * Math.PI) / 3;
        rotor.add(blade);
      }
      openServer.add(rotor);
      fanRotors.push(rotor);
    }

    // Glowing front chassis strip on the open server
    const frontStripGeo = track(new THREE.BoxGeometry(srvW - 0.12, 0.018, 0.02));
    const frontStrip = new THREE.Mesh(frontStripGeo, accentLedMat);
    frontStrip.position.set(0, -srvH / 2 + 0.02, srvD / 2 + 0.005);
    openServer.add(frontStrip);

    // Interactive pointer drag/hover rotation
    let targetRotY = 0.42;
    let targetRotX = 0.08;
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
        targetRotY += dx * 0.009;
        targetRotX = Math.max(-0.45, Math.min(0.45, targetRotX + dy * 0.007));
      } else if (rect.width > 0 && rect.height > 0) {
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetRotY = 0.42 + nx * 0.35;
        targetRotX = 0.08 + ny * 0.2;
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

      accentLedMat.color.lerp(targetColor, 0.08);
      accentLedMat.emissive.lerp(targetColor, 0.08);
      rimLight.color.lerp(targetColor, 0.08);

      // Spin all 4 cooling fans smoothly
      for (let i = 0; i < fanRotors.length; i++) {
        fanRotors[i].rotation.z += dt * (11 + i * 0.6) * spd;
      }

      // Subtle LED activity pulse
      accentLedMat.emissiveIntensity = 1.1 + 0.45 * Math.sin(elapsed * 4.5);

      rackGroup.rotation.y += (targetRotY - rackGroup.rotation.y) * 0.07;
      rackGroup.rotation.x += (targetRotX - rackGroup.rotation.x) * 0.07;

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
      disposables.forEach((d) => d.dispose());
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
          <div className="mx-auto h-16 w-24 rounded-lg border-2 border-dashed border-lime-600/50 dark:border-[var(--lime)]/50" />
          <p className="text-xs font-semibold text-[var(--muted)]">{label}</p>
        </div>
      </div>
    );
  }

  return <div ref={hostRef} aria-label={label} className="h-full w-full cursor-grab active:cursor-grabbing" />;
}
