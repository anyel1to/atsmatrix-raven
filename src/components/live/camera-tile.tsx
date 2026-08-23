import { useEffect, useRef, useState } from "react";
import { Expand, ScanSearch, Usb, WifiOff } from "lucide-react";
import type { Camera, Detection } from "@/lib/types";
import {
  detectionsFor,
  getOrCreateSim,
  subscribeSim,
  attachSnapshotToLatest,
} from "@/lib/sim/engine";
import { renderScene } from "@/lib/sim/render";
import { MotionTracker } from "@/lib/motion";
import { identifyFrame } from "@/lib/identify";
import { useRaven } from "@/lib/store";
import { formatPlate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  camera: Camera;
  compact?: boolean;
  onExpand?: () => void;
};

export function CameraTile({ camera, compact, onExpand }: Props) {
  const live = camera.online;

  return (
    <article
      className={cn(
        "group relative flex min-h-0 flex-col overflow-hidden rounded-md border border-border bg-card",
        camera.kind === "demo" && "ring-0",
      )}
    >
      <div className="relative aspect-video w-full bg-background">
        {camera.kind === "demo" && <DemoFeed camera={camera} />}
        {camera.kind === "usb" && <UsbFeed camera={camera} />}
        {(camera.kind === "ip-snapshot" ||
          camera.kind === "ip-mjpeg" ||
          camera.kind === "ip-hls") && <IpFeed camera={camera} />}
        {!live && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background/80 text-muted-foreground">
            <WifiOff className="size-6" />
            <p className="text-xs">Offline</p>
          </div>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-background/80 to-transparent p-2.5">
          <div>
            <p className="text-sm font-medium tracking-tight text-foreground">{camera.name}</p>
            <p className="text-[11px] text-muted-foreground">{camera.location}</p>
          </div>
          {live && <Badge variant="live">Live</Badge>}
        </div>
        {onExpand && (
          <Button
            size="icon-sm"
            variant="ghost"
            className="absolute top-2 right-2 bg-background/40 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
            onClick={onExpand}
            aria-label={`Expand ${camera.name}`}
          >
            <Expand />
          </Button>
        )}
      </div>
      {!compact && <TileMeta camera={camera} />}
    </article>
  );
}

function TileMeta({ camera }: { camera: Camera }) {
  const last = useRaven((s) => s.reads.find((r) => r.cameraId === camera.id));
  if (!last) {
    return (
      <div className="flex items-center justify-between border-t border-border px-2.5 py-2 text-[11px] text-muted-foreground">
        <span>Awaiting read</span>
        <span className="font-mono uppercase">{camera.kind}</span>
      </div>
    );
  }
  return (
    <div className="flex items-center justify-between gap-2 border-t border-border px-2.5 py-2">
      <div className="flex min-w-0 items-center gap-2">
        <span
          className="size-2.5 shrink-0 rounded-full"
          style={{ background: last.color }}
          aria-hidden
        />
        <span className="font-mono text-xs font-medium tracking-wide">
          {formatPlate(last.plate)}
        </span>
        {last.hot && <Badge variant="hot">Hot</Badge>}
        {last.known && !last.hot && <Badge variant="known">Known</Badge>}
      </div>
      <span className="truncate text-[11px] text-muted-foreground">{last.make}</span>
    </div>
  );
}

function DemoFeed({ camera }: { camera: Camera }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const showBoxes = useRaven((s) => s.settings.showBoxes);
  const showPlates = useRaven((s) => s.settings.showPlates);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let lastSnap = 0;
    const unsub = subscribeSim(() => {
      const sim = getOrCreateSim(camera);
      const dets = detectionsFor(camera, showBoxes);
      renderScene(ctx, canvas.width, canvas.height, camera, sim, dets, {
        showBoxes,
        showPlates,
        now: Date.now(),
      });
      const now = performance.now();
      if (now - lastSnap > 1800) {
        lastSnap = now;
        const latest = useRaven.getState().reads.find((r) => r.cameraId === camera.id);
        if (latest && !latest.snapshot) {
          attachSnapshotToLatest(camera.id, canvas.toDataURL("image/jpeg", 0.5));
        }
      }
    });
    return unsub;
  }, [camera, showBoxes, showPlates]);

  return (
    <canvas
      ref={canvasRef}
      width={960}
      height={540}
      className="h-full w-full object-cover"
    />
  );
}

