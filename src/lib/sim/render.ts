import type { Camera as Cam, Detection, SimPerson as P, SimVehicle as V } from "../types";
import type { CameraSim as Sim } from "./engine";

type Scene = Cam["scene"];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function nightOf(scene: Scene) {
  return scene === "gate" || scene === "lot" || scene === "alley" || scene === "drive";
}

export function projectVehicle(
  t: number,
  lane: number,
  dir: 1 | -1,
  w: number,
  h: number,
) {
  const p = Math.min(1, Math.max(0, t));
  const depth = p * p;
  const vpY = h * 0.36;
  const vpX = w * 0.5;
  const scale = 0.28 + depth * 1.45;
  const y = lerp(vpY + 16, h * 0.9, depth);
  const half = lerp(14, w * 0.36, depth);
  const laneSign = lane === 0 ? -1 : 1;
  const x = vpX + laneSign * half * 0.42 * (dir === 1 ? 1 : -1);
  return { x, y, scale, depth, vpX, vpY };
}

export function vehicleBox(v: V, w: number, h: number) {
  const { x, y, scale } = projectVehicle(v.t, v.lane, v.dir, w, h);
  const bw = (v.type === "motorcycle" ? 36 : v.type === "bus" ? 110 : v.type === "truck" ? 92 : 74) * scale;
  const bh = (v.type === "motorcycle" ? 24 : v.type === "bus" ? 48 : v.type === "suv" || v.type === "van" || v.type === "truck" ? 36 : 28) * scale;
  return { x: (x - bw / 2) / w, y: (y - bh - 10 * scale) / h, w: bw / w, h: (bh + 14 * scale) / h };
}

function lift(hex: string) {
  const n = hex.replace("#", "");
  const r = Math.min(255, parseInt(n.slice(0, 2), 16) + 48);
  const g = Math.min(255, parseInt(n.slice(2, 4), 16) + 44);
  const b = Math.min(255, parseInt(n.slice(4, 6), 16) + 40);
  return `rgb(${r},${g},${b})`;
}

function palm(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, night: boolean) {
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
    const a = -Math.PI / 2 + (i - 3.5) * 0.38;
    ctx.beginPath();
    ctx.moveTo(0, -68);
    ctx.quadraticCurveTo(Math.cos(a) * 30, -78 + Math.sin(a) * 10, Math.cos(a) * 44, -68 + Math.sin(a) * 36);
    ctx.stroke();
  }
  ctx.restore();
}

