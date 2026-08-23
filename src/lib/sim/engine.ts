import {
  MAKES,
  COLORS,
  randomPlate,
  SEED_HOTLIST_PLATES,
  SEED_KNOWN_PLATES,
} from "../catalog";
import type {
  Camera,
  Detection,
  MapCar,
  SimPerson,
  SimVehicle,
} from "../types";
import { useRaven } from "../store";

export type CameraSim = {
  vehicles: SimVehicle[];
  people: SimPerson[];
  nextSpawn: number;
  nextPerson: number;
  forcedHotAt: number;
  time: number;
};

function pick<T>(arr: readonly T[] | T[]) {
  return arr[Math.floor(Math.random() * arr.length)]!;
}

function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

function spawnVehicle(force?: { plate: string; hot?: boolean; known?: boolean }): SimVehicle {
  const { make, type } = pick(MAKES.filter((m) => m.type !== "bus" || Math.random() < 0.08));
  const { hex, name } = pick(COLORS);
  const dir: 1 | -1 = Math.random() > 0.5 ? 1 : -1;
  let plate = force?.plate ?? randomPlate();
  let hot = Boolean(force?.hot);
  let known = Boolean(force?.known);
  if (!force) {
    const roll = Math.random();
    if (roll < 0.08) {
      const k = pick(SEED_KNOWN_PLATES);
      plate = k.plate;
      known = true;
    } else if (roll < 0.11) {
      plate = pick(SEED_HOTLIST_PLATES);
      hot = true;
    }
  }
  return {
    id: uid("v"),
    plate,
    color: hex,
    colorName: name,
    make,
    type,
    dir,
    t: dir === 1 ? -0.12 - Math.random() * 0.08 : 1.12 + Math.random() * 0.08,
    speed: (type === "motorcycle" ? 0.18 : type === "bus" ? 0.08 : 0.11) *
      (0.75 + Math.random() * 0.55),
    lane: Math.random() > 0.55 ? 1 : 0,
    captured: false,
    hot,
    known,
  };
}

function spawnPerson(): SimPerson {
  const going = Math.random() > 0.5 ? 1 : -1;
  return {
    id: uid("p"),
    t: going === 1 ? -0.05 : 1.05,
    speed: (0.04 + Math.random() * 0.025) * going,
    side: Math.random() > 0.5 ? 1 : 0,
    captured: false,
  };
}

const sims = new Map<string, CameraSim>();
const listeners = new Set<() => void>();
let raf = 0;
let last = 0;
let running = false;
let hotIssued = false;

function ensureSim(cam: Camera, now: number): CameraSim {
  let s = sims.get(cam.id);
  if (!s) {
    const v1 = spawnVehicle();
    v1.t = 0.32 + Math.random() * 0.2;
    const v2 = spawnVehicle();
    v2.t = 0.62 + Math.random() * 0.18;
    v2.dir = v1.dir === 1 ? -1 : 1;
    s = {
      vehicles: [v1, v2],
      people: Math.random() > 0.4 ? [spawnPerson()] : [],
      nextSpawn: now + 1800 + Math.random() * 2400,
      nextPerson: now + 4000 + Math.random() * 6000,
      forcedHotAt: now + 9000 + Math.random() * 6000,
      time: now,
    };
    sims.set(cam.id, s);
  }
  return s;
}

function capture(cam: Camera, v: SimVehicle) {
  const state = useRaven.getState();
  const look = state.lookupPlate(v.plate);
  const hot = look.hot;
  const known = look.known;
  const read = {
    id: uid("rd"),
    cameraId: cam.id,
    cameraName: cam.name,
    ts: Date.now(),
    plate: v.plate,
    plateConf: 0.9 + Math.random() * 0.09,
    color: v.color,
    colorName: v.colorName,
    make: v.make,
    vehicleType: v.type,
    direction: v.dir === 1 ? ("in" as const) : ("out" as const),
    snapshot: null as string | null,
    hot: Boolean(hot) || v.hot,
    known: Boolean(known) || v.known,
  };
  state.pushRead(read);
  if (read.hot && hot) {
    state.pushAlert({
      id: uid("al"),
      readId: read.id,
      plate: v.plate,
      reason: hot.reason,
      severity: hot.severity,
      cameraName: cam.name,
      cameraId: cam.id,
      ts: read.ts,
      acked: false,
    });
  }
}

