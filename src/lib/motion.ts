import type { Detection } from "./types";

type Track = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  missed: number;
};

export class MotionTracker {
  private prev: Uint8ClampedArray | null = null;
  private tracks: Track[] = [];
  private seq = 0;
  private tmp: HTMLCanvasElement | null = null;
  private readonly dw = 160;
  private readonly dh = 90;

  process(source: CanvasImageSource, sw: number, sh: number): Detection[] {
    if (!this.tmp) this.tmp = document.createElement("canvas");
    this.tmp.width = this.dw;
    this.tmp.height = this.dh;
    const ctx = this.tmp.getContext("2d", { willReadFrequently: true });
    if (!ctx || sw < 8 || sh < 8) return [];
    try {
      ctx.drawImage(source, 0, 0, this.dw, this.dh);
    } catch {
      return [];
    }
    const img = ctx.getImageData(0, 0, this.dw, this.dh);
    const cur = img.data;
    if (!this.prev) {
      this.prev = new Uint8ClampedArray(cur);
      return [];
    }
    const mask = new Uint8Array(this.dw * this.dh);
    for (let i = 0, p = 0; i < cur.length; i += 4, p++) {
      const g = (cur[i]! + cur[i + 1]! + cur[i + 2]!) / 3;
      const pg = (this.prev[i]! + this.prev[i + 1]! + this.prev[i + 2]!) / 3;
      mask[p] = Math.abs(g - pg) > 28 ? 1 : 0;
    }
    this.prev = new Uint8ClampedArray(cur);

    const visited = new Uint8Array(mask.length);
    const blobs: { x: number; y: number; w: number; h: number; n: number }[] = [];
    const W = this.dw;
    const H = this.dh;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = y * W + x;
        if (!mask[i] || visited[i]) continue;
        let minX = x, maxX = x, minY = y, maxY = y, n = 0;
        const stack = [i];
        visited[i] = 1;
        while (stack.length) {
          const s = stack.pop()!;
          const sx = s % W;
          const sy = (s / W) | 0;
          n++;
          if (sx < minX) minX = sx;
          if (sx > maxX) maxX = sx;
          if (sy < minY) minY = sy;
          if (sy > maxY) maxY = sy;
          const nbs = [s - 1, s + 1, s - W, s + W];
          for (const nb of nbs) {
            if (nb < 0 || nb >= mask.length || visited[nb] || !mask[nb]) continue;
            visited[nb] = 1;
            stack.push(nb);
          }
        }
        if (n > 40) blobs.push({ x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1, n });
      }
    }

    const dets: Detection[] = [];
    for (const b of blobs) {
      if (b.w < 8 || b.h < 8) continue;
      dets.push({
        id: `m-${this.seq++}`,
        x: b.x / W,
        y: b.y / H,
        w: b.w / W,
        h: b.h / H,
        label: b.w * b.h > 900 ? "Vehicle" : "Motion",
        kind: b.w * b.h > 900 ? "vehicle" : "person",
        confidence: 0.62,
      });
    }
    this.tracks = this.tracks;
    return dets.slice(0, 8);
  }
}

export function playHotPing() {
  try {
    const ctx = new AudioContext();
    const now = ctx.currentTime;
    const beep = (freq: number, t: number, dur: number) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = freq;
      o.connect(g);
      g.connect(ctx.destination);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.07, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.start(t);
      o.stop(t + dur + 0.02);
    };
    beep(880, now, 0.16);
    beep(1174, now + 0.18, 0.22);
    window.setTimeout(() => void ctx.close(), 800);
  } catch {
    /* ignore */
  }
}
