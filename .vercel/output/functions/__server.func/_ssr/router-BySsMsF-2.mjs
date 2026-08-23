import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { _ as createRootRoute, d as useRouterState, g as createFileRoute, h as lazyRouteComponent, l as Scripts, m as Outlet, p as createRouter, u as HeadContent, v as Link, y as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as Map$1, f as LayoutGrid, h as Activity, i as TriangleAlert, m as Camera, o as SlidersHorizontal, s as ShieldAlert, t as X } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { a as DialogOverlay, g as Slot, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { n as SwitchThumb, t as Switch$1 } from "../_libs/radix-ui__react-switch.mjs";
import { a as Trigger, i as Root3, n as Portal, r as Provider, t as Content2 } from "../_libs/@radix-ui/react-tooltip+[...].mjs";
import { a as SEED_KNOWN_PLATES, i as SEED_HOTLIST_PLATES, l as randomPlate, n as COLORS, o as cn, r as MAKES, u as useRaven } from "./router-BySsMsF-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BySsMsF-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: error.message || "An unexpected error occurred. Try reloading the page."
			})
		]
	});
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	if (typeof window === "undefined") return () => {};
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	const parentOrigin = resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		if (envelope.data.type === "hello") {
			if (!HelloSchema.safeParse(event.data).success) return;
			announce();
			return;
		}
		if (envelope.data.type === "navigate") {
			const parsed = NavigateSchema.safeParse(event.data);
			if (!parsed.success) return;
			navigate(parsed.data.path);
			queueMicrotask(reportLocation);
			return;
		}
		if (envelope.data.type === "history") {
			const parsed = HistorySchema.safeParse(event.data);
			if (!parsed.success) return;
			if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
			window.history.go(parsed.data.delta);
		}
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
function pick(arr) {
	return arr[Math.floor(Math.random() * arr.length)];
}
function uid(prefix) {
	return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}
