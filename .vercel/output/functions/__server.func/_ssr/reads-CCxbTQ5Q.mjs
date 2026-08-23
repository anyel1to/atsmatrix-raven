import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { c as Search } from "../_libs/lucide-react.mjs";
import { c as normalizePlate, s as formatPlate, u as useRaven } from "./router-BySsMsF-.mjs";
import { n as Input, t as Badge } from "./input-DAZLsfZa.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, t as Dialog } from "./dialog-DycAPcS3.mjs";
import { n as timeStamp, t as timeAgo } from "./format-CvTme8g5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reads-CCxbTQ5Q.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ReadsPage() {
	const reads = useRaven((s) => s.reads);
	const cameras = useRaven((s) => s.cameras);
	const [q, setQ] = (0, import_react.useState)("");
	const [cam, setCam] = (0, import_react.useState)("all");
	const [tag, setTag] = (0, import_react.useState)("all");
	const [active, setActive] = (0, import_react.useState)(null);
	const filtered = (0, import_react.useMemo)(() => {
		const nq = normalizePlate(q);
		return reads.filter((r) => {
			if (cam !== "all" && r.cameraId !== cam) return false;
			if (tag === "hot" && !r.hot) return false;
			if (tag === "known" && !r.known) return false;
			if (tag === "unknown" && (r.known || r.hot)) return false;
			if (nq && !normalizePlate(r.plate).includes(nq) && !r.make.toLowerCase().includes(q.toLowerCase()) && !r.colorName.toLowerCase().includes(q.toLowerCase())) return false;
			return true;
		});
	}, [
		reads,
		q,
		cam,
		tag
	]);
	const selectCls = "h-10 rounded-sm border border-input bg-secondary px-3 text-sm";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-5xl flex-col gap-4 p-4 lg:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-[0.18em] text-muted-foreground uppercase",
				children: "Vehicle search"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-semibold tracking-tight",
				children: "Reads"
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2 sm:flex-row",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							className: "pl-9",
							placeholder: "Plate, make, or color",
							value: q,
							onChange: (e) => setQ(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: selectCls,
						value: cam,
						onChange: (e) => setCam(e.target.value),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "all",
							children: "All cameras"
						}), cameras.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: c.id,
							children: c.name
						}, c.id))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: selectCls,
						value: tag,
						onChange: (e) => setTag(e.target.value),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "All tags"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "hot",
								children: "Hotlist"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "known",
								children: "Known"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "unknown",
								children: "Unknown"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs text-muted-foreground",
				children: [
					filtered.length,
					" of ",
					reads.length,
					" reads"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "flex flex-col overflow-hidden rounded-md border border-border bg-card",
				children: [filtered.slice(0, 80).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setActive(r),
					className: "flex w-full items-center gap-3 border-b border-border px-3 py-3 text-left last:border-0 hover:bg-secondary/50",
					children: [
						r.snapshot ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: r.snapshot,
							alt: "",
							className: "size-12 rounded-xs object-cover"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "size-12 rounded-xs",
							style: { background: r.color }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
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
								className: "truncate text-xs text-muted-foreground",
								children: [
									r.colorName,
									" ",
									r.make,
									" · ",
									r.cameraName,
									" · ",
									r.direction
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
							className: "hidden shrink-0 text-xs text-muted-foreground sm:block",
							children: timeStamp(r.ts)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
							className: "shrink-0 text-xs text-muted-foreground sm:hidden",
							children: timeAgo(r.ts)
						})
					]
				}) }, r.id)), filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "px-4 py-10 text-center text-sm text-muted-foreground",
					children: "No matching reads."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: Boolean(active),
				onOpenChange: () => setActive(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "font-mono tracking-wide",
					children: active ? formatPlate(active.plate) : ""
				}) }), active && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3",
					children: [active.snapshot && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: active.snapshot,
						alt: "",
						className: "w-full rounded-sm object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "grid grid-cols-2 gap-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted-foreground",
								children: "Vehicle"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: [
								active.colorName,
								" ",
								active.make
							] })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted-foreground",
								children: "Camera"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: active.cameraName })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted-foreground",
								children: "Direction"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "capitalize",
								children: active.direction
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-xs text-muted-foreground",
								children: "Confidence"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
								className: "font-mono",
								children: [Math.round(active.plateConf * 100), "%"]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-xs text-muted-foreground",
									children: "Captured"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: timeStamp(active.ts) })]
							})
						]
					})]
				})] })
			})
		]
	});
}
//#endregion
export { ReadsPage as component };