function house(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  night: boolean,
  lit: boolean,
) {
  ctx.save();
  ctx.fillStyle = night ? "#2a3340" : "#d4c4ae";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = night ? "#1e2630" : "#9a6e4e";
  ctx.beginPath();
  ctx.moveTo(x - 6, y);
  ctx.lineTo(x + w / 2, y - h * 0.42);
  ctx.lineTo(x + w + 6, y);
  ctx.closePath();
  ctx.fill();
  const ww = w * 0.2;
  const wh = h * 0.24;
  ctx.fillStyle = lit && night ? "#f0c45a" : night ? "#12161c" : "#7eb4d4";
  ctx.fillRect(x + w * 0.16, y + h * 0.3, ww, wh);
  ctx.fillRect(x + w * 0.62, y + h * 0.3, ww, wh);
  if (lit && night) {
    ctx.fillStyle = "rgba(240,196,90,0.18)";
    ctx.beginPath();
    ctx.ellipse(x + w * 0.26, y + h * 0.42, 18, 14, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function lamp(ctx: CanvasRenderingContext2D, x: number, y: number, h: number, on: boolean) {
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
    g.addColorStop(0.35, "rgba(255, 200, 100, 0.16)");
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

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string,
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

function drawVehicle(
  ctx: CanvasRenderingContext2D,
  v: V,
  x: number,
  y: number,
  scale: number,
  night: boolean,
  showPlate: boolean,
) {
  const bw = (v.type === "motorcycle" ? 36 : v.type === "bus" ? 110 : v.type === "truck" ? 92 : v.type === "van" ? 82 : 74) * scale;
  const bh = (v.type === "motorcycle" ? 24 : v.type === "bus" ? 48 : v.type === "suv" || v.type === "van" || v.type === "truck" ? 36 : 28) * scale;
  ctx.save();
  ctx.translate(x, y);
  if (v.dir === -1) ctx.scale(-1, 1);

  ctx.fillStyle = "rgba(0,0,0,0.4)";
  ctx.beginPath();
  ctx.ellipse(0, 6, bw * 0.5, 6 * scale, 0, 0, Math.PI * 2);
  ctx.fill();

  if (night) {
    const beam = ctx.createRadialGradient(bw * 0.46, -bh * 0.2, 2, bw * 1.1, -bh * 0.1, bw * 1.6);
    beam.addColorStop(0, "rgba(255, 244, 210, 0.5)");
    beam.addColorStop(1, "rgba(255, 244, 210, 0)");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(bw * 0.42, -bh * 0.25);
    ctx.lineTo(bw * 1.8, -bh * 0.9);
    ctx.lineTo(bw * 1.8, bh * 0.7);
    ctx.closePath();
    ctx.fill();
  }

  const body = lift(v.color);
  roundRect(ctx, -bw / 2, -bh, bw, bh, 5 * scale, body);
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  roundRect(ctx, -bw / 2, -bh * 0.36, bw, bh * 0.36, 2 * scale, "rgba(0,0,0,0.18)");

  const cabinW = bw * (v.type === "truck" ? 0.4 : 0.6);
  const cabinH = bh * (v.type === "suv" || v.type === "van" || v.type === "bus" ? 0.72 : 0.58);
  roundRect(
    ctx,
    -cabinW * 0.32,
    -bh - cabinH * 0.52,
    cabinW,
    cabinH,
    4 * scale,
    night ? "rgba(80, 140, 170, 0.85)" : "rgba(160, 200, 220, 0.85)",
  );

  ctx.fillStyle = night ? "#fff6d0" : "#fff8e0";
  ctx.beginPath();
  ctx.arc(bw * 0.42, -bh * 0.48, 3.2 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ff4d4d";
  ctx.beginPath();
  ctx.arc(-bw * 0.42, -bh * 0.48, 2.8 * scale, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#111318";
  ctx.beginPath();
  ctx.ellipse(-bw * 0.28, 3, 8 * scale, 3.6 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(bw * 0.28, 3, 8 * scale, 3.6 * scale, 0, 0, Math.PI * 2);
  ctx.fill();

  if (showPlate && scale > 0.42) {
    const pw = 26 * scale;
    const ph = 9 * scale;
    ctx.fillStyle = "#f7f4ee";
    ctx.fillRect(-pw / 2, -bh * 0.2, pw, ph);
    ctx.strokeStyle = "#1a2744";
    ctx.lineWidth = 1;
    ctx.strokeRect(-pw / 2, -bh * 0.2, pw, ph);
    ctx.fillStyle = "#1a2744";
    ctx.font = `700 ${Math.max(6, 7.4 * scale)}px "IBM Plex Mono", ui-monospace, monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(v.plate.slice(0, 7), 0, -bh * 0.2 + ph / 2 + 0.5);
  }

  ctx.restore();
}

function drawPerson(ctx: CanvasRenderingContext2D, p: P, x: number, y: number, scale: number, night: boolean) {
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

export function renderScene(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cam: Cam,
  sim: Sim,
  detections: Detection[],
  opts: { showBoxes: boolean; showPlates: boolean; now: number },
) {
  const night = nightOf(cam.scene);
  const vpX = w * 0.5;
  const vpY = h * 0.36;

  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.5);
  if (night) {
    sky.addColorStop(0, "#152038");
    sky.addColorStop(0.7, "#2a3c58");
    sky.addColorStop(1, "#4a5a68");
  } else if (cam.scene === "intersection") {
    sky.addColorStop(0, "#7eb7e6");
    sky.addColorStop(1, "#d5e8f4");
  } else {
    sky.addColorStop(0, "#f0a060");
    sky.addColorStop(0.55, "#c07a7a");
    sky.addColorStop(1, "#8aa0b4");
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  if (night) {
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    for (let i = 0; i < 22; i++) {
      const sx = (i * 97 + cam.name.length * 13) % w;
      const sy = (i * 53 + 20) % Math.floor(h * 0.3);
      ctx.fillRect(sx, sy, 1.4, 1.4);
    }
  }

  ctx.fillStyle = night ? "#1c2830" : "#4a6a3e";
  ctx.fillRect(0, h * 0.4, w, h * 0.6);

  if (cam.scene === "gate") {
    house(ctx, 24, vpY - 8, 88, 56, night, true);
    house(ctx, w - 118, vpY - 4, 92, 58, night, true);
    palm(ctx, 78, h * 0.64, 1.25, night);
    palm(ctx, w - 70, h * 0.68, 1.15, night);
    ctx.fillStyle = night ? "#4a4038" : "#7a6554";
    ctx.fillRect(w * 0.5 - 108, h * 0.52, 22, h * 0.48);
    ctx.fillRect(w * 0.5 + 86, h * 0.52, 22, h * 0.48);
    ctx.fillStyle = "#efe6d4";
    ctx.font = "700 13px Outfit, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("CUTLER TRACE", w * 0.5, h * 0.5);
  } else if (cam.scene === "street") {
    house(ctx, 16, vpY + 4, 96, 62, night, true);
    house(ctx, 128, vpY + 14, 72, 50, night, false);
    house(ctx, w - 118, vpY + 8, 90, 58, night, true);
    palm(ctx, 52, h * 0.7, 1.35, night);
    palm(ctx, w - 48, h * 0.66, 1.15, night);
  } else if (cam.scene === "lot") {
    ctx.fillStyle = night ? "#252c34" : "#5c646c";
    ctx.fillRect(0, h * 0.44, w, h * 0.56);
    ctx.strokeStyle = night ? "rgba(230,230,230,0.28)" : "rgba(255,255,255,0.55)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      const x = w * 0.1 + i * w * 0.14;
      ctx.strokeRect(x, h * 0.56, w * 0.11, h * 0.32);
    }
  } else if (cam.scene === "intersection") {
    house(ctx, 18, vpY - 2, 70, 50, night, false);
    house(ctx, w - 100, vpY + 2, 80, 52, night, true);
    ctx.fillStyle = night ? "#3a424c" : "#6a7380";
    ctx.fillRect(0, h * 0.6, w, h * 0.18);
    ctx.fillStyle = "#e6c84a";
    ctx.fillRect(w * 0.5 + 40, vpY + 6, 7, 18);
    palm(ctx, 40, h * 0.58, 1, night);
  } else if (cam.scene === "alley") {
    ctx.fillStyle = night ? "#243038" : "#4a5058";
    ctx.fillRect(0, 0, w * 0.2, h);
    ctx.fillRect(w * 0.8, 0, w * 0.2, h);
    ctx.fillStyle = night ? "#2c241c" : "#6a5a4a";
    ctx.fillRect(10, h * 0.56, 42, 32);
    ctx.fillRect(w - 56, h * 0.6, 38, 28);
  } else {
    house(ctx, 28, vpY + 10, 100, 64, night, true);
    house(ctx, w - 136, vpY + 16, 108, 68, night, true);
    palm(ctx, w * 0.16, h * 0.72, 1.45, night);
    palm(ctx, w * 0.84, h * 0.7, 1.3, night);
    palm(ctx, w * 0.7, h * 0.56, 0.9, night);
  }

  const roadW = cam.scene === "alley" ? w * 0.46 : w * 0.82;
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
  ctx.setLineDash([h * 0.04, h * 0.045]);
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
    lamp(ctx, w * 0.16, h * 0.72, 96, true);
    lamp(ctx, w * 0.84, h * 0.76, 90, true);
  }

  for (const p of sim.people) {
    const t = Math.min(1, Math.max(0, p.t));
    const y = lerp(vpY + 36, h * 0.84, t * t);
    const scale = 0.7 + t * 1.2;
    const x = p.side === 0 ? lerp(w * 0.16, w * 0.07, t) : lerp(w * 0.84, w * 0.93, t);
    drawPerson(ctx, p, x, y, scale, night);
  }

  const sorted = [...sim.vehicles].sort((a, b) => a.t - b.t);
  for (const v of sorted) {
    if (v.t < 0.02 || v.t > 1.02) continue;
    const { x, y, scale } = projectVehicle(v.t, v.lane, v.dir, w, h);
    drawVehicle(ctx, v, x, y, scale, night, opts.showPlates);
  }

  const vig = ctx.createRadialGradient(w / 2, h / 2, h * 0.25, w / 2, h / 2, h * 0.82);
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, night ? "rgba(0,0,0,0.38)" : "rgba(0,0,0,0.18)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "rgba(180, 200, 190, 0.03)";
  for (let y = 0; y < h; y += 3) ctx.fillRect(0, y, w, 1);

  if (opts.showBoxes) {
    for (const d of detections) {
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
  const clock =
    ts.toLocaleTimeString("en-US", { hour12: false }) +
    "." +
    String(ts.getMilliseconds()).padStart(3, "0").slice(0, 2);
  ctx.textAlign = "right";
  ctx.fillStyle = "#e8edf2";
  ctx.font = "500 12px IBM Plex Mono, ui-monospace, monospace";
  ctx.fillText(clock, w - 14, 24);
  ctx.fillStyle = "#b4bec8";
  ctx.font = "500 10px IBM Plex Mono, ui-monospace, monospace";
  ctx.fillText(cam.location.toUpperCase(), w - 14, 40);
}