function spawnVehicle(force) {
	const { make, type } = pick(MAKES.filter((m) => m.type !== "bus" || Math.random() < .08));
	const { hex, name } = pick(COLORS);
	const dir = Math.random() > .5 ? 1 : -1;
	let plate = force?.plate ?? randomPlate();
	let hot = Boolean(force?.hot);
	let known = Boolean(force?.known);
	if (!force) {
		const roll = Math.random();
		if (roll < .08) {
			plate = pick(SEED_KNOWN_PLATES).plate;
			known = true;
		} else if (roll < .11) {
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
		t: dir === 1 ? -.12 - Math.random() * .08 : 1.12 + Math.random() * .08,
		speed: (type === "motorcycle" ? .18 : type === "bus" ? .08 : .11) * (.75 + Math.random() * .55),
		lane: Math.random() > .55 ? 1 : 0,
		captured: false,
		hot,
		known
	};
}
function spawnPerson() {
	const going = Math.random() > .5 ? 1 : -1;
	return {
		id: uid("p"),
		t: going === 1 ? -.05 : 1.05,
		speed: (.04 + Math.random() * .025) * going,
		side: Math.random() > .5 ? 1 : 0,
		captured: false
	};
}
var sims = /* @__PURE__ */ new Map();
var listeners = /* @__PURE__ */ new Set();
var last = 0;
var running = false;
var hotIssued = false;
function ensureSim(cam, now) {
	let s = sims.get(cam.id);
	if (!s) {
		const v1 = spawnVehicle();
		v1.t = .32 + Math.random() * .2;
		const v2 = spawnVehicle();
		v2.t = .62 + Math.random() * .18;
		v2.dir = v1.dir === 1 ? -1 : 1;
		s = {
			vehicles: [v1, v2],
			people: Math.random() > .4 ? [spawnPerson()] : [],
			nextSpawn: now + 1800 + Math.random() * 2400,
			nextPerson: now + 4e3 + Math.random() * 6e3,
			forcedHotAt: now + 9e3 + Math.random() * 6e3,
			time: now
		};
		sims.set(cam.id, s);
	}
	return s;
}
function capture(cam, v) {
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
		plateConf: .9 + Math.random() * .09,
		color: v.color,
		colorName: v.colorName,
		make: v.make,
		vehicleType: v.type,
		direction: v.dir === 1 ? "in" : "out",
		snapshot: null,
		hot: Boolean(hot) || v.hot,
		known: Boolean(known) || v.known
	};
	state.pushRead(read);
	if (read.hot && hot) state.pushAlert({
		id: uid("al"),
		readId: read.id,
		plate: v.plate,
		reason: hot.reason,
		severity: hot.severity,
		cameraName: cam.name,
		cameraId: cam.id,
		ts: read.ts,
		acked: false
	});
}
function tick(now) {
	const dt = Math.min(.05, (now - last) / 1e3 || .016);
	last = now;
	const { cameras, settings } = useRaven.getState();
	const density = settings.density || 1;
	for (const cam of cameras) {
		if (cam.kind !== "demo" || !cam.online) continue;
		const s = ensureSim(cam, now);
		s.time = now;
		if (!hotIssued && now >= s.forcedHotAt) {
			const hv = spawnVehicle({
				plate: SEED_HOTLIST_PLATES[0],
				hot: true
			});
			hv.t = hv.dir === 1 ? -.05 : 1.05;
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
			s.nextPerson = now + 7e3 + Math.random() * 9e3;
		}
		for (const v of s.vehicles) {
			v.t += v.dir * v.speed * dt;
			if ((v.dir === 1 ? v.t > .46 && v.t < .62 : v.t < .54 && v.t > .38) && !v.captured) {
				v.captured = true;
				capture(cam, v);
			}
		}
		s.vehicles = s.vehicles.filter((v) => v.t > -.25 && v.t < 1.25);
		for (const p of s.people) p.t += p.speed * dt;
		s.people = s.people.filter((p) => p.t >= -.2 && p.t <= 1.3);
	}
	for (const l of listeners) l();
	requestAnimationFrame(tick);
}
function startEngine() {
	if (running) return;
	running = true;
	last = performance.now();
	requestAnimationFrame(tick);
}
function subscribeSim(fn) {
	listeners.add(fn);
	return () => {
		listeners.delete(fn);
	};
}
function getOrCreateSim(cam) {
	return ensureSim(cam, performance.now());
}
function detectionsFor(cam, showBoxes) {
	const s = sims.get(cam.id);
	if (!s || !showBoxes) return [];
	const W = 960;
	const H = 540;
	const out = [];
	for (const v of s.vehicles) {
		if (v.t < .08 || v.t > .95) continue;
		const p = Math.min(1, Math.max(0, v.t));
		const depth = p * p;
		const vpX = W * .5;
		const scale = .28 + depth * 1.45;
		const y = 210.4 + (H * .9 - 210.4) * depth;
		const half = 14 + (W * .36 - 14) * depth;
		const x = vpX + (v.lane === 0 ? -1 : 1) * half * .42 * (v.dir === 1 ? 1 : -1);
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
			confidence: .91 + (v.t > .4 && v.t < .7 ? .07 : 0),
			hot: Boolean(look.hot) || v.hot,
			known: Boolean(look.known) || v.known
		});
	}
	for (const p of s.people) {
		if (p.t < .05 || p.t > .95) continue;
		const t = Math.min(1, Math.max(0, p.t));
		const y = .36 + t * t * .48;
		const x = p.side === 0 ? .16 - t * .09 : .84 + t * .09;
		out.push({
			id: p.id,
			x: x - .02,
			y: y - .16,
			w: .04,
			h: .16,
			label: "Person",
			kind: "person",
			confidence: .82
		});
	}
	return out;
}
function mapCars() {
	const { cameras } = useRaven.getState();
	const cars = [];
	for (const cam of cameras) {
		const s = sims.get(cam.id);
		if (!s) continue;
		const rad = (cam.heading - 90) * Math.PI / 180;
		const len = 11;
		for (const v of s.vehicles) {
			const t = Math.min(1, Math.max(0, v.t));
			const dx = Math.cos(rad) * len * (t - .5) * 2;
			const dy = Math.sin(rad) * len * (t - .5) * 2;
			cars.push({
				id: v.id,
				cameraId: cam.id,
				x: cam.x + dx,
				y: cam.y + dy,
				color: v.color,
				hot: v.hot,
				plate: v.plate
			});
		}
	}
	return cars;
}
function attachSnapshotToLatest(cameraId, dataUrl) {
	if (!dataUrl) return;
	const { reads } = useRaven.getState();
	const latest = reads.find((r) => r.cameraId === cameraId && !r.snapshot);
	if (!latest) return;
	useRaven.setState({ reads: reads.map((r) => r.id === latest.id ? {
		...r,
		snapshot: dataUrl
	} : r) });
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-medium transition-[color,background-color,border-color,transform,opacity] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70 disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:not-disabled:scale-[0.96]", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:bg-primary/90",
			secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border",
			outline: "border border-border bg-transparent hover:bg-secondary",
			ghost: "hover:bg-secondary",
			destructive: "bg-danger text-foreground hover:bg-danger/90",
			detect: "bg-detect text-detect-fg hover:bg-detect/90"
		},
		size: {
			default: "h-10 px-4",
			sm: "h-8 px-3 text-xs rounded-xs",
			lg: "h-11 px-5",
			icon: "size-10",
			"icon-sm": "size-8"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Button({ className, variant, size, asChild = false, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		...props
	});
}
function Switch({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch$1, {
		className: cn("peer inline-flex h-6 w-10 shrink-0 items-center rounded-full border border-border bg-secondary transition-colors duration-150 data-[state=checked]:bg-detect focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60", className),
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, { className: "pointer-events-none block size-4 translate-x-1 rounded-full bg-foreground transition-transform duration-150 data-[state=checked]:translate-x-5 data-[state=checked]:bg-detect-fg" })
	});
}
function Label({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		className: cn("text-xs font-medium text-muted-foreground", className),
		...props
	});
}
function Separator({ className, orientation = "horizontal", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "separator",
		className: cn("bg-border shrink-0", orientation === "horizontal" ? "h-px w-full" : "h-full w-px", className),
		...props
	});
}
var Sheet = Dialog;
function SheetContent({ className, children, side = "right", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-50 bg-background/70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
		className: cn("fixed z-50 flex flex-col gap-4 border-border bg-card p-5 shadow-soft outline-none", side === "right" && "top-0 right-0 h-full w-[min(100%,22rem)] border-l", side === "left" && "top-0 left-0 h-full w-[min(100%,18rem)] border-r", side === "bottom" && "right-0 bottom-0 left-0 max-h-[80vh] rounded-t-lg border-t", className),
		...props,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
			className: "absolute top-3 right-3 rounded-sm p-1 text-muted-foreground hover:bg-secondary",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: "Close"
			})]
		})]
	})] });
}
function SheetTitle({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
		className: cn("text-base font-semibold", className),
		...props
	});
}
var TooltipProvider = Provider;
var Tooltip = Root3;
var TooltipTrigger = Trigger;
function TooltipContent({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
		sideOffset: 6,
		className: cn("z-50 rounded-sm border border-border bg-popover px-2 py-1 text-xs text-popover-foreground shadow-soft", className),
		...props
	}) });
}
var NAV = [
	{
		to: "/",
		label: "Live",
		icon: LayoutGrid
	},
	{
		to: "/reads",
		label: "Reads",
		icon: Activity
	},
	{
		to: "/hotlist",
		label: "Hotlist",
		icon: ShieldAlert
	},
	{
		to: "/map",
		label: "Map",
		icon: Map$1
	},
	{
		to: "/cameras",
		label: "Cameras",
		icon: Camera
	},
	{
		to: "/analytics",
		label: "Analytics",
		icon: SlidersHorizontal
	}
];
function AppShell({ children }) {
	const path = useRouterState({ select: (s) => s.location.pathname });
	const [clock, setClock] = (0, import_react.useState)(null);
	const [settingsOpen, setSettingsOpen] = (0, import_react.useState)(false);
	const hydrated = useRaven((s) => s.hydrated);
	const unacked = useRaven((s) => s.alerts.filter((a) => !a.acked).length);
	const liveCount = useRaven((s) => s.cameras.filter((c) => c.online).length);
	const settings = useRaven((s) => s.settings);
	const setSettings = useRaven((s) => s.setSettings);
	(0, import_react.useEffect)(() => {
		Promise.resolve(useRaven.persist.rehydrate()).finally(() => useRaven.getState().setHydrated());
		startEngine();
		setClock(/* @__PURE__ */ new Date());
		const id = window.setInterval(() => setClock(/* @__PURE__ */ new Date()), 1e3);
		return () => window.clearInterval(id);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TooltipProvider, {
		delayDuration: 250,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-dvh bg-background text-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "hidden w-56 shrink-0 flex-col border-r border-border bg-card lg:flex",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
								className: "flex flex-1 flex-col gap-0.5 p-3",
								children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLink, {
									...item,
									active: path === item.to,
									badge: item.to === "/hotlist" ? unacked : 0
								}, item.to))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "secondary",
									className: "w-full justify-start",
									onClick: () => setSettingsOpen(true),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, {}), "Settings"]
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 flex-1 flex-col",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
							className: "flex h-14 items-center justify-between gap-3 border-b border-border px-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center gap-3 lg:hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, { compact: true })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "hidden font-mono text-xs text-muted-foreground sm:block",
									children: ["Cutler Trace", clock ? ` · ${clock.toLocaleDateString("en-US", {
										weekday: "short",
										month: "short",
										day: "numeric"
									})}` : ""]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "ml-auto flex items-center gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "hidden items-center gap-1.5 text-xs text-muted-foreground sm:flex",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 rounded-full bg-detect" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "tabular font-mono text-detect",
													children: liveCount
												}),
												" live"
											]
										}),
										unacked > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: "/hotlist",
											className: "rounded-full bg-hot/15 px-2 py-0.5 font-mono text-xs text-hot",
											children: [unacked, " hot"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/analytics",
											className: "text-xs text-muted-foreground hover:text-foreground lg:hidden",
											children: "Stats"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "icon-sm",
											variant: "ghost",
											className: "lg:hidden",
											onClick: () => setSettingsOpen(true),
											"aria-label": "Settings",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, {})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
											className: "tabular font-mono text-sm",
											dateTime: clock?.toISOString(),
											children: clock ? clock.toLocaleTimeString("en-US", { hour12: false }) : "--:--:--"
										})
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
							className: "min-h-0 flex-1 overflow-auto pb-20 lg:pb-0",
							children: hydrated ? children : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "p-6 text-sm text-muted-foreground",
								children: "Loading command center…"
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-border bg-card/95 lg:hidden",
						children: NAV.slice(0, 5).map((item) => {
							const Icon = item.icon;
							const active = path === item.to;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: item.to,
								className: cn("flex min-h-14 flex-col items-center justify-center gap-1 text-[10px] tracking-wide uppercase", active ? "text-foreground" : "text-muted-foreground"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" }), item.to === "/hotlist" && unacked > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute -top-1 -right-2 rounded-full bg-hot px-1 text-[9px] text-hot-fg",
										children: unacked
									})]
								}), item.label]
							}, item.to);
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				open: settingsOpen,
				onOpenChange: setSettingsOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, { children: "Detection" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						label: "Bounding boxes",
						checked: settings.showBoxes,
						onChange: (v) => setSettings({ showBoxes: v })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						label: "Plate overlays",
						checked: settings.showPlates,
						onChange: (v) => setSettings({ showPlates: v })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
						label: "Audio on hot hits",
						checked: settings.audioAlerts,
						onChange: (v) => setSettings({ audioAlerts: v })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "density",
							children: "Scene traffic"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "density",
							type: "range",
							min: .4,
							max: 2,
							step: .1,
							value: settings.density,
							onChange: (e) => setSettings({ density: Number(e.target.value) }),
							className: "w-full accent-detect"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs leading-relaxed text-muted-foreground",
						children: "Simulated cameras run ALPR on-device. USB and IP feeds use motion tracking; press Identify on a USB tile to run vision analysis."
					})
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
				theme: "dark",
				position: "bottom-right"
			})
		]
	});
}
function Brand({ compact }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/",
		className: cn("flex items-center gap-2.5 px-4 py-4", compact && "px-0 py-0"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/favicon.svg",
				alt: "",
				className: "size-7"
			}),
			!compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-semibold tracking-[0.22em]",
				children: "RAVEN"
			}),
			compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-semibold tracking-[0.22em] lg:hidden",
				children: "RAVEN"
			})
		]
	});
}
function NavLink({ to, label, icon: Icon, active, badge }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tooltip, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipTrigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to,
			className: cn("flex items-center gap-2.5 rounded-sm px-3 py-2 text-sm transition-colors duration-150", active ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" }),
				label,
				badge > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "ml-auto rounded-full bg-hot px-1.5 font-mono text-[10px] text-hot-fg",
					children: badge
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContent, {
		side: "right",
		children: label
	})] });
}
function Toggle({ label, checked, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex items-center justify-between gap-3 text-sm",
		children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
			checked,
			onCheckedChange: onChange
		})]
	});
}
var styles_default = "/assets/styles-GN5ocDSC.css";
var APP_NAME = "Raven";
var Route$6 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "theme-color",
				content: "#090b0e"
			},
			{
				name: "description",
				content: "Raven — street-level vehicle intelligence. Live ALPR, USB and IP cameras, hotlist alerts."
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$5 = () => import("./routes-Ck29LqWX.mjs");
var Route$5 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./analytics-CvSJUbpL.mjs");
var Route$4 = createFileRoute("/analytics")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./cameras-FTsE3-R8.mjs");
var Route$3 = createFileRoute("/cameras")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./hotlist-CGocobHg.mjs");
var Route$2 = createFileRoute("/hotlist")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./map-DGEkuFx3.mjs");
var Route$1 = createFileRoute("/map")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./reads-CCxbTQ5Q.mjs");
var Route = createFileRoute("/reads")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var rootRouteChildren = {
	IndexRoute: Route$5.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$6
	}),
	AnalyticsRoute: Route$4.update({
		id: "/analytics",
		path: "/analytics",
		getParentRoute: () => Route$6
	}),
	CamerasRoute: Route$3.update({
		id: "/cameras",
		path: "/cameras",
		getParentRoute: () => Route$6
	}),
	HotlistRoute: Route$2.update({
		id: "/hotlist",
		path: "/hotlist",
		getParentRoute: () => Route$6
	}),
	MapRoute: Route$1.update({
		id: "/map",
		path: "/map",
		getParentRoute: () => Route$6
	}),
	ReadsRoute: Route.update({
		id: "/reads",
		path: "/reads",
		getParentRoute: () => Route$6
	})
};
var routeTree = Route$6._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { detectionsFor as a, mapCars as c, attachSnapshotToLatest as i, router_exports as l, Label as n, getOrCreateSim as o, Switch as r, getRouter as s, Button as t, subscribeSim as u };
