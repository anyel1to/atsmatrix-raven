import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { l as ScanSearch, n as WifiOff, p as Expand, r as Usb } from "../_libs/lucide-react.mjs";
import { o as cn, s as formatPlate, u as useRaven } from "./router-BySsMsF-.mjs";
import { a as detectionsFor, i as attachSnapshotToLatest, n as Label, o as getOrCreateSim, t as Button, u as subscribeSim } from "./router-BySsMsF-2.mjs";
import { n as Input, t as Badge } from "./input-DAZLsfZa.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, r as DialogDescription, t as Dialog } from "./dialog-DycAPcS3.mjs";
import { t as MotionTracker } from "./motion-B1jFhnmk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/camera-tile-CuAnn7IN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var KINDS = [
	{
		id: "demo",
		label: "Simulated",
		hint: "Animated neighborhood scene with live ALPR"
	},
	{
		id: "usb",
		label: "USB / webcam",
		hint: "Built-in or USB camera via the browser"
	},
	{
		id: "ip-snapshot",
		label: "IP snapshot",
		hint: "HTTP JPEG that refreshes (Reolink, ESP32, etc.)"
	},
	{
		id: "ip-mjpeg",
		label: "IP MJPEG",
		hint: "Motion JPEG stream URL"
	},
	{
		id: "ip-hls",
		label: "IP HLS",
		hint: "HLS playlist (.m3u8) from an NVR or camera"
	}
];
var SCENES = [
	{
		id: "gate",
		label: "Entrance gate"
	},
	{
		id: "street",
		label: "Residential street"
	},
	{
		id: "lot",
		label: "Parking lot"
	},
	{
		id: "intersection",
		label: "Intersection"
	},
	{
		id: "alley",
		label: "Service alley"
	},
	{
		id: "drive",
		label: "Cul-de-sac"
	}
];
function AddCameraDialog({ open, onOpenChange }) {
	const addCamera = useRaven((s) => s.addCamera);
	const [name, setName] = (0, import_react.useState)("");
	const [location, setLocation] = (0, import_react.useState)("");
	const [kind, setKind] = (0, import_react.useState)("usb");
	const [url, setUrl] = (0, import_react.useState)("");
	const [scene, setScene] = (0, import_react.useState)("street");
	const [devices, setDevices] = (0, import_react.useState)([]);
	const [deviceId, setDeviceId] = (0, import_react.useState)("");
	async function loadDevices() {
		try {
			await navigator.mediaDevices.getUserMedia({
				video: true,
				audio: false
			}).then((s) => {
				s.getTracks().forEach((t) => t.stop());
			});
			const all = await navigator.mediaDevices.enumerateDevices();
			setDevices(all.filter((d) => d.kind === "videoinput"));
		} catch {
			setDevices([]);
		}
	}
	function submit(e) {
		e.preventDefault();
		const cam = {
			id: `cam-${Math.random().toString(36).slice(2, 8)}`,
			name: name.trim() || (kind === "usb" ? "USB Camera" : "New Camera"),
			kind,
			location: location.trim() || "Unassigned",
			x: 40 + Math.random() * 20,
			y: 40 + Math.random() * 20,
			heading: 90,
			fov: 50,
			online: true,
			scene,
			url: url.trim() || void 0,
			deviceId: deviceId || void 0
		};
		addCamera(cam);
		setName("");
		setLocation("");
		setUrl("");
		onOpenChange(false);
	}
	const selectCls = "h-10 w-full rounded-sm border border-input bg-secondary px-3 text-sm text-foreground";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Connect a camera" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "USB webcams work in this browser. IP cameras need an HTTP snapshot, MJPEG, or HLS URL — RTSP is not playable here." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "flex flex-col gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "cam-name",
						children: "Name"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "cam-name",
						value: name,
						onChange: (e) => setName(e.target.value),
						placeholder: "South Gate"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "cam-loc",
						children: "Location"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "cam-loc",
						value: location,
						onChange: (e) => setLocation(e.target.value),
						placeholder: "Marlin Drive entrance"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "cam-kind",
							children: "Source"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							id: "cam-kind",
							className: selectCls,
							value: kind,
							onChange: (e) => {
								const k = e.target.value;
								setKind(k);
								if (k === "usb") loadDevices();
							},
							children: KINDS.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: k.id,
								children: k.label
							}, k.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: KINDS.find((k) => k.id === kind)?.hint
						})
					]
				}),
				kind === "demo" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "cam-scene",
						children: "Scene"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						id: "cam-scene",
						className: selectCls,
						value: scene,
						onChange: (e) => setScene(e.target.value),
						children: SCENES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: s.id,
							children: s.label
						}, s.id))
					})]
				}),
				kind === "usb" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "cam-dev",
						children: "Device"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						id: "cam-dev",
						className: selectCls,
						value: deviceId,
						onChange: (e) => setDeviceId(e.target.value),
						onFocus: () => void loadDevices(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "Default camera"
						}), devices.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: d.deviceId,
							children: d.label || "Camera"
						}, d.deviceId))]
					})]
				}),
				(kind === "ip-snapshot" || kind === "ip-mjpeg" || kind === "ip-hls") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "cam-url",
						children: "Stream URL"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "cam-url",
						value: url,
						onChange: (e) => setUrl(e.target.value),
						placeholder: kind === "ip-hls" ? "https://nvr.local/stream.m3u8" : "http://192.168.1.80/snap.jpg"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex justify-end gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "ghost",
						onClick: () => onOpenChange(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						children: "Add camera"
					})]
				})
			]
		})] })
	});
}
function lerp(a, b, t) {
	return a + (b - a) * t;
}
function nightOf(scene) {
	return scene === "gate" || scene === "lot" || scene === "alley" || scene === "drive";
}
function projectVehicle(t, lane, dir, w, h) {
	const p = Math.min(1, Math.max(0, t));
	const depth = p * p;
	const vpY = h * .36;
	const vpX = w * .5;
	const scale = .28 + depth * 1.45;
	const y = lerp(vpY + 16, h * .9, depth);
	const half = lerp(14, w * .36, depth);
	return {
		x: vpX + (lane === 0 ? -1 : 1) * half * .42 * (dir === 1 ? 1 : -1),
		y,
		scale,
		depth,
		vpX,
		vpY
	};
}
function lift(hex) {
	const n = hex.replace("#", "");
	return `rgb(${Math.min(255, parseInt(n.slice(0, 2), 16) + 48)},${Math.min(255, parseInt(n.slice(2, 4), 16) + 44)},${Math.min(255, parseInt(n.slice(4, 6), 16) + 40)})`;
}
function palm(ctx, x, y, s, night) {
	ctx.save();
	ctx.translate(x, y);
	ctx.scale(s, s);
	ctx.fillStyle = night ? "#3a3224" : "#5a4a32";
	ctx.beginPath();
	ctx.moveTo(-4, 8);
	ctx.lineTo(4, 8);
	ctx.lineTo(2, -70);
	ctx.lineTo(-2, -70);
	ctx.fill();
	ctx.strokeStyle = night ? "#6a8a4a" : "#4d7a38";
	ctx.lineWidth = 3;
	ctx.lineCap = "round";
	for (let i = 0; i < 8; i++) {
		const a = -Math.PI / 2 + (i - 3.5) * .38;
		ctx.beginPath();
		ctx.moveTo(0, -68);
		ctx.quadraticCurveTo(Math.cos(a) * 30, -78 + Math.sin(a) * 10, Math.cos(a) * 44, -68 + Math.sin(a) * 36);
		ctx.stroke();
	}
	ctx.restore();
}
function house(ctx, x, y, w, h, night, lit) {
	ctx.save();
	ctx.fillStyle = night ? "#2a3340" : "#d4c4ae";
	ctx.fillRect(x, y, w, h);
	ctx.fillStyle = night ? "#1e2630" : "#9a6e4e";
	ctx.beginPath();
	ctx.moveTo(x - 6, y);
	ctx.lineTo(x + w / 2, y - h * .42);
	ctx.lineTo(x + w + 6, y);
	ctx.closePath();
	ctx.fill();
	const ww = w * .2;
	const wh = h * .24;
	ctx.fillStyle = lit && night ? "#f0c45a" : night ? "#12161c" : "#7eb4d4";
	ctx.fillRect(x + w * .16, y + h * .3, ww, wh);
	ctx.fillRect(x + w * .62, y + h * .3, ww, wh);
	if (lit && night) {
		ctx.fillStyle = "rgba(240,196,90,0.18)";
		ctx.beginPath();
		ctx.ellipse(x + w * .26, y + h * .42, 18, 14, 0, 0, Math.PI * 2);
		ctx.fill();
	}
	ctx.restore();
}
function lamp(ctx, x, y, h, on) {
	ctx.save();
	ctx.strokeStyle = "#4a5560";
	ctx.lineWidth = 4;
	ctx.beginPath();
	ctx.moveTo(x, y);
	ctx.lineTo(x, y - h);
	ctx.lineTo(x + 16, y - h);
	ctx.stroke();
	if (on) {
		const g = ctx.createRadialGradient(x + 16, y - h + 8, 4, x + 16, y - h + 8, 120);
		g.addColorStop(0, "rgba(255, 220, 140, 0.55)");
		g.addColorStop(.35, "rgba(255, 200, 100, 0.16)");
		g.addColorStop(1, "rgba(255, 200, 100, 0)");
		ctx.fillStyle = g;
		ctx.beginPath();
		ctx.arc(x + 16, y - h + 8, 120, 0, Math.PI * 2);
		ctx.fill();
		ctx.fillStyle = "#ffe9a8";
		ctx.beginPath();
		ctx.arc(x + 16, y - h + 8, 5, 0, Math.PI * 2);
		ctx.fill();
	}
	ctx.restore();
}
function roundRect(ctx, x, y, w, h, r, fill) {
	ctx.beginPath();
	ctx.roundRect(x, y, w, h, r);
	ctx.fillStyle = fill;
	ctx.fill();
}
function drawVehicle(ctx, v, x, y, scale, night, showPlate) {
	const bw = (v.type === "motorcycle" ? 36 : v.type === "bus" ? 110 : v.type === "truck" ? 92 : v.type === "van" ? 82 : 74) * scale;
	const bh = (v.type === "motorcycle" ? 24 : v.type === "bus" ? 48 : v.type === "suv" || v.type === "van" || v.type === "truck" ? 36 : 28) * scale;
	ctx.save();
	ctx.translate(x, y);
	if (v.dir === -1) ctx.scale(-1, 1);
	ctx.fillStyle = "rgba(0,0,0,0.4)";
	ctx.beginPath();
	ctx.ellipse(0, 6, bw * .5, 6 * scale, 0, 0, Math.PI * 2);
	ctx.fill();
	if (night) {
		const beam = ctx.createRadialGradient(bw * .46, -bh * .2, 2, bw * 1.1, -bh * .1, bw * 1.6);
		beam.addColorStop(0, "rgba(255, 244, 210, 0.5)");
		beam.addColorStop(1, "rgba(255, 244, 210, 0)");
		ctx.fillStyle = beam;
		ctx.beginPath();
		ctx.moveTo(bw * .42, -bh * .25);
		ctx.lineTo(bw * 1.8, -bh * .9);
		ctx.lineTo(bw * 1.8, bh * .7);
		ctx.closePath();
		ctx.fill();
	}
	const body = lift(v.color);
	roundRect(ctx, -bw / 2, -bh, bw, bh, 5 * scale, body);
	ctx.fillStyle = "rgba(0,0,0,0.18)";
	roundRect(ctx, -bw / 2, -bh * .36, bw, bh * .36, 2 * scale, "rgba(0,0,0,0.18)");
	const cabinW = bw * (v.type === "truck" ? .4 : .6);
	const cabinH = bh * (v.type === "suv" || v.type === "van" || v.type === "bus" ? .72 : .58);
	roundRect(ctx, -cabinW * .32, -bh - cabinH * .52, cabinW, cabinH, 4 * scale, night ? "rgba(80, 140, 170, 0.85)" : "rgba(160, 200, 220, 0.85)");
	ctx.fillStyle = night ? "#fff6d0" : "#fff8e0";
	ctx.beginPath();
	ctx.arc(bw * .42, -bh * .48, 3.2 * scale, 0, Math.PI * 2);
	ctx.fill();
	ctx.fillStyle = "#ff4d4d";
	ctx.beginPath();
	ctx.arc(-bw * .42, -bh * .48, 2.8 * scale, 0, Math.PI * 2);
	ctx.fill();
	ctx.fillStyle = "#111318";
	ctx.beginPath();
	ctx.ellipse(-bw * .28, 3, 8 * scale, 3.6 * scale, 0, 0, Math.PI * 2);
	ctx.ellipse(bw * .28, 3, 8 * scale, 3.6 * scale, 0, 0, Math.PI * 2);
	ctx.fill();
	if (showPlate && scale > .42) {
		const pw = 26 * scale;
		const ph = 9 * scale;
		ctx.fillStyle = "#f7f4ee";
		ctx.fillRect(-pw / 2, -bh * .2, pw, ph);
		ctx.strokeStyle = "#1a2744";
		ctx.lineWidth = 1;
		ctx.strokeRect(-pw / 2, -bh * .2, pw, ph);
		ctx.fillStyle = "#1a2744";
		ctx.font = `700 ${Math.max(6, 7.4 * scale)}px "IBM Plex Mono", ui-monospace, monospace`;
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillText(v.plate.slice(0, 7), 0, -bh * .2 + ph / 2 + .5);
	}
	ctx.restore();
}
function drawPerson(ctx, p, x, y, scale, night) {
	ctx.save();
	ctx.translate(x, y);
	ctx.fillStyle = night ? "#c5cdd6" : "#2c3340";
	ctx.fillRect(-3.5 * scale, -18 * scale, 7 * scale, 12 * scale);
	ctx.beginPath();
	ctx.arc(0, -20 * scale, 3 * scale, 0, Math.PI * 2);
	ctx.fill();
	ctx.strokeStyle = night ? "#c5cdd6" : "#2c3340";
	ctx.lineWidth = 2 * scale;
	const swing = Math.sin(p.t * 28) * 5 * scale;
	ctx.beginPath();
	ctx.moveTo(0, -6 * scale);
	ctx.lineTo(-3 * scale + swing, 4 * scale);
	ctx.moveTo(0, -6 * scale);
	ctx.lineTo(3 * scale - swing, 4 * scale);
	ctx.stroke();
	ctx.restore();
}
function renderScene(ctx, w, h, cam, sim, detections, opts) {
	const night = nightOf(cam.scene);
	const vpX = w * .5;
	const vpY = h * .36;
	const sky = ctx.createLinearGradient(0, 0, 0, h * .5);
	if (night) {
		sky.addColorStop(0, "#152038");
		sky.addColorStop(.7, "#2a3c58");
		sky.addColorStop(1, "#4a5a68");
	} else if (cam.scene === "intersection") {
		sky.addColorStop(0, "#7eb7e6");
		sky.addColorStop(1, "#d5e8f4");
	} else {
		sky.addColorStop(0, "#f0a060");
		sky.addColorStop(.55, "#c07a7a");
		sky.addColorStop(1, "#8aa0b4");
	}
	ctx.fillStyle = sky;
	ctx.fillRect(0, 0, w, h);
	if (night) {
		ctx.fillStyle = "rgba(255,255,255,0.7)";
		for (let i = 0; i < 22; i++) {
			const sx = (i * 97 + cam.name.length * 13) % w;
			const sy = (i * 53 + 20) % Math.floor(h * .3);
			ctx.fillRect(sx, sy, 1.4, 1.4);
		}
	}
	ctx.fillStyle = night ? "#1c2830" : "#4a6a3e";
	ctx.fillRect(0, h * .4, w, h * .6);
	if (cam.scene === "gate") {
		house(ctx, 24, vpY - 8, 88, 56, night, true);
		house(ctx, w - 118, vpY - 4, 92, 58, night, true);
		palm(ctx, 78, h * .64, 1.25, night);
		palm(ctx, w - 70, h * .68, 1.15, night);
		ctx.fillStyle = night ? "#4a4038" : "#7a6554";
		ctx.fillRect(w * .5 - 108, h * .52, 22, h * .48);
		ctx.fillRect(w * .5 + 86, h * .52, 22, h * .48);
		ctx.fillStyle = "#efe6d4";
		ctx.font = "700 13px Outfit, sans-serif";
		ctx.textAlign = "center";
		ctx.fillText("CUTLER TRACE", w * .5, h * .5);
	} else if (cam.scene === "street") {
		house(ctx, 16, vpY + 4, 96, 62, night, true);
		house(ctx, 128, vpY + 14, 72, 50, night, false);
		house(ctx, w - 118, vpY + 8, 90, 58, night, true);
		palm(ctx, 52, h * .7, 1.35, night);
		palm(ctx, w - 48, h * .66, 1.15, night);
	} else if (cam.scene === "lot") {
		ctx.fillStyle = night ? "#252c34" : "#5c646c";
		ctx.fillRect(0, h * .44, w, h * .56);
		ctx.strokeStyle = night ? "rgba(230,230,230,0.28)" : "rgba(255,255,255,0.55)";
		ctx.lineWidth = 2;
		for (let i = 0; i < 6; i++) {
			const x = w * .1 + i * w * .14;
			ctx.strokeRect(x, h * .56, w * .11, h * .32);
		}
	} else if (cam.scene === "intersection") {
		house(ctx, 18, vpY - 2, 70, 50, night, false);
		house(ctx, w - 100, vpY + 2, 80, 52, night, true);
		ctx.fillStyle = night ? "#3a424c" : "#6a7380";
		ctx.fillRect(0, h * .6, w, h * .18);
		ctx.fillStyle = "#e6c84a";
		ctx.fillRect(w * .5 + 40, vpY + 6, 7, 18);
		palm(ctx, 40, h * .58, 1, night);
	} else if (cam.scene === "alley") {
		ctx.fillStyle = night ? "#243038" : "#4a5058";
		ctx.fillRect(0, 0, w * .2, h);
		ctx.fillRect(w * .8, 0, w * .2, h);
		ctx.fillStyle = night ? "#2c241c" : "#6a5a4a";
		ctx.fillRect(10, h * .56, 42, 32);
		ctx.fillRect(w - 56, h * .6, 38, 28);
	} else {
		house(ctx, 28, vpY + 10, 100, 64, night, true);
		house(ctx, w - 136, vpY + 16, 108, 68, night, true);
		palm(ctx, w * .16, h * .72, 1.45, night);
		palm(ctx, w * .84, h * .7, 1.3, night);
		palm(ctx, w * .7, h * .56, .9, night);
	}
	const roadW = cam.scene === "alley" ? w * .46 : w * .82;
	ctx.fillStyle = night ? "#3c4652" : "#6a727c";
	ctx.beginPath();
	ctx.moveTo(vpX - 14, vpY);
	ctx.lineTo(vpX + 14, vpY);
	ctx.lineTo((w + roadW) / 2, h + 6);
	ctx.lineTo((w - roadW) / 2, h + 6);
	ctx.closePath();
	ctx.fill();
	if (night) {
		const sheen = ctx.createLinearGradient(0, vpY, 0, h);
		sheen.addColorStop(0, "rgba(140, 170, 200, 0.08)");
		sheen.addColorStop(1, "rgba(200, 220, 240, 0.12)");
		ctx.fillStyle = sheen;
		ctx.fill();
	}
	ctx.save();
	ctx.strokeStyle = night ? "rgba(232, 210, 90, 0.75)" : "rgba(240, 230, 140, 0.95)";
	ctx.setLineDash([h * .04, h * .045]);
	ctx.lineWidth = 4;
	ctx.beginPath();
	ctx.moveTo(vpX, vpY + 10);
	ctx.lineTo(vpX, h);
	ctx.stroke();
	ctx.restore();
	ctx.strokeStyle = night ? "rgba(220, 230, 240, 0.4)" : "rgba(245, 245, 245, 0.8)";
	ctx.lineWidth = 3;
	ctx.beginPath();
	ctx.moveTo(vpX - 10, vpY);
	ctx.lineTo((w - roadW) / 2 + 14, h);
	ctx.moveTo(vpX + 10, vpY);
	ctx.lineTo((w + roadW) / 2 - 14, h);
	ctx.stroke();
	if (night) {
		lamp(ctx, w * .16, h * .72, 96, true);
		lamp(ctx, w * .84, h * .76, 90, true);
	}
	for (const p of sim.people) {
		const t = Math.min(1, Math.max(0, p.t));
		const y = lerp(vpY + 36, h * .84, t * t);
		const scale = .7 + t * 1.2;
		drawPerson(ctx, p, p.side === 0 ? lerp(w * .16, w * .07, t) : lerp(w * .84, w * .93, t), y, scale, night);
	}
	const sorted = [...sim.vehicles].sort((a, b) => a.t - b.t);
	for (const v of sorted) {
		if (v.t < .02 || v.t > 1.02) continue;
		const { x, y, scale } = projectVehicle(v.t, v.lane, v.dir, w, h);
		drawVehicle(ctx, v, x, y, scale, night, opts.showPlates);
	}
	const vig = ctx.createRadialGradient(w / 2, h / 2, h * .25, w / 2, h / 2, h * .82);
	vig.addColorStop(0, "rgba(0,0,0,0)");
	vig.addColorStop(1, night ? "rgba(0,0,0,0.38)" : "rgba(0,0,0,0.18)");
	ctx.fillStyle = vig;
	ctx.fillRect(0, 0, w, h);
	ctx.fillStyle = "rgba(180, 200, 190, 0.03)";
	for (let y = 0; y < h; y += 3) ctx.fillRect(0, y, w, 1);
	if (opts.showBoxes) for (const d of detections) {
		const dx = d.x * w;
		const dy = d.y * h;
		const dw = d.w * w;
		const dh = d.h * h;
		ctx.strokeStyle = d.hot ? "#e07a6a" : d.kind === "person" ? "#d7dde4" : "#5ee0c8";
		ctx.lineWidth = 2;
		ctx.strokeRect(dx, dy, dw, dh);
		const tag = d.plate ?? d.label;
		ctx.font = "700 11px IBM Plex Mono, ui-monospace, monospace";
		const tw = ctx.measureText(tag).width + 12;
		ctx.fillStyle = d.hot ? "#e07a6a" : d.kind === "person" ? "#2a3038" : "#5ee0c8";
		ctx.fillRect(dx, dy - 18, tw, 18);
		ctx.fillStyle = d.hot || d.kind !== "person" ? "#0b1210" : "#e8edf2";
		ctx.textBaseline = "middle";
		ctx.textAlign = "left";
		ctx.fillText(tag, dx + 6, dy - 8);
	}
	ctx.fillStyle = "rgba(8,10,12,0.62)";
	ctx.fillRect(10, 10, 168, 40);
	ctx.fillStyle = "#e07a6a";
	ctx.beginPath();
	ctx.arc(24, 22, 5, 0, Math.PI * 2);
	ctx.fill();
	ctx.fillStyle = "#e8edf2";
	ctx.font = "700 11px Outfit, sans-serif";
	ctx.textAlign = "left";
	ctx.textBaseline = "alphabetic";
	ctx.fillText("REC", 34, 26);
	ctx.fillStyle = "#b4bec8";
	ctx.font = "500 10px IBM Plex Mono, ui-monospace, monospace";
	ctx.fillText(cam.name.toUpperCase(), 18, 42);
	const ts = new Date(opts.now);
	const clock = ts.toLocaleTimeString("en-US", { hour12: false }) + "." + String(ts.getMilliseconds()).padStart(3, "0").slice(0, 2);
	ctx.textAlign = "right";
	ctx.fillStyle = "#e8edf2";
	ctx.font = "500 12px IBM Plex Mono, ui-monospace, monospace";
	ctx.fillText(clock, w - 14, 24);
	ctx.fillStyle = "#b4bec8";
	ctx.font = "500 10px IBM Plex Mono, ui-monospace, monospace";
	ctx.fillText(cam.location.toUpperCase(), w - 14, 40);
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var identifyFrame = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("aba76947e97dc49bb5118d9cab09686b656103d1a7ce2db82efe0a719ac10b44"));
function CameraTile({ camera, compact, onExpand }) {
	const live = camera.online;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: cn("group relative flex min-h-0 flex-col overflow-hidden rounded-md border border-border bg-card", camera.kind === "demo" && "ring-0"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative aspect-video w-full bg-background",
			children: [
				camera.kind === "demo" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoFeed, { camera }),
				camera.kind === "usb" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UsbFeed, { camera }),
				(camera.kind === "ip-snapshot" || camera.kind === "ip-mjpeg" || camera.kind === "ip-hls") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IpFeed, { camera }),
				!live && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background/80 text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "size-6" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs",
						children: "Offline"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-background/80 to-transparent p-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium tracking-tight text-foreground",
						children: camera.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-muted-foreground",
						children: camera.location
					})] }), live && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: "live",
						children: "Live"
					})]
				}),
				onExpand && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "icon-sm",
					variant: "ghost",
					className: "absolute top-2 right-2 bg-background/40 opacity-0 transition-opacity duration-150 group-hover:opacity-100",
					onClick: onExpand,
					"aria-label": `Expand ${camera.name}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Expand, {})
				})
			]
		}), !compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TileMeta, { camera })]
	});
}
function TileMeta({ camera }) {
	const last = useRaven((s) => s.reads.find((r) => r.cameraId === camera.id));
	if (!last) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between border-t border-border px-2.5 py-2 text-[11px] text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Awaiting read" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-mono uppercase",
			children: camera.kind
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-2 border-t border-border px-2.5 py-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-w-0 items-center gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "size-2.5 shrink-0 rounded-full",
					style: { background: last.color },
					"aria-hidden": true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-xs font-medium tracking-wide",
					children: formatPlate(last.plate)
				}),
				last.hot && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: "hot",
					children: "Hot"
				}),
				last.known && !last.hot && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: "known",
					children: "Known"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "truncate text-[11px] text-muted-foreground",
			children: last.make
		})]
	});
}
function DemoFeed({ camera }) {
	const canvasRef = (0, import_react.useRef)(null);
	const showBoxes = useRaven((s) => s.settings.showBoxes);
	const showPlates = useRaven((s) => s.settings.showPlates);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		let lastSnap = 0;
		return subscribeSim(() => {
			const sim = getOrCreateSim(camera);
			const dets = detectionsFor(camera, showBoxes);
			renderScene(ctx, canvas.width, canvas.height, camera, sim, dets, {
				showBoxes,
				showPlates,
				now: Date.now()
			});
			const now = performance.now();
			if (now - lastSnap > 1800) {
				lastSnap = now;
				const latest = useRaven.getState().reads.find((r) => r.cameraId === camera.id);
				if (latest && !latest.snapshot) attachSnapshotToLatest(camera.id, canvas.toDataURL("image/jpeg", .5));
			}
		});
	}, [
		camera,
		showBoxes,
		showPlates
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref: canvasRef,
		width: 960,
		height: 540,
		className: "h-full w-full object-cover"
	});
}
function UsbFeed({ camera }) {
	const videoRef = (0, import_react.useRef)(null);
	const overlayRef = (0, import_react.useRef)(null);
	const tracker = (0, import_react.useRef)(new MotionTracker());
	const [error, setError] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [hits, setHits] = (0, import_react.useState)([]);
	const showBoxes = useRaven((s) => s.settings.showBoxes);
	(0, import_react.useEffect)(() => {
		const video = videoRef.current;
		if (!video) return;
		let stream = null;
		let timer = 0;
		let stopped = false;
		async function start() {
			try {
				stream = await navigator.mediaDevices.getUserMedia({
					audio: false,
					video: camera.deviceId ? {
						deviceId: { exact: camera.deviceId },
						width: { ideal: 1280 }
					} : {
						facingMode: "environment",
						width: { ideal: 1280 }
					}
				});
				if (stopped) {
					stream.getTracks().forEach((t) => t.stop());
					return;
				}
				video.srcObject = stream;
				await video.play();
				const loop = () => {
					const v = videoRef.current;
					const o = overlayRef.current;
					if (!v || !o || v.readyState < 2) return;
					o.width = v.clientWidth || 640;
					o.height = v.clientHeight || 360;
					const dets = tracker.current.process(v, v.videoWidth, v.videoHeight);
					setHits(dets);
					const ctx = o.getContext("2d");
					if (!ctx) return;
					ctx.clearRect(0, 0, o.width, o.height);
					if (!showBoxes) return;
					ctx.strokeStyle = "#5ee0c8";
					ctx.lineWidth = 1.5;
					ctx.font = "600 10px IBM Plex Mono, monospace";
					for (const d of dets) {
						const x = d.x * o.width;
						const y = d.y * o.height;
						const w = d.w * o.width;
						const h = d.h * o.height;
						ctx.strokeRect(x, y, w, h);
						ctx.fillStyle = "#5ee0c8";
						ctx.fillRect(x, y - 14, ctx.measureText(d.label).width + 8, 14);
						ctx.fillStyle = "#07211c";
						ctx.fillText(d.label, x + 4, y - 4);
					}
				};
				timer = window.setInterval(loop, 120);
			} catch {
				setError("Camera permission denied or device unavailable");
			}
		}
		start();
		return () => {
			stopped = true;
			window.clearInterval(timer);
			stream?.getTracks().forEach((t) => t.stop());
		};
	}, [camera.deviceId, showBoxes]);
	async function identify() {
		const v = videoRef.current;
		if (!v || v.readyState < 2) return;
		setBusy(true);
		try {
			const c = document.createElement("canvas");
			const w = 640;
			c.width = w;
			c.height = Math.round(w * v.videoHeight / Math.max(1, v.videoWidth));
			c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
			const res = await identifyFrame({ data: { imageDataUrl: c.toDataURL("image/jpeg", .7) } });
			if (res.ok) {
				setHits(res.detections.map((d, i) => ({
					id: `ai-${i}`,
					x: .2,
					y: .3 + i * .12,
					w: .4,
					h: .2,
					label: d.plate ?? d.make ?? d.type,
					plate: d.plate ?? void 0,
					kind: d.type,
					confidence: d.confidence
				})));
				for (const d of res.detections) {
					if (!d.plate) continue;
					const look = useRaven.getState().lookupPlate(d.plate);
					useRaven.getState().pushRead({
						id: `rd-usb-${Date.now()}`,
						cameraId: camera.id,
						cameraName: camera.name,
						ts: Date.now(),
						plate: d.plate,
						plateConf: d.confidence,
						color: "#8b939c",
						colorName: d.color ?? "Unknown",
						make: d.make ?? "Unknown",
						vehicleType: "sedan",
						direction: "unknown",
						snapshot: c.toDataURL("image/jpeg", .5),
						hot: Boolean(look.hot),
						known: Boolean(look.known)
					});
				}
			}
		} finally {
			setBusy(false);
		}
	}
	if (error) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col items-center justify-center gap-2 p-4 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Usb, { className: "size-6 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted-foreground",
			children: error
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
			ref: videoRef,
			className: "h-full w-full object-cover",
			playsInline: true,
			muted: true
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
			ref: overlayRef,
			className: "pointer-events-none absolute inset-0 h-full w-full"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			size: "sm",
			variant: "secondary",
			className: "absolute bottom-10 left-2 z-10",
			onClick: () => void identify(),
			disabled: busy,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScanSearch, {}), busy ? "Scanning" : "Identify"]
		}),
		hits[0]?.plate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute top-2 left-2 rounded-xs bg-detect px-2 py-1 font-mono text-xs text-detect-fg",
			children: formatPlate(hits[0].plate)
		})
	] });
}
function IpFeed({ camera }) {
	const videoRef = (0, import_react.useRef)(null);
	const [failed, setFailed] = (0, import_react.useState)(false);
	const url = camera.url ?? "";
	(0, import_react.useEffect)(() => {
		if (camera.kind !== "ip-hls" || !url) return;
		const video = videoRef.current;
		if (!video) return;
		if (video.canPlayType("application/vnd.apple.mpegurl")) {
			video.src = url;
			return;
		}
		let destroyed = false;
		let hls = null;
		import("../_libs/hls.js.mjs").then((n) => n.t).then(({ default: Hls }) => {
			if (destroyed || !Hls.isSupported()) return;
			const instance = new Hls({
				enableWorker: false,
				maxBufferLength: 4
			});
			instance.loadSource(url);
			instance.attachMedia(video);
			instance.on(Hls.Events.ERROR, () => setFailed(true));
			hls = instance;
		});
		return () => {
			destroyed = true;
			hls?.destroy();
		};
	}, [camera.kind, url]);
	if (!url) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex h-full items-center justify-center text-xs text-muted-foreground",
		children: "No stream URL"
	});
	if (failed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex h-full items-center justify-center p-4 text-center text-xs text-muted-foreground",
		children: "Stream unreachable. Use an HLS, MJPEG, or snapshot URL the browser can load."
	});
	if (camera.kind === "ip-hls") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
		ref: videoRef,
		className: "h-full w-full object-cover",
		muted: true,
		autoPlay: true,
		playsInline: true,
		onError: () => setFailed(true)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IpJpeg, {
		url,
		kind: camera.kind
	});
}
function IpJpeg({ url, kind }) {
	const [src, setSrc] = (0, import_react.useState)(url);
	(0, import_react.useEffect)(() => {
		if (kind !== "ip-snapshot") {
			setSrc(url);
			return;
		}
		const tick = () => setSrc(`${url}${url.includes("?") ? "&" : "?"}_=${Date.now()}`);
		tick();
		const id = window.setInterval(tick, 400);
		return () => window.clearInterval(id);
	}, [url, kind]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src,
		alt: "",
		className: "h-full w-full object-cover",
		onError: (e) => {
			e.currentTarget.style.opacity = "0.3";
		}
	});
}
//#endregion
export { CameraTile as n, AddCameraDialog as t };
