import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { s as ShieldAlert } from "../_libs/lucide-react.mjs";
import { s as formatPlate, u as useRaven } from "./router-BySsMsF-.mjs";
import { t as Button } from "./router-BySsMsF-2.mjs";
import { t as Badge } from "./input-DAZLsfZa.mjs";
import { n as playHotPing } from "./motion-B1jFhnmk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hot-alert-B1a0YOPF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function HotAlert() {
	const alert = useRaven((s) => s.alerts.find((a) => !a.acked));
	const audio = useRaven((s) => s.settings.audioAlerts);
	const ackAlert = useRaven((s) => s.ackAlert);
	const lastId = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!alert || alert.id === lastId.current) return;
		lastId.current = alert.id;
		if (audio) playHotPing();
	}, [alert, audio]);
	if (!alert) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "alert",
		className: "flex flex-col gap-3 rounded-md border border-hot/40 bg-hot/10 p-3 sm:flex-row sm:items-center sm:justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "mt-0.5 size-5 shrink-0 text-hot" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-lg font-semibold tracking-wide",
						children: formatPlate(alert.plate)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: "hot",
						children: alert.severity
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-foreground",
					children: alert.reason
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: alert.cameraName
				})
			] })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "secondary",
				size: "sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/reads",
					children: "Open read"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "sm",
				onClick: () => ackAlert(alert.id),
				children: "Acknowledge"
			})]
		})]
	});
}
//#endregion
export { HotAlert as t };
