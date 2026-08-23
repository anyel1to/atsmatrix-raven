import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as Trash2, u as Plus } from "../_libs/lucide-react.mjs";
import { u as useRaven } from "./router-BySsMsF-.mjs";
import { r as Switch, t as Button } from "./router-BySsMsF-2.mjs";
import { t as Badge } from "./input-DAZLsfZa.mjs";
import { n as CameraTile, t as AddCameraDialog } from "./camera-tile-CuAnn7IN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cameras-FTsE3-R8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var KIND_LABEL = {
	demo: "Simulated",
	usb: "USB",
	"ip-snapshot": "IP snapshot",
	"ip-mjpeg": "IP MJPEG",
	"ip-hls": "IP HLS"
};
function CamerasPage() {
	const cameras = useRaven((s) => s.cameras);
	const updateCamera = useRaven((s) => s.updateCamera);
	const removeCamera = useRaven((s) => s.removeCamera);
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-5xl flex-col gap-4 p-4 lg:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-[0.18em] text-muted-foreground uppercase",
					children: "Sources"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-semibold tracking-tight",
					children: "Cameras"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: () => setOpen(true),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), "Connect"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-2xl text-sm text-muted-foreground",
				children: "Connect a USB webcam, an IP camera snapshot/MJPEG/HLS URL, or keep the simulated neighborhood feeds. RTSP is not playable in the browser — point at the HTTP/HLS URL your NVR already publishes."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-3",
				children: cameras.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "grid gap-3 rounded-md border border-border bg-card p-3 sm:grid-cols-[minmax(0,16rem)_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraTile, {
						camera: c,
						compact: true
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 flex-col justify-between gap-3 py-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-base font-medium",
										children: c.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: c.online ? "live" : "default",
										children: c.online ? "Online" : "Offline"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: KIND_LABEL[c.kind] ?? c.kind })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: c.location
							}),
							c.url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 truncate font-mono text-[11px] text-muted-foreground",
								children: c.url
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center gap-2 text-sm",
								children: ["Online", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
									checked: c.online,
									onCheckedChange: (v) => updateCamera(c.id, { online: v })
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "ghost",
								onClick: () => removeCamera(c.id),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {}), "Remove"]
							})]
						})]
					})]
				}, c.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddCameraDialog, {
				open,
				onOpenChange: setOpen
			})
		]
	});
}
//#endregion
export { CamerasPage as component };
