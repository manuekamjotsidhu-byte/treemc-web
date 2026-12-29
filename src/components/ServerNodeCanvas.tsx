"use client";

import { useEffect, useRef, useState } from "react";
import { Globe, Server, ShieldCheck, ShieldOff } from "lucide-react";
import * as THREE from "three";

export type AttackKind = "udp" | "syn" | "http" | "mc";
export interface DemoStats { blocked: number; passed: number; lost: number; load: number; still?: boolean }

interface Props {
  attack: AttackKind;
  filterOn: boolean;
  big: boolean;
  label: string;
  onStats: (s: DemoStats) => void;
}

const MAX_ATTACK = 200;
const MAX_CLEAN = 36;
const HEX = 0.2;
const HIDDEN = new THREE.Matrix4().makeScale(0, 0, 0);

const RED = new THREE.Color("#ef4444");
const AMBER = new THREE.Color("#f59e0b");
const GREEN = new THREE.Color("#34d399");
const GREY = new THREE.Color("#64748b");
const LIME = new THREE.Color("#d4f45a");
const TILE = new THREE.Color("#33421c");

/** How each attack looks and moves. */
const STYLE: Record<AttackKind, { rate: number; speed: number; spread: number; scale: [number, number, number] }> = {
  udp: { rate: 34, speed: 3.6, spread: 0.95, scale: [1.5, 0.75, 0.75] },
  syn: { rate: 24, speed: 2.9, spread: 0.9, scale: [2.3, 0.3, 0.3] },
  http: { rate: 18, speed: 2.1, spread: 0.6, scale: [1, 1, 1] },
  mc: { rate: 30, speed: 2.3, spread: 0.85, scale: [1.25, 1.25, 1.25] },
};

type State = "off" | "fly" | "held" | "bounce" | "fall";
interface Packet { s: State; x: number; y: number; z: number; vx: number; vy: number; vz: number; t: number; spin: number; checked: boolean }
const packet = (): Packet => ({ s: "off", x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, t: 0, spin: 0, checked: false });
const rand = (n: number) => (Math.random() - 0.5) * 2 * n;

