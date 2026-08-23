import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  Alert,
  Camera,
  HotlistEntry,
  KnownPlate,
  Read,
  Settings,
} from "./types";
import {
  COLORS,
  MAKES,
  randomPlate,
  SEED_HOTLIST_PLATES,
  SEED_KNOWN_PLATES,
} from "./catalog";
import { normalizePlate } from "./utils";
import "./desktop";

const SEED_CAMERAS: Camera[] = [
  {
    id: "cam-north-gate",
    name: "North Gate",
    kind: "demo",
    location: "Cutler Trace entrance",
    x: 50,
    y: 10,
    heading: 90,
    fov: 48,
    online: true,
    scene: "gate",
  },
  {
    id: "cam-palm-court",
    name: "Palm Court",
    kind: "demo",
    location: "Palm Court & Trace",
    x: 24,
    y: 38,
    heading: 12,
    fov: 52,
    online: true,
    scene: "street",
  },
  {
    id: "cam-harbor-lot",
    name: "Harbor Lot",
    kind: "demo",
    location: "Clubhouse parking",
    x: 80,
    y: 34,
    heading: 200,
    fov: 60,
    online: true,
    scene: "lot",
  },
  {
    id: "cam-oak-88",
    name: "Oak & 88th",
    kind: "demo",
    location: "Oak Lane intersection",
    x: 50,
    y: 52,
    heading: 90,
    fov: 55,
    online: true,
    scene: "intersection",
  },
  {
    id: "cam-alley",
    name: "Service Alley",
    kind: "demo",
    location: "Behind Harbor shops",
    x: 86,
    y: 68,
    heading: 270,
    fov: 42,
    online: true,
    scene: "alley",
  },
  {
    id: "cam-marlin",
    name: "Marlin Drive",
    kind: "demo",
    location: "Marlin cul-de-sac",
    x: 28,
    y: 78,
    heading: 0,
    fov: 50,
    online: true,
    scene: "drive",
  },
];

function pick<T>(arr: readonly T[] | T[]) {
  return arr[Math.floor(Math.random() * arr.length)]!;
}

function seedReads(cameras: Camera[], now: number): Read[] {
  const reads: Read[] = [];
  const hours = 24;
  for (let h = hours; h >= 0; h--) {
    const rush = h >= 7 && h <= 9 ? 8 : h >= 16 && h <= 19 ? 7 : h >= 22 || h <= 5 ? 1 : 3;
    const count = rush + Math.floor(Math.random() * 3);
    for (let i = 0; i < count; i++) {
      const cam = pick(cameras);
      const { make, type } = pick(MAKES);
      const { hex, name } = pick(COLORS);
      const known = Math.random() < 0.18 ? pick(SEED_KNOWN_PLATES) : null;
      const hot = !known && Math.random() < 0.03 ? pick(SEED_HOTLIST_PLATES) : null;
      const plate = known?.plate ?? hot ?? randomPlate();
      const ts = now - h * 3600_000 - Math.floor(Math.random() * 3600_000);
      reads.push({
        id: `rd-${ts}-${i}-${cam.id}`,
        cameraId: cam.id,
        cameraName: cam.name,
        ts,
        plate,
        plateConf: 0.86 + Math.random() * 0.13,
        color: hex,
        colorName: name,
        make,
        vehicleType: type,
        direction: Math.random() > 0.5 ? "in" : "out",
        snapshot: null,
        hot: Boolean(hot),
        known: Boolean(known),
      });
    }
  }
  return reads.sort((a, b) => b.ts - a.ts).slice(0, 220);
}

function seedHotlist(now: number): HotlistEntry[] {
  return [
    {
      id: "hl-1",
      plate: "7KND92A",
      reason: "Stolen vehicle — Miami-Dade PD",
      severity: "stolen",
      addedAt: now - 86400_000 * 2,
      active: true,
    },
    {
      id: "hl-2",
      plate: "BRK4412",
      reason: "BOLO — burglary suspect vehicle",
      severity: "bolo",
      addedAt: now - 86400_000,
      active: true,
    },
    {
      id: "hl-3",
      plate: "FLP9021",
      reason: "Missing person — associated vehicle",
      severity: "missing",
      addedAt: now - 3600_000 * 6,
      active: true,
    },
  ];
}