function tick(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
  last = now;
  const { cameras, settings } = useRaven.getState();
  const density = settings.density || 1;

  for (const cam of cameras) {
    if (cam.kind !== "demo" || !cam.online) continue;
    const s = ensureSim(cam, now);
    s.time = now;

    if (!hotIssued && now >= s.forcedHotAt) {
      const hv = spawnVehicle({ plate: SEED_HOTLIST_PLATES[0], hot: true });
      hv.t = hv.dir === 1 ? -0.05 : 1.05;
      hv.speed *= 1.1;
      s.vehicles.push(hv);
      hotIssued = true;
    }

    if (now >= s.nextSpawn) {
      s.vehicles.push(spawnVehicle());
      s.nextSpawn = now + (2200 + Math.random() * 3800) / density;
    }
    if (now >= s.nextPerson) {
      if (s.people.length < 2) s.people.push(spawnPerson());
      s.nextPerson = now + 7000 + Math.random() * 9000;
    }

    for (const v of s.vehicles) {
      v.t += v.dir * v.speed * dt;
      const inZone = v.dir === 1 ? v.t > 0.46 && v.t < 0.62 : v.t < 0.54 && v.t > 0.38;
      if (inZone && !v.captured) {
        v.captured = true;
        capture(cam, v);
      }
    }
    s.vehicles = s.vehicles.filter((v) => v.t > -0.25 && v.t < 1.25);

    for (const p of s.people) {
      p.t += p.speed * dt;
    }
    s.people = s.people.filter((p) => p.t >= -0.2 && p.t <= 1.3);
  }

  for (const l of listeners) l();
  raf = requestAnimationFrame(tick);
}

export function startEngine() {
  if (running) return;
  running = true;
  last = performance.now();
  raf = requestAnimationFrame(tick);
}

export function stopEngine() {
  running = false;
  cancelAnimationFrame(raf);
}

export function subscribeSim(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function getSim(id: string): CameraSim | undefined {
  return sims.get(id);
}

export function getOrCreateSim(cam: Camera): CameraSim {
  return ensureSim(cam, performance.now());
}

export function detectionsFor(cam: Camera, showBoxes: boolean): Detection[] {
  const s = sims.get(cam.id);
  if (!s || !showBoxes) return [];
  const W = 960;
  const H = 540;
  const out: Detection[] = [];
  for (const v of s.vehicles) {
    if (v.t < 0.08 || v.t > 0.95) continue;
    const p = Math.min(1, Math.max(0, v.t));
    const depth = p * p;
    const vpY = H * 0.36;
    const vpX = W * 0.5;
    const scale = 0.28 + depth * 1.45;
    const y = vpY + 16 + (H * 0.9 - (vpY + 16)) * depth;
    const half = 14 + (W * 0.36 - 14) * depth;
    const laneSign = v.lane === 0 ? -1 : 1;
    const x = vpX + laneSign * half * 0.42 * (v.dir === 1 ? 1 : -1);
    const bw = (v.type === "motorcycle" ? 36 : v.type === "bus" ? 110 : v.type === "truck" ? 92 : 74) * scale;
    const bh = (v.type === "motorcycle" ? 24 : v.type === "bus" ? 48 : v.type === "suv" || v.type === "van" || v.type === "truck" ? 36 : 28) * scale;
    const look = useRaven.getState().lookupPlate(v.plate);
    out.push({
      id: v.id,
      x: (x - bw / 2) / W,
      y: (y - bh - 10 * scale) / H,
      w: bw / W,
      h: (bh + 14 * scale) / H,
      label: v.make,
      plate: v.plate,
      kind: "vehicle",
      confidence: 0.91 + (v.t > 0.4 && v.t < 0.7 ? 0.07 : 0),
      hot: Boolean(look.hot) || v.hot,
      known: Boolean(look.known) || v.known,
    });
  }
  for (const p of s.people) {
    if (p.t < 0.05 || p.t > 0.95) continue;
    const t = Math.min(1, Math.max(0, p.t));
    const y = 0.36 + t * t * 0.48;
    const x = p.side === 0 ? 0.16 - t * 0.09 : 0.84 + t * 0.09;
    out.push({
      id: p.id,
      x: x - 0.02,
      y: y - 0.16,
      w: 0.04,
      h: 0.16,
      label: "Person",
      kind: "person",
      confidence: 0.82,
    });
  }
  return out;
}

export function mapCars(): MapCar[] {
  const { cameras } = useRaven.getState();
  const cars: MapCar[] = [];
  for (const cam of cameras) {
    const s = sims.get(cam.id);
    if (!s) continue;
    const rad = ((cam.heading - 90) * Math.PI) / 180;
    const len = 11;
    for (const v of s.vehicles) {
      const t = Math.min(1, Math.max(0, v.t));
      const dx = Math.cos(rad) * len * (t - 0.5) * 2;
      const dy = Math.sin(rad) * len * (t - 0.5) * 2;
      cars.push({
        id: v.id,
        cameraId: cam.id,
        x: cam.x + dx,
        y: cam.y + dy,
        color: v.color,
        hot: v.hot,
        plate: v.plate,
      });
    }
  }
  return cars;
}

export function snapshotCamera(
  canvas: HTMLCanvasElement | null,
): string | null {
  if (!canvas) return null;
  try {
    return canvas.toDataURL("image/jpeg", 0.55);
  } catch {
    return null;
  }
}

export function attachSnapshotToLatest(cameraId: string, dataUrl: string | null) {
  if (!dataUrl) return;
  const { reads } = useRaven.getState();
  const latest = reads.find((r) => r.cameraId === cameraId && !r.snapshot);
  if (!latest) return;
  useRaven.setState({
    reads: reads.map((r) => (r.id === latest.id ? { ...r, snapshot: dataUrl } : r)),
  });
}
