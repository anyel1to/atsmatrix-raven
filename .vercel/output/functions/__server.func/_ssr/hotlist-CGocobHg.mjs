import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { c as normalizePlate, s as formatPlate, u as useRaven } from "./router-BySsMsF-.mjs";
import { n as Label, r as Switch, t as Button } from "./router-BySsMsF-2.mjs";
import { n as Input, t as Badge } from "./input-DAZLsfZa.mjs";
import { t as HotAlert } from "./hot-alert-B1a0YOPF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hotlist-CGocobHg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function HotlistPage() {
	const hotlist = useRaven((s) => s.hotlist);
	const known = useRaven((s) => s.knownPlates);
	const alerts = useRaven((s) => s.alerts);
	const addHotlist = useRaven((s) => s.addHotlist);
	const toggleHotlist = useRaven((s) => s.toggleHotlist);
	const removeHotlist = useRaven((s) => s.removeHotlist);
	const addKnown = useRaven((s) => s.addKnown);
	const removeKnown = useRaven((s) => s.removeKnown);
	const ackAll = useRaven((s) => s.ackAll);
	const [plate, setPlate] = (0, import_react.useState)("");
	const [reason, setReason] = (0, import_react.useState)("");
	const [severity, setSeverity] = (0, import_react.useState)("custom");
	const [kPlate, setKPlate] = (0, import_react.useState)("");
	const [kLabel, setKLabel] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-5xl flex-col gap-4 p-4 lg:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-[0.18em] text-muted-foreground uppercase",
					children: "Watchlists"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-semibold tracking-tight",
					children: "Hotlist"
				})] }), alerts.some((a) => !a.acked) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					size: "sm",
					variant: "secondary",
					onClick: ackAll,
					children: "Ack all"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HotAlert, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-md border border-border bg-card p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-3 text-sm font-medium",
							children: "Add plate"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "flex flex-col gap-2",
							onSubmit: (e) => {
								e.preventDefault();
								if (!normalizePlate(plate)) return;
								addHotlist({
									id: `hl-${Date.now()}`,
									plate: normalizePlate(plate),
									reason: reason.trim() || "Custom watch",
									severity,
									addedAt: Date.now(),
									active: true
								});
								setPlate("");
								setReason("");
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "hl-plate",
									children: "Plate"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "hl-plate",
									value: plate,
									onChange: (e) => setPlate(e.target.value.toUpperCase()),
									placeholder: "ABC1234",
									className: "font-mono"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "hl-reason",
									children: "Reason"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "hl-reason",
									value: reason,
									onChange: (e) => setReason(e.target.value),
									placeholder: "Stolen, BOLO, trespass…"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									className: "h-10 rounded-sm border border-input bg-secondary px-3 text-sm",
									value: severity,
									onChange: (e) => setSeverity(e.target.value),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "stolen",
											children: "Stolen"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "bolo",
											children: "BOLO"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "missing",
											children: "Missing person"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "custom",
											children: "Custom"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									className: "mt-1",
									children: "Watch plate"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 flex flex-col gap-2",
							children: hotlist.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center gap-3 rounded-sm border border-border px-3 py-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono text-sm",
												children: formatPlate(h.plate)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												variant: "hot",
												children: h.severity
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate text-xs text-muted-foreground",
											children: h.reason
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										checked: h.active,
										onCheckedChange: () => toggleHotlist(h.id)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "ghost",
										onClick: () => removeHotlist(h.id),
										children: "Remove"
									})
								]
							}, h.id))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-md border border-border bg-card p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-3 text-sm font-medium",
							children: "Known residents"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "flex flex-col gap-2",
							onSubmit: (e) => {
								e.preventDefault();
								if (!normalizePlate(kPlate)) return;
								addKnown({
									id: `kn-${Date.now()}`,
									plate: normalizePlate(kPlate),
									label: kLabel.trim() || "Resident"
								});
								setKPlate("");
								setKLabel("");
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "kn-plate",
									children: "Plate"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "kn-plate",
									value: kPlate,
									onChange: (e) => setKPlate(e.target.value.toUpperCase()),
									className: "font-mono",
									placeholder: "MIA4ELM"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "kn-label",
									children: "Label"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "kn-label",
									value: kLabel,
									onChange: (e) => setKLabel(e.target.value),
									placeholder: "Elena — 214 Palmetto"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									variant: "secondary",
									className: "mt-1",
									children: "Add known"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 flex flex-col gap-2",
							children: known.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center justify-between gap-3 rounded-sm border border-border px-3 py-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-sm",
									children: formatPlate(k.plate)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: k.label
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									onClick: () => removeKnown(k.id),
									children: "Remove"
								})]
							}, k.id))
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-md border border-border bg-card p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mb-3 text-sm font-medium",
					children: "Recent alerts"
				}), alerts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "No hot hits this session. Watched plates trigger here the moment they pass a camera."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-col",
					children: alerts.slice(0, 20).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between gap-3 border-b border-border py-2 last:border-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-sm",
							children: formatPlate(a.plate)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								a.reason,
								" · ",
								a.cameraName
							]
						})] }), a.acked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: "Acked" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "hot",
							children: "New"
						})]
					}, a.id))
				})]
			})
		]
	});
}
//#endregion
export { HotlistPage as component };
