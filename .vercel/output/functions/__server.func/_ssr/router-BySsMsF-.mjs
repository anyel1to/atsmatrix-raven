import { n as persist, r as create, t as createJSONStorage } from "../_libs/zustand.mjs";
import { n as clsx } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { l as router_exports } from "./router-BySsMsF-2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/store-CKMRAkW0.js
var MAKES = [
	{
		make: "Toyota Camry",
		type: "sedan"
	},
	{
		make: "Honda Accord",
		type: "sedan"
	},
	{
		make: "Nissan Altima",
		type: "sedan"
	},
	{
		make: "Tesla Model 3",
		type: "sedan"
	},
	{
		make: "BMW 330i",
		type: "sedan"
	},
	{
		make: "Hyundai Sonata",
		type: "sedan"
	},
	{
		make: "Honda CR-V",
		type: "suv"
	},
	{
		make: "Toyota RAV4",
		type: "suv"
	},
	{
		make: "Tesla Model Y",
		type: "suv"
	},
	{
		make: "Chevy Tahoe",
		type: "suv"
	},
	{
		make: "Ford Explorer",
		type: "suv"
	},
	{
		make: "Jeep Wrangler",
		type: "suv"
	},
	{
		make: "Kia Telluride",
		type: "suv"
	},
	{
		make: "Mercedes GLC",
		type: "suv"
	},
	{
		make: "BMW X3",
		type: "suv"
	},
	{
		make: "Ford F-150",
		type: "truck"
	},
	{
		make: "Ram 1500",
		type: "truck"
	},
	{
		make: "Chevy Silverado",
		type: "truck"
	},
	{
		make: "Toyota Tacoma",
		type: "truck"
	},
	{
		make: "Ford Transit",
		type: "van"
	},
	{
		make: "Mercedes Sprinter",
		type: "van"
	},
	{
		make: "Honda Odyssey",
		type: "van"
	},
	{
		make: "Harley Softail",
		type: "motorcycle"
	},
	{
		make: "Yamaha MT-07",
		type: "motorcycle"
	},
	{
		make: "Miami-Dade Transit",
		type: "bus"
	}
];
var COLORS = [
	{
		hex: "#dfe4ea",
		name: "White"
	},
	{
		hex: "#1c1f24",
		name: "Black"
	},
	{
		hex: "#8b939c",
		name: "Silver"
	},
	{
		hex: "#5b6168",
		name: "Gray"
	},
	{
		hex: "#1e3a5f",
		name: "Navy"
	},
	{
		hex: "#8b2e2e",
		name: "Red"
	},
	{
		hex: "#1f4e79",
		name: "Blue"
	},
	{
		hex: "#2c4a3e",
		name: "Green"
	},
	{
		hex: "#6b542e",
		name: "Bronze"
	},
	{
		hex: "#cfc6b6",
		name: "Pearl"
	},
	{
		hex: "#2a2f38",
		name: "Graphite"
	}
];
var LETTERS = "ABCDEFGHJKLMNPRSTUVWXYZ";
var NUMS = "0123456789";
function ch(s) {
	return s[Math.floor(Math.random() * s.length)];
}
function randomPlate() {
	return `${ch(LETTERS)}${ch(LETTERS)}${ch(LETTERS)}${ch(NUMS)}${ch(LETTERS)}${ch(NUMS)}${ch(NUMS)}`;
}
var SEED_HOTLIST_PLATES = [
	"7KND92A",
	"BRK4412",
	"FLP9021"
];
var SEED_KNOWN_PLATES = [
	{
		plate: "MIA4ELM",
		label: "Elena — 214 Palmetto"
	},
	{
		plate: "CTR2201",
		label: "HOA patrol"
	},
	{
		plate: "PALM88R",
		label: "Rivera — 88 Marlin"
	},
	{
		plate: "JAY9BAY",
		label: "Jay — 12 Harbor"
	}
];
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function normalizePlate(plate) {
	return plate.replace(/[^A-Z0-9]/gi, "").toUpperCase();
}
function formatPlate(plate) {
	const p = normalizePlate(plate);
	if (p.length === 6) return `${p.slice(0, 3)} ${p.slice(3)}`;
	if (p.length === 7) return `${p.slice(0, 3)} ${p.slice(3)}`;
	return plate.toUpperCase();
}
var SEED_CAMERAS = [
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
		scene: "gate"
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
		scene: "street"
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
		scene: "lot"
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
		scene: "intersection"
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
		scene: "alley"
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
		scene: "drive"
	}
];
function pick(arr) {
	return arr[Math.floor(Math.random() * arr.length)];
}
function seedReads(cameras, now) {
	const reads = [];
	for (let h = 24; h >= 0; h--) {
		const count = (h >= 7 && h <= 9 ? 8 : h >= 16 && h <= 19 ? 7 : h >= 22 || h <= 5 ? 1 : 3) + Math.floor(Math.random() * 3);
		for (let i = 0; i < count; i++) {
			const cam = pick(cameras);
			const { make, type } = pick(MAKES);
			const { hex, name } = pick(COLORS);
			const known = Math.random() < .18 ? pick(SEED_KNOWN_PLATES) : null;
			const hot = !known && Math.random() < .03 ? pick(SEED_HOTLIST_PLATES) : null;
			const plate = known?.plate ?? hot ?? randomPlate();
			const ts = now - h * 36e5 - Math.floor(Math.random() * 36e5);
			reads.push({
				id: `rd-${ts}-${i}-${cam.id}`,
				cameraId: cam.id,
				cameraName: cam.name,
				ts,
				plate,
				plateConf: .86 + Math.random() * .13,
				color: hex,
				colorName: name,
				make,
				vehicleType: type,
				direction: Math.random() > .5 ? "in" : "out",
				snapshot: null,
				hot: Boolean(hot),
				known: Boolean(known)
			});
		}
	}
	return reads.sort((a, b) => b.ts - a.ts).slice(0, 220);
}
function seedHotlist(now) {
	return [
		{
			id: "hl-1",
			plate: "7KND92A",
			reason: "Stolen vehicle — Miami-Dade PD",
			severity: "stolen",
			addedAt: now - 1728e5,
			active: true
		},
		{
			id: "hl-2",
			plate: "BRK4412",
			reason: "BOLO — burglary suspect vehicle",
			severity: "bolo",
			addedAt: now - 864e5,
			active: true
		},
		{
			id: "hl-3",
			plate: "FLP9021",
			reason: "Missing person — associated vehicle",
			severity: "missing",
			addedAt: now - 216e5,
			active: true
		}
	];
}
var defaultSettings = {
	audioAlerts: true,
	showBoxes: true,
	showPlates: true,
	density: 1
};
var useRaven = create()(persist((set, get) => ({
	cameras: SEED_CAMERAS,
	reads: seedReads(SEED_CAMERAS, Date.now()),
	hotlist: seedHotlist(Date.now()),
	knownPlates: SEED_KNOWN_PLATES.map((k, i) => ({
		id: `kn-${i}`,
		plate: k.plate,
		label: k.label
	})),
	alerts: [],
	settings: defaultSettings,
	hydrated: false,
	addCamera: (cam) => set((s) => ({ cameras: [...s.cameras, cam] })),
	updateCamera: (id, patch) => set((s) => ({ cameras: s.cameras.map((c) => c.id === id ? {
		...c,
		...patch
	} : c) })),
	removeCamera: (id) => set((s) => ({ cameras: s.cameras.filter((c) => c.id !== id) })),
	pushRead: (read) => set((s) => ({ reads: [read, ...s.reads].slice(0, 400) })),
	addHotlist: (entry) => set((s) => ({ hotlist: [entry, ...s.hotlist] })),
	toggleHotlist: (id) => set((s) => ({ hotlist: s.hotlist.map((h) => h.id === id ? {
		...h,
		active: !h.active
	} : h) })),
	removeHotlist: (id) => set((s) => ({ hotlist: s.hotlist.filter((h) => h.id !== id) })),
	addKnown: (entry) => set((s) => ({ knownPlates: [entry, ...s.knownPlates] })),
	removeKnown: (id) => set((s) => ({ knownPlates: s.knownPlates.filter((k) => k.id !== id) })),
	pushAlert: (alert) => set((s) => ({ alerts: [alert, ...s.alerts].slice(0, 80) })),
	ackAlert: (id) => set((s) => ({ alerts: s.alerts.map((a) => a.id === id ? {
		...a,
		acked: true
	} : a) })),
	ackAll: () => set((s) => ({ alerts: s.alerts.map((a) => ({
		...a,
		acked: true
	})) })),
	setSettings: (patch) => set((s) => ({ settings: {
		...s.settings,
		...patch
	} })),
	lookupPlate: (plate) => {
		const n = normalizePlate(plate);
		return {
			hot: get().hotlist.find((h) => h.active && normalizePlate(h.plate) === n),
			known: get().knownPlates.find((k) => normalizePlate(k.plate) === n)
		};
	},
	setHydrated: () => set({ hydrated: true })
}), {
	name: "raven-lpr-v1",
	storage: createJSONStorage(() => localStorage),
	skipHydration: true,
	partialize: (s) => ({
		cameras: s.cameras,
		hotlist: s.hotlist,
		knownPlates: s.knownPlates,
		settings: s.settings,
		reads: s.reads.slice(0, 120).map((r) => ({
			...r,
			snapshot: null
		}))
	})
}));
SEED_CAMERAS.map((c) => c.id);
//#endregion
export { SEED_KNOWN_PLATES as a, normalizePlate as c, SEED_HOTLIST_PLATES as i, randomPlate as l, COLORS as n, cn as o, MAKES as r, formatPlate as s, router_exports as t, useRaven as u };
