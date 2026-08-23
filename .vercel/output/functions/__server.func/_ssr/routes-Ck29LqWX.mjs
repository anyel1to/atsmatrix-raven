import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { u as Plus } from "../_libs/lucide-react.mjs";
import { s as formatPlate, u as useRaven } from "./router-BySsMsF-.mjs";
import { t as Button } from "./router-BySsMsF-2.mjs";
import { t as Badge } from "./input-DAZLsfZa.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, t as Dialog } from "./dialog-DycAPcS3.mjs";
import { n as CameraTile, t as AddCameraDialog } from "./camera-tile-CuAnn7IN.mjs";
import { t as HotAlert } from "./hot-alert-B1a0YOPF.mjs";
import { t as timeAgo } from "./format-CvTme8g5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Ck29LqWX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LiveWall() {
	const cameras = useRaven((s) => s.cameras);
	const reads = useRaven((s) => s.reads);
	const [addOpen, setAddOpen] = (0, import_react.useState)(false);
	const [focus, setFocus] = (0, import_react.useState)(null);
	const [layout, setLayout] = (0, import_react.useState)("auto");
	const grid = (0, import_react.useMemo)(() => {
		if (layout === "one" && cameras[0]) return "grid-cols-1";
		if (cameras.length <= 1) return "grid-cols-1";
		return "grid-cols-1 sm:grid-cols-2";
	}, [cameras.length, layout]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-[1600px] flex-col gap-4 p-4 lg:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-[0.18em] text-muted-foreground uppercase",
					children: "Live wall"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-semibold tracking-tight",
					children: "Cutler Trace"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: layout === "auto" ? "secondary" : "ghost",
							onClick: () => setLayout("auto"),
							children: "Grid"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: layout === "one" ? "secondary" : "ghost",
							onClick: () => setLayout("one"),
							children: "Focus"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							onClick: () => setAddOpen(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), "Add camera"]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HotAlert, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid items-start gap-4 lg:grid-cols-[1fr_20rem]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `grid gap-3 ${grid}`,
					children: (layout === "one" ? cameras.slice(0, 1) : cameras).map((cam) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraTile, {
						camera: cam,
						onExpand: () => setFocus(cam)
					}, cam.id))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "rounded-md border border-border bg-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-border px-3 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-sm font-medium",
							children: "Live reads"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-[11px] text-muted-foreground",
							children: reads.length
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "max-h-[70vh] overflow-auto",
						children: reads.slice(0, 14).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-3 border-b border-border px-3 py-2.5 last:border-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "size-2.5 shrink-0 rounded-full",
									style: { background: r.color }
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-mono text-sm font-medium",
												children: formatPlate(r.plate)
											}),
											r.hot && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												variant: "hot",
												children: "Hot"
											}),
											r.known && !r.hot && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												variant: "known",
												children: "Known"
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "truncate text-[11px] text-muted-foreground",
										children: [
											r.make,
											" · ",
											r.cameraName
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
									className: "shrink-0 text-[11px] text-muted-foreground",
									children: timeAgo(r.ts)
								})
							]
						}, r.id))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddCameraDialog, {
				open: addOpen,
				onOpenChange: setAddOpen
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: Boolean(focus),
				onOpenChange: () => setFocus(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "max-w-3xl p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, {
						className: "px-2 pt-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: focus?.name })
					}), focus && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraTile, {
						camera: focus,
						compact: true
					})]
				})
			})
		]
	});
}
//#endregion
export { LiveWall as component };
