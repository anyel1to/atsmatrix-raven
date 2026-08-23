import { createServerFn } from "@tanstack/react-start";

export type IdentifyHit = {
  type: "vehicle" | "person";
  plate: string | null;
  make: string | null;
  color: string | null;
  vehicleType: string | null;
  confidence: number;
};

export const identifyFrame = createServerFn({ method: "POST" })
  .validator((input: { imageDataUrl: string }) => input)
  .handler(async ({ data }) => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false as const, error: "AI is not available" };
    if (!data.imageDataUrl.startsWith("data:image/") || data.imageDataUrl.length > 900_000) {
      return { ok: false as const, error: "Frame is too large or invalid" };
    }

    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4.5",
        max_tokens: 280,
        temperature: 0,
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: `You are an ALPR camera. Analyze this frame. Return JSON only, no markdown:
{"detections":[{"type":"vehicle"|"person","plate":string|null,"make":string|null,"color":string|null,"vehicleType":string|null,"confidence":number}]}
Plates should be the raw characters with no spaces. If nothing is visible, return {"detections":[]}.`,
              },
              { type: "image_url", image_url: { url: data.imageDataUrl } },
            ],
          },
        ],
      }),
    });

    if (!res.ok) {
      return { ok: false as const, error: `Identify failed (${res.status})` };
    }
    const body = (await res.json()) as {
      choices: { message: { content: string } }[];
    };
    const text = body.choices[0]?.message.content ?? "";
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return { ok: true as const, detections: [] as IdentifyHit[] };
    try {
      const parsed = JSON.parse(jsonMatch[0]) as { detections?: IdentifyHit[] };
      return { ok: true as const, detections: parsed.detections ?? [] };
    } catch {
      return { ok: true as const, detections: [] as IdentifyHit[] };
    }
  });
