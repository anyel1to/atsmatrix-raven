import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as cn, u as useRaven } from "./router-BySsMsF-.mjs";
import { c as mapCars, t as Button, u as subscribeSim } from "./router-BySsMsF-2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/map-DGEkuFx3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STREETS = [
	{
		d: "M 80 70 H 920",
		name: "Trace Blvd",
		lx: 200,
		ly: 62
	},
	{
		d: "M 80 240 H 920",
		name: "Palm Court",
		lx: 200,
		ly: 232
	},
	{
		d: "M 80 410 H 920",
		name: "Oak Lane",
		lx: 200,
		ly: 402
	},
	{
		d: "M 80 570 H 540",
		name: "Marlin Drive",
		lx: 200,
		ly: 562
	},
	{
		d: "M 500 70 V 630",
		name: "88th Ave",
		lx: 510,
		ly: 160
	},
	{
		d: "M 220 240 V 570",
		name: "Palmetto",
		lx: 230,
		ly: 360
	},
	{
		d: "M 780 70 V 500",
		name: "Harbor Way",
		lx: 790,
		ly: 160
	}
];
var LOTS = [
	[
		110,
		100,
		80,
		52
	],
	[
		210,
		100,
		70,
		52
	],
	[
		310,
		96,
		84,
		56
	],
	[
		560,
		100,
		76,
		52
	],
	[
		660,
		104,
		80,
		50
	],
	[
		110,
		280,
		74,
		50
	],
	[
		310,
		276,
		86,
		54
	],
	[
		560,
		280,
		70,
		50
	],
	[
		640,
		276,
		90,
		56
	],
	[
		110,
		450,
		78,
		52
	],
	[
		300,
		446,
		82,
		54
	],
	[
		560,
		450,
		88,
		52
	],
	[
		110,
		600,
		90,
		48
	],
	[
		300,
		600,
		76,
		48
	]
];
function NeighborhoodMap({ selectedId, onSelect }) {
	const cameras = useRaven((s) => s.cameras);
	const [cars, setCars] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		return subscribeSim(() => setCars(mapCars()));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 1000 700",
		className: "h-full w-full",
		role: "img",
		"aria-label": "Cutler Trace camera map",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				width: "1000",
				height: "700",
				fill: "var(--color-background)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "40",
				y: "36",
				width: "920",
				height: "640",
				rx: "18",
				fill: "var(--color-card)",
				stroke: "var(--color-border)"
			}),
			LOTS.map(([x, y, w, h], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x,
				y,
				width: w,
				height: h,
				rx: "4",
				fill: "#1c242c",
				stroke: "rgba(232,237,242,0.06)"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: x + 8,
				y: y + 10,
				width: 18,
				height: "12",
				rx: "1",
				fill: "#d4a054",
				opacity: "0.55"
			})] }, i)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "820",
				y: "300",
				width: "110",
				height: "70",
				rx: "8",
				fill: "#1a2830",
				stroke: "rgba(94,224,200,0.2)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "875",
				y: "340",
				textAnchor: "middle",
				fill: "#8b959e",
				fontSize: "10",
				fontFamily: "Outfit, sans-serif",
				children: "Clubhouse"
			}),
			STREETS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: s.d,
				stroke: "#2f3944",
				strokeWidth: "26",
				fill: "none",
				strokeLinecap: "round"
			}, s.name)),
			STREETS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: s.d,
				stroke: "rgba(210,190,80,0.35)",
				strokeWidth: "1.6",
				fill: "none",
				strokeDasharray: "8 10"
			}, `${s.name}-dash`)),
			STREETS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: s.lx,
				y: s.ly,
				fill: "#6b7682",
				fontSize: "9",
				fontFamily: "Outfit, sans-serif",
				letterSpacing: "0.12em",
				children: s.name.toUpperCase()
			}, `${s.name}-label`)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "500",
				y: "58",
				textAnchor: "middle",
				fill: "#8b959e",
				fontSize: "12",
				fontFamily: "Outfit, sans-serif",
				letterSpacing: "0.28em",
				children: "CUTLER TRACE"
			}),
			cars.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: c.x * 10,
				cy: c.y * 7,
				r: c.hot ? 5.5 : 3.4,
				fill: c.hot ? "var(--color-hot)" : c.color
			}, c.id)),
			cameras.map((cam) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraPin, {
				camera: cam,
				selected: selectedId === cam.id,
				onSelect
			}, cam.id))
		]
	});
}
function CameraPin({ camera, selected, onSelect }) {
	const cx = camera.x * 10;
	const cy = camera.y * 7;
	const rad = (camera.heading - 90) * Math.PI / 180;
	const spread = camera.fov / 2 * Math.PI / 180;
	const reach = 78;
	const a1 = rad - spread;
	const a2 = rad + spread;
	const d = `M ${cx} ${cy} L ${cx + Math.cos(a1) * reach} ${cy + Math.sin(a1) * reach} A ${reach} ${reach} 0 0 1 ${cx + Math.cos(a2) * reach} ${cy + Math.sin(a2) * reach} Z`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
		className: "cursor-pointer",
		onClick: () => onSelect?.(camera.id),
		role: "button",
		tabIndex: 0,
		onKeyDown: (e) => {
			if (e.key === "Enter") onSelect?.(camera.id);
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d,
				fill: camera.online ? "rgba(94,224,200,0.16)" : "rgba(139,149,158,0.08)",
				stroke: "rgba(94,224,200,0.45)",
				strokeWidth: "1.2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx,
				cy,
				r: selected ? 9 : 7,
				fill: camera.online ? "var(--color-detect)" : "#3a4450"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx,
				cy,
				r: selected ? 14 : 12,
				fill: "none",
				stroke: selected ? "var(--color-foreground)" : "rgba(232,237,242,0.28)",
				strokeWidth: "1.2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: cx,
				y: cy + 24,
				textAnchor: "middle",
				fill: "var(--color-foreground)",
				fontSize: "11",
				fontFamily: "Outfit, sans-serif",
				children: camera.name
			})
		]
	});
}
function MapLegend() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap gap-4 text-[11px] text-muted-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-detect" }), " Camera"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-foreground" }), " Vehicle"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-hot" }), " Hotlist"]
			})
		]
	});
}
function CameraList({ selectedId, onSelect }) {
	const cameras = useRaven((s) => s.cameras);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
		className: "flex flex-col gap-1",
		children: [cameras.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => onSelect(c.id),
			className: cn("flex w-full items-center justify-between rounded-sm px-3 py-2 text-left text-sm transition-colors duration-150", selectedId === c.id ? "bg-secondary" : "hover:bg-secondary/60"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: c.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-1.5 rounded-full", c.online ? "bg-detect" : "bg-muted-foreground") })]
		}) }, c.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
			className: "pt-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "px-3 text-xs text-muted-foreground hover:text-foreground",
				children: "Open live wall"
			})
		})]
	});
}
function MapPage() {
	const cameras = useRaven((s) => s.cameras);
	const [selected, setSelected] = (0, import_react.useState)(cameras[0]?.id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex h-full max-w-[1400px] flex-col gap-4 p-4 lg:p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-[0.18em] text-muted-foreground uppercase",
				children: "Site"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-semibold tracking-tight",
				children: "Neighborhood map"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapLegend, {})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid min-h-0 flex-1 gap-4 lg:grid-cols-[1fr_16rem]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-h-[420px] overflow-hidden rounded-md border border-border bg-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeighborhoodMap, {
					selectedId: selected,
					onSelect: setSelected
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "rounded-md border border-border bg-card p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mb-2 px-3 text-sm font-medium",
						children: "Cameras"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraList, {
						selectedId: selected,
						onSelect: setSelected
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "secondary",
						className: "mt-4 w-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							children: "Watch live"
						})
					})
				]
			})]
		})]
	});
}
//#endregion
export { MapPage as component };