export default function ServerNodeCanvas({ attack, filterOn, big, label, onStats }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const tags = useRef<(HTMLSpanElement | null)[]>([]);
  const live = useRef({ attack, filterOn, big, onStats });
  // calm: animations are off, so the scene is drawn as a picture. still: no 3D at all, so a plain diagram.
  const [calm, setCalm] = useState<boolean | null>(null);
  const [still, setStill] = useState(false);
  const redraw = useRef<(() => void) | null>(null);

  useEffect(() => { live.current = { attack, filterOn, big, onStats }; }, [attack, filterOn, big, onStats]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCalm(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // No 3D: there is nothing to count, so only report the load
  useEffect(() => {
    if (still) onStats({ blocked: 0, passed: 0, lost: 0, load: filterOn ? 18 : big ? 100 : 94, still: true });
  }, [still, filterOn, big, onStats]);

  useEffect(() => { redraw.current?.(); }, [attack, filterOn, big]);

  useEffect(() => {
    const el = box.current;
    if (!el || still || calm === null) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setStill(true); // no WebGL: show the plain diagram
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    const dom = renderer.domElement;
    dom.style.touchAction = "pan-y";
    el.appendChild(dom);

    const trash: { dispose: () => void }[] = [];
    const keep = <T extends { dispose: () => void }>(x: T): T => { trash.push(x); return x; };

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
    const root = new THREE.Group();
    scene.add(root, new THREE.AmbientLight(0xffffff, 1.5));
    const sun = new THREE.DirectionalLight(0xffffff, 2.4);
    sun.position.set(-2, 5, 6);
    scene.add(sun);

    // Floor
    const grid = new THREE.GridHelper(12, 24, 0x263349, 0x1a2436);
    grid.position.y = -1.32;
    keep(grid.geometry);
    keep(grid.material as THREE.Material);
    root.add(grid);

    // Filter: a wall of hexagon tiles that light up where they stop something
    const cells: { y: number; z: number; heat: number }[] = [];
    const dy = HEX * 1.5, dz = HEX * Math.sqrt(3);
    for (let r = -3; r <= 3; r++) for (let c = -3; c <= 3; c++) cells.push({ y: r * dy, z: c * dz + (r % 2 ? dz / 2 : 0) - dz / 4, heat: 0 });
    const tileGeo = keep(new THREE.CylinderGeometry(HEX * 0.92, HEX * 0.92, 0.05, 6));
    tileGeo.rotateY(Math.PI / 6); // point up, so the rows interlock
    tileGeo.rotateZ(Math.PI / 2);
    const tileMat = keep(new THREE.MeshStandardMaterial({ transparent: true, opacity: 0.85, roughness: 0.45 }));
    const tiles = keep(new THREE.InstancedMesh(tileGeo, tileMat, cells.length));
    const d = new THREE.Object3D();
    const col = new THREE.Color();
    cells.forEach((c, i) => {
      d.position.set(0, c.y, c.z);
      d.updateMatrix();
      tiles.setMatrixAt(i, d.matrix);
      tiles.setColorAt(i, TILE);
    });
    const filter = new THREE.Group();
    filter.add(tiles);
    const frameGeo = keep(new THREE.EdgesGeometry(keep(new THREE.BoxGeometry(0.1, 2.36, 2.72))));
    const frameMat = keep(new THREE.LineBasicMaterial({ color: LIME, transparent: true }));
    filter.add(new THREE.LineSegments(frameGeo, frameMat));
    root.add(filter);

    // Your server: a small rack
    const server = new THREE.Group();
    root.add(server);
    const caseMat = keep(new THREE.MeshStandardMaterial({ color: 0x1b2740, roughness: 0.5, metalness: 0.25 }));
    const unitMat = keep(new THREE.MeshStandardMaterial({ color: 0x33435f, roughness: 0.55 }));
    const ledMat = keep(new THREE.MeshBasicMaterial({ color: GREEN }));
    const edgeMat = keep(new THREE.LineBasicMaterial({ color: GREEN }));
    const caseGeo = keep(new THREE.BoxGeometry(0.95, 2.1, 1.15));
    const unitGeo = keep(new THREE.BoxGeometry(0.06, 0.29, 1));
    const ledGeo = keep(new THREE.BoxGeometry(0.03, 0.07, 0.07));
    const barGeo = keep(new THREE.BoxGeometry(0.03, 0.05, 0.34));
    server.add(new THREE.Mesh(caseGeo, caseMat), new THREE.LineSegments(keep(new THREE.EdgesGeometry(caseGeo)), edgeMat));
    for (let i = 0; i < 5; i++) {
      const y = 0.76 - i * 0.38;
      const unit = new THREE.Mesh(unitGeo, unitMat);
      unit.position.set(-0.49, y, 0);
      const bar = new THREE.Mesh(barGeo, ledMat);
      bar.position.set(-0.53, y, 0.22);
      server.add(unit, bar);
      for (const z of [-0.36, -0.22]) {
        const led = new THREE.Mesh(ledGeo, ledMat);
        led.position.set(-0.53, y, z);
        server.add(led);
      }
    }

    // Traffic
    const cube = keep(new THREE.BoxGeometry(0.13, 0.13, 0.13));
    const ball = keep(new THREE.SphereGeometry(0.085, 14, 10));
    const packetMat = keep(new THREE.MeshStandardMaterial({ roughness: 0.4 }));
    const badMesh = keep(new THREE.InstancedMesh<THREE.BufferGeometry, THREE.Material>(cube, packetMat, MAX_ATTACK));
    const goodMesh = keep(new THREE.InstancedMesh(ball, packetMat, MAX_CLEAN));
    for (const [m, n] of [[badMesh, MAX_ATTACK], [goodMesh, MAX_CLEAN]] as const) {
      m.frustumCulled = false;
      for (let i = 0; i < n; i++) { m.setMatrixAt(i, HIDDEN); m.setColorAt(i, GREEN); }
      root.add(m);
    }
    const bad = Array.from({ length: MAX_ATTACK }, packet);
    const good = Array.from({ length: MAX_CLEAN }, packet);

    // Fit the whole scene, from the source to the server, at any width
    let startX = -4.2, serverX = 3.1;
    const fit = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      const narrow = w / h < 1.25;
      startX = narrow ? -3 : -4.2;
      serverX = narrow ? 2.3 : 3.1;
      server.position.x = serverX;
      camera.aspect = w / h;
      const half = Math.tan((camera.fov * Math.PI) / 360);
      const dist = Math.max((narrow ? 2.85 : 3.75) / (half * camera.aspect), 1.75 / half) + 0.6;
      camera.position.set(0, dist * 0.2, dist);
      camera.lookAt(0, -0.05, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    fit();
    const ro = new ResizeObserver(() => { fit(); if (calm) draw(); });
    ro.observe(el);

    // Drag to look around
    let drag = false, px = 0, turn = 0.5, turnNow = 0.5;
    const down = (e: PointerEvent) => { drag = true; px = e.clientX; };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      turn = Math.max(0.1, Math.min(0.95, turn + (e.clientX - px) * 0.006));
      px = e.clientX;
      if (calm) draw();
    };
    const up = () => { drag = false; };
    dom.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);

    let blocked = 0, passed = 0, lost = 0, load = 18;
    let badDue = 0, goodDue = 0, sent = 0, wall = 1, mode = "";
    const point = new THREE.Vector3();

    const heat = (y: number, z: number) => {
      for (const c of cells) {
        const near = Math.hypot(c.y - y, c.z - z);
        if (near < 0.34) c.heat = Math.max(c.heat, 1 - near * 1.4);
      }
    };

    const step = (dt: number, now: number) => {
      const { attack: kind, filterOn: on, big: spike } = live.current;
      const style = STYLE[kind];

      const key = `${kind}|${on}|${spike}`;
      if (key !== mode) {
        if (!mode.startsWith(`${kind}|`)) {
          badMesh.geometry = kind === "http" ? ball : cube;
          for (const p of bad) p.s = "off";
        }
        mode = key;
        blocked = passed = lost = 0;
      }

      // Fake players arrive in waves, everything else is steady
      const wave = kind === "mc" ? (Math.sin(now * 0.0021) > 0 ? 1.9 : 0.1) : 1;
      badDue += style.rate * wave * (spike ? 2.4 : 1) * dt;
      for (const p of bad) {
        if (badDue < 1) break;
        if (p.s !== "off") continue;
        badDue -= 1;
        Object.assign(p, { s: "fly", x: startX - Math.random() * 0.5, y: rand(style.spread), z: rand(style.spread * 1.1), vx: style.speed * (0.85 + Math.random() * 0.3), vy: 0, vz: 0, t: 0, spin: rand(3), checked: false });
      }
      badDue = Math.min(badDue, 1);
      goodDue += 7 * dt;
      for (const p of good) {
        if (goodDue < 1) break;
        if (p.s !== "off") continue;
        goodDue -= 1;
        Object.assign(p, { s: "fly", x: startX - Math.random() * 0.4, y: rand(0.5), z: rand(0.5), vx: 2.1, vy: 0, vz: 0, t: 0, checked: false });
      }
      goodDue = Math.min(goodDue, 1);

      const front = serverX - 0.6;
      const fall = (p: Packet) => { p.s = "fall"; p.t = 0; p.vx = -0.3; p.vy = 0.5; p.vz = rand(0.5); };
      const drift = (p: Packet, g: number) => { p.vy -= g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.t += dt; };

      bad.forEach((p, i) => {
        if (p.s === "off") { badMesh.setMatrixAt(i, HIDDEN); return; }
        let size = 1;
        if (p.s === "fly") {
          p.x += p.vx * dt;
          if (!p.checked && p.x >= -0.12) {
            if (on) {
              p.x = -0.12;
              p.checked = true;
              blocked++;
              heat(p.y, p.z);
              if (kind === "syn") { p.s = "held"; p.t = 0; }
              else { p.s = "bounce"; p.t = 0; p.vx = -(0.8 + Math.random() * 1.3); p.vy = 0.6 + Math.random() * 1.2; p.vz = rand(1); }
            } else if (p.x > 0.1) p.checked = true;
          }
          if (p.x >= front) p.s = "off";
          if (p.x > 0) { p.y *= 1 - 0.35 * dt; p.z *= 1 - 0.9 * dt; }
        } else if (p.s === "held") {
          // A connection that never finishes: it waits at the filter, then expires
          p.t += dt;
          size = Math.max(0, 1 - p.t / 0.8);
          if (p.t > 0.8) p.s = "off";
        } else {
          drift(p, 4.5);
          size = Math.max(0, 1 - p.t / 0.75);
          if (p.t > 0.75) p.s = "off";
        }
        d.position.set(p.x, p.y, p.z);
        if (kind === "udp" || kind === "mc") d.rotation.set(p.s === "bounce" ? p.t * 7 : 0, now * 0.001 * p.spin, 0);
        else d.rotation.set(0, 0, 0);
        d.scale.set(style.scale[0] * size, style.scale[1] * size, style.scale[2] * size);
        d.updateMatrix();
        badMesh.setMatrixAt(i, p.s === "off" ? HIDDEN : d.matrix);
        // Web floods look like visitors until they are checked
        badMesh.setColorAt(i, kind === "http" && !p.checked ? AMBER : RED);
      });

      good.forEach((p, i) => {
        if (p.s === "off") { goodMesh.setMatrixAt(i, HIDDEN); return; }
        let size = 1;
        if (p.s === "fly") {
          p.x += p.vx * dt * (load > 70 ? 0.6 : 1);
          if (!p.checked && p.x > front - 0.9) {
            p.checked = true;
            if (Math.random() < ((load - 65) / 35) * 0.9) { lost++; fall(p); }
          }
          if (p.s === "fly" && p.x >= front) { passed++; p.s = "off"; }
        } else {
          drift(p, 3);
          size = Math.max(0, 1 - p.t / 0.9);
          if (p.t > 0.9) p.s = "off";
        }
        d.position.set(p.x, p.y, p.z);
        d.rotation.set(0, 0, 0);
        d.scale.setScalar(size * 1.1);
        d.updateMatrix();
        goodMesh.setMatrixAt(i, p.s === "off" ? HIDDEN : d.matrix);
        goodMesh.setColorAt(i, p.s === "fall" ? GREY : GREEN);
      });

      const target = on ? 18 : spike ? 100 : 94;
      load += (target - load) * Math.min(1, dt * (on ? 1.6 : spike ? 1.3 : 0.7));
      ledMat.color.copy(GREEN).lerp(RED, Math.max(0, Math.min(1, (load - 45) / 35)));
      edgeMat.color.copy(ledMat.color);
      server.position.z = load > 80 ? Math.sin(now * 0.05) * 0.012 : 0;

      wall += ((on ? 1 : 0.12) - wall) * Math.min(1, dt * 7);
      tileMat.opacity = 0.85 * wall;
      frameMat.opacity = wall;
      cells.forEach((c, i) => {
        c.heat = Math.max(0, c.heat - dt * 2.6);
        tiles.setColorAt(i, col.copy(TILE).lerp(LIME, c.heat));
      });

      for (const m of [badMesh, goodMesh, tiles]) {
        m.instanceMatrix.needsUpdate = true;
        if (m.instanceColor) m.instanceColor.needsUpdate = true;
      }

      if (!calm && now - sent > 200) {
        sent = now;
        live.current.onStats({ blocked, passed, lost, load: Math.round(load) });
      }
    };

    const place = () => {
      const spots: [number, number][] = [[startX + 0.9, 1.42], [0, 1.42], [serverX, 1.42]];
      spots.forEach(([x, y], i) => {
        const tag = tags.current[i];
        if (!tag) return;
        point.set(x, y, 0).applyMatrix4(root.matrixWorld).project(camera);
        const w = el.clientWidth, room = tag.offsetWidth / 2 + 10;
        const left = Math.max(room, Math.min(w - room, ((point.x + 1) / 2) * w));
        tag.style.transform = `translate(${left}px, ${((1 - point.y) / 2) * el.clientHeight}px) translate(-50%, -100%)`;
        tag.style.opacity = "1";
      });
    };

    const draw = () => {
      root.rotation.y = turnNow = turn;
      renderer.render(scene, camera);
      place();
    };

    if (calm) {
      // Play four seconds unseen, then show where everything ended up
      let clock = 0;
      const picture = () => {
        load = live.current.filterOn ? 18 : live.current.big ? 100 : 94;
        for (let i = 0; i < 240; i++) step(1 / 60, (clock += 1000 / 60));
        live.current.onStats({ blocked, passed, lost, load: Math.round(load) });
        draw();
      };
      redraw.current = picture;
      picture();
    }

    let raf = 0, last = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      turnNow += (turn - turnNow) * 0.1;
      root.rotation.y = turnNow;
      step(dt, now);
      renderer.render(scene, camera);
      place();
    };
    // Run only while it is on screen
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (e.isIntersecting) raf = requestAnimationFrame(frame);
    });
    if (!calm) io.observe(el);

    return () => {
      redraw.current = null;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      trash.forEach((x) => x.dispose());
      renderer.dispose();
      dom.remove();
    };
  }, [still, calm]);

  if (still) {
    return (
      <div role="img" aria-label={label} className="grid h-full w-full grid-cols-3 gap-2 p-3 text-center text-xs font-semibold text-white sm:gap-4 sm:p-6 sm:text-sm">
        {[
          { Icon: Globe, text: "Internet", line: "border-white/20", tint: "text-white/70" },
          { Icon: filterOn ? ShieldCheck : ShieldOff, text: filterOn ? "Filter stops the attack" : "Filter is off", line: filterOn ? "border-[#d4f45a]" : "border-white/20", tint: filterOn ? "text-[#d4f45a]" : "text-white/50" },
          { Icon: Server, text: filterOn ? "Server stays up" : "Server overloads", line: filterOn ? "border-emerald-400" : "border-red-400", tint: filterOn ? "text-emerald-400" : "text-red-400" },
        ].map(({ Icon, text, line, tint }) => (
          <span key={line + text} className={`flex flex-col items-center justify-center gap-4 rounded-xl border bg-white/[0.04] px-2 ${line}`}>
            <Icon className={`h-10 w-10 sm:h-14 sm:w-14 ${tint}`} strokeWidth={1.5} />
            {text}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div ref={box} role="img" aria-label={label} className="relative h-full w-full cursor-grab overflow-hidden active:cursor-grabbing">
      {["Internet", "Filter", "Your server"].map((t, i) => (
        <span key={t} ref={(n) => { tags.current[i] = n; }} className="pointer-events-none absolute left-0 top-0 z-10 whitespace-nowrap text-xs font-semibold text-white/85 opacity-0">
          {i === 1 && !filterOn ? "Filter off" : t}
        </span>
      ))}
    </div>
  );
}
