import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/identify-BtA9SRFe.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var identifyFrame_createServerFn_handler = createServerRpc({
	id: "aba76947e97dc49bb5118d9cab09686b656103d1a7ce2db82efe0a719ac10b44",
	name: "identifyFrame",
	filename: "src/lib/identify.ts"
}, (opts) => identifyFrame.__executeServer(opts));
var identifyFrame = createServerFn({ method: "POST" }).validator((input) => input).handler(identifyFrame_createServerFn_handler, async ({ data }) => {
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		error: "AI is not available"
	};
	if (!data.imageDataUrl.startsWith("data:image/") || data.imageDataUrl.length > 9e5) return {
		ok: false,
		error: "Frame is too large or invalid"
	};
	const res = await fetch("https://api.x.ai/v1/chat/completions", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${apiKey}`
		},
		body: JSON.stringify({
			model: "grok-4.5",
			max_tokens: 280,
			temperature: 0,
			messages: [{
				role: "user",
				content: [{
					type: "text",
					text: `You are an ALPR camera. Analyze this frame. Return JSON only, no markdown:
{"detections":[{"type":"vehicle"|"person","plate":string|null,"make":string|null,"color":string|null,"vehicleType":string|null,"confidence":number}]}
Plates should be the raw characters with no spaces. If nothing is visible, return {"detections":[]}.`
				}, {
					type: "image_url",
					image_url: { url: data.imageDataUrl }
				}]
			}]
		})
	});
	if (!res.ok) return {
		ok: false,
		error: `Identify failed (${res.status})`
	};
	const jsonMatch = ((await res.json()).choices[0]?.message.content ?? "").match(/\{[\s\S]*\}/);
	if (!jsonMatch) return {
		ok: true,
		detections: []
	};
	try {
		return {
			ok: true,
			detections: JSON.parse(jsonMatch[0]).detections ?? []
		};
	} catch {
		return {
			ok: true,
			detections: []
		};
	}
});
//#endregion
export { identifyFrame_createServerFn_handler };