const defaultSettings: Settings = {
  audioAlerts: true,
  showBoxes: true,
  showPlates: true,
  density: 1,
};

export type RavenState = {
  cameras: Camera[];
  reads: Read[];
  hotlist: HotlistEntry[];
  knownPlates: KnownPlate[];
  alerts: Alert[];
  settings: Settings;
  hydrated: boolean;
  addCamera: (cam: Camera) => void;
  updateCamera: (id: string, patch: Partial<Camera>) => void;
  removeCamera: (id: string) => void;
  pushRead: (read: Read) => void;
  addHotlist: (entry: HotlistEntry) => void;
  toggleHotlist: (id: string) => void;
  removeHotlist: (id: string) => void;
  addKnown: (entry: KnownPlate) => void;
  removeKnown: (id: string) => void;
  pushAlert: (alert: Alert) => void;
  ackAlert: (id: string) => void;
  ackAll: () => void;
  setSettings: (patch: Partial<Settings>) => void;
  lookupPlate: (plate: string) => { hot?: HotlistEntry; known?: KnownPlate };
  setHydrated: () => void;
};

export const useRaven = create<RavenState>()(
  persist(
    (set, get) => ({
      cameras: SEED_CAMERAS,
      reads: seedReads(SEED_CAMERAS, Date.now()),
      hotlist: seedHotlist(Date.now()),
      knownPlates: SEED_KNOWN_PLATES.map((k, i) => ({
        id: `kn-${i}`,
        plate: k.plate,
        label: k.label,
      })),
      alerts: [],
      settings: defaultSettings,
      hydrated: false,
      addCamera: (cam) =>
        set((s) => ({ cameras: [...s.cameras, cam] })),
      updateCamera: (id, patch) =>
        set((s) => ({
          cameras: s.cameras.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        })),
      removeCamera: (id) =>
        set((s) => ({ cameras: s.cameras.filter((c) => c.id !== id) })),
      pushRead: (read) =>
        set((s) => ({
          reads: [read, ...s.reads].slice(0, 400),
        })),
      addHotlist: (entry) =>
        set((s) => ({ hotlist: [entry, ...s.hotlist] })),
      toggleHotlist: (id) =>
        set((s) => ({
          hotlist: s.hotlist.map((h) =>
            h.id === id ? { ...h, active: !h.active } : h,
          ),
        })),
      removeHotlist: (id) =>
        set((s) => ({ hotlist: s.hotlist.filter((h) => h.id !== id) })),
      addKnown: (entry) =>
        set((s) => ({ knownPlates: [entry, ...s.knownPlates] })),
      removeKnown: (id) =>
        set((s) => ({ knownPlates: s.knownPlates.filter((k) => k.id !== id) })),
      pushAlert: (alert) => {
        set((s) => ({ alerts: [alert, ...s.alerts].slice(0, 80) }));
        if (typeof window !== "undefined") {
          window.ravenDesktop?.hotAlert({
            plate: alert.plate,
            cameraName: alert.cameraName,
            reason: alert.reason,
          });
        }
      },
      ackAlert: (id) =>
        set((s) => ({
          alerts: s.alerts.map((a) => (a.id === id ? { ...a, acked: true } : a)),
        })),
      ackAll: () =>
        set((s) => ({ alerts: s.alerts.map((a) => ({ ...a, acked: true })) })),
      setSettings: (patch) =>
        set((s) => ({ settings: { ...s.settings, ...patch } })),
      lookupPlate: (plate) => {
        const n = normalizePlate(plate);
        const hot = get().hotlist.find(
          (h) => h.active && normalizePlate(h.plate) === n,
        );
        const known = get().knownPlates.find((k) => normalizePlate(k.plate) === n);
        return { hot, known };
      },
      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "raven-lpr-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (s) => ({
        cameras: s.cameras,
        hotlist: s.hotlist,
        knownPlates: s.knownPlates,
        settings: s.settings,
        reads: s.reads.slice(0, 120).map((r) => ({ ...r, snapshot: null })),
      }),
    },
  ),
);

export const SEED_CAMERA_IDS = SEED_CAMERAS.map((c) => c.id);