function UsbFeed({ camera }: { camera: Camera }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLCanvasElement>(null);
  const tracker = useRef(new MotionTracker());
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [hits, setHits] = useState<Detection[]>([]);
  const showBoxes = useRaven((s) => s.settings.showBoxes);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let stream: MediaStream | null = null;
    let timer = 0;
    let stopped = false;

    async function start() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: camera.deviceId
            ? { deviceId: { exact: camera.deviceId }, width: { ideal: 1280 } }
            : { facingMode: "environment", width: { ideal: 1280 } },
        });
        if (stopped) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        video!.srcObject = stream;
        await video!.play();
        const loop = () => {
          const v = videoRef.current;
          const o = overlayRef.current;
          if (!v || !o || v.readyState < 2) return;
          o.width = v.clientWidth || 640;
          o.height = v.clientHeight || 360;
          const dets = tracker.current.process(v, v.videoWidth, v.videoHeight);
          setHits(dets);
          const ctx = o.getContext("2d");
          if (!ctx) return;
          ctx.clearRect(0, 0, o.width, o.height);
          if (!showBoxes) return;
          ctx.strokeStyle = "#5ee0c8";
          ctx.lineWidth = 1.5;
          ctx.font = "600 10px IBM Plex Mono, monospace";
          for (const d of dets) {
            const x = d.x * o.width;
            const y = d.y * o.height;
            const w = d.w * o.width;
            const h = d.h * o.height;
            ctx.strokeRect(x, y, w, h);
            ctx.fillStyle = "#5ee0c8";
            ctx.fillRect(x, y - 14, ctx.measureText(d.label).width + 8, 14);
            ctx.fillStyle = "#07211c";
            ctx.fillText(d.label, x + 4, y - 4);
          }
        };
        timer = window.setInterval(loop, 120);
      } catch {
        setError("Camera permission denied or device unavailable");
      }
    }
    void start();
    return () => {
      stopped = true;
      window.clearInterval(timer);
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, [camera.deviceId, showBoxes]);

  async function identify() {
    const v = videoRef.current;
    if (!v || v.readyState < 2) return;
    setBusy(true);
    try {
      const c = document.createElement("canvas");
      const w = 640;
      c.width = w;
      c.height = Math.round((w * v.videoHeight) / Math.max(1, v.videoWidth));
      c.getContext("2d")!.drawImage(v, 0, 0, c.width, c.height);
      const res = await identifyFrame({ data: { imageDataUrl: c.toDataURL("image/jpeg", 0.7) } });
      if (res.ok) {
        setHits(
          res.detections.map((d, i) => ({
            id: `ai-${i}`,
            x: 0.2,
            y: 0.3 + i * 0.12,
            w: 0.4,
            h: 0.2,
            label: d.plate ?? d.make ?? d.type,
            plate: d.plate ?? undefined,
            kind: d.type,
            confidence: d.confidence,
          })),
        );
        for (const d of res.detections) {
          if (!d.plate) continue;
          const look = useRaven.getState().lookupPlate(d.plate);
          useRaven.getState().pushRead({
            id: `rd-usb-${Date.now()}`,
            cameraId: camera.id,
            cameraName: camera.name,
            ts: Date.now(),
            plate: d.plate,
            plateConf: d.confidence,
            color: "#8b939c",
            colorName: d.color ?? "Unknown",
            make: d.make ?? "Unknown",
            vehicleType: "sedan",
            direction: "unknown",
            snapshot: c.toDataURL("image/jpeg", 0.5),
            hot: Boolean(look.hot),
            known: Boolean(look.known),
          });
        }
      }
    } finally {
      setBusy(false);
    }
  }

  if (error) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-center">
        <Usb className="size-6 text-muted-foreground" />
        <p className="text-xs text-muted-foreground">{error}</p>
      </div>
    );
  }

  return (
    <>
      <video ref={videoRef} className="h-full w-full object-cover" playsInline muted />
      <canvas ref={overlayRef} className="pointer-events-none absolute inset-0 h-full w-full" />
      <Button
        size="sm"
        variant="secondary"
        className="absolute bottom-10 left-2 z-10"
        onClick={() => void identify()}
        disabled={busy}
      >
        <ScanSearch />
        {busy ? "Scanning" : "Identify"}
      </Button>
      {hits[0]?.plate && (
        <div className="absolute top-2 left-2 rounded-xs bg-detect px-2 py-1 font-mono text-xs text-detect-fg">
          {formatPlate(hits[0].plate)}
        </div>
      )}
    </>
  );
}

function IpFeed({ camera }: { camera: Camera }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const url = camera.url ?? "";

  useEffect(() => {
    if (camera.kind !== "ip-hls" || !url) return;
    const video = videoRef.current;
    if (!video) return;
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = url;
      return;
    }
    let destroyed = false;
    let hls: { destroy: () => void } | null = null;
    void import("hls.js").then(({ default: Hls }) => {
      if (destroyed || !Hls.isSupported()) return;
      const instance = new Hls({ enableWorker: false, maxBufferLength: 4 });
      instance.loadSource(url);
      instance.attachMedia(video);
      instance.on(Hls.Events.ERROR, () => setFailed(true));
      hls = instance;
    });
    return () => {
      destroyed = true;
      hls?.destroy();
    };
  }, [camera.kind, url]);

  if (!url) {
    return (
      <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
        No stream URL
      </div>
    );
  }

  if (failed) {
    return (
      <div className="flex h-full items-center justify-center p-4 text-center text-xs text-muted-foreground">
        Stream unreachable. Use an HLS, MJPEG, or snapshot URL the browser can load.
      </div>
    );
  }

  if (camera.kind === "ip-hls") {
    return (
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        muted
        autoPlay
        playsInline
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <IpJpeg url={url} kind={camera.kind} />
  );
}

function IpJpeg({ url, kind }: { url: string; kind: Camera["kind"] }) {
  const [src, setSrc] = useState(url);
  useEffect(() => {
    if (kind !== "ip-snapshot") {
      setSrc(url);
      return;
    }
    const tick = () => setSrc(`${url}${url.includes("?") ? "&" : "?"}_=${Date.now()}`);
    tick();
    const id = window.setInterval(tick, 400);
    return () => window.clearInterval(id);
  }, [url, kind]);

  return (
    <img
      src={src}
      alt=""
      className="h-full w-full object-cover"
      onError={(e) => {
        (e.currentTarget as HTMLImageElement).style.opacity = "0.3";
      }}
    />
  );
}
