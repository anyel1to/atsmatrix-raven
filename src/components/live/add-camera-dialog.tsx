import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Camera, CameraKind, SceneId } from "@/lib/types";
import { useRaven } from "@/lib/store";

const KINDS: { id: CameraKind; label: string; hint: string }[] = [
  { id: "demo", label: "Simulated", hint: "Animated neighborhood scene with live ALPR" },
  { id: "usb", label: "USB / webcam", hint: "Built-in or USB camera via the browser" },
  { id: "ip-snapshot", label: "IP snapshot", hint: "HTTP JPEG that refreshes (Reolink, ESP32, etc.)" },
  { id: "ip-mjpeg", label: "IP MJPEG", hint: "Motion JPEG stream URL" },
  { id: "ip-hls", label: "IP HLS", hint: "HLS playlist (.m3u8) from an NVR or camera" },
];

const SCENES: { id: SceneId; label: string }[] = [
  { id: "gate", label: "Entrance gate" },
  { id: "street", label: "Residential street" },
  { id: "lot", label: "Parking lot" },
  { id: "intersection", label: "Intersection" },
  { id: "alley", label: "Service alley" },
  { id: "drive", label: "Cul-de-sac" },
];

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function AddCameraDialog({ open, onOpenChange }: Props) {
  const addCamera = useRaven((s) => s.addCamera);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [kind, setKind] = useState<CameraKind>("usb");
  const [url, setUrl] = useState("");
  const [scene, setScene] = useState<SceneId>("street");
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [deviceId, setDeviceId] = useState("");

  async function loadDevices() {
    try {
      await navigator.mediaDevices.getUserMedia({ video: true, audio: false }).then((s) => {
        s.getTracks().forEach((t) => t.stop());
      });
      const all = await navigator.mediaDevices.enumerateDevices();
      setDevices(all.filter((d) => d.kind === "videoinput"));
    } catch {
      setDevices([]);
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const cam: Camera = {
      id: `cam-${Math.random().toString(36).slice(2, 8)}`,
      name: name.trim() || (kind === "usb" ? "USB Camera" : "New Camera"),
      kind,
      location: location.trim() || "Unassigned",
      x: 40 + Math.random() * 20,
      y: 40 + Math.random() * 20,
      heading: 90,
      fov: 50,
      online: true,
      scene,
      url: url.trim() || undefined,
      deviceId: deviceId || undefined,
    };
    addCamera(cam);
    setName("");
    setLocation("");
    setUrl("");
    onOpenChange(false);
  }

  const selectCls =
    "h-10 w-full rounded-sm border border-input bg-secondary px-3 text-sm text-foreground";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Connect a camera</DialogTitle>
          <DialogDescription>
            USB webcams work in this browser. IP cameras need an HTTP snapshot, MJPEG, or HLS URL — RTSP is not playable here.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="cam-name">Name</Label>
            <Input id="cam-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="South Gate" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="cam-loc">Location</Label>
            <Input id="cam-loc" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Marlin Drive entrance" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="cam-kind">Source</Label>
            <select
              id="cam-kind"
              className={selectCls}
              value={kind}
              onChange={(e) => {
                const k = e.target.value as CameraKind;
                setKind(k);
                if (k === "usb") void loadDevices();
              }}
            >
              {KINDS.map((k) => (
                <option key={k.id} value={k.id}>
                  {k.label}
                </option>
              ))}
            </select>
            <p className="text-xs text-muted-foreground">{KINDS.find((k) => k.id === kind)?.hint}</p>
          </div>
          {kind === "demo" && (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="cam-scene">Scene</Label>
              <select id="cam-scene" className={selectCls} value={scene} onChange={(e) => setScene(e.target.value as SceneId)}>
                {SCENES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          )}
          {kind === "usb" && (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="cam-dev">Device</Label>
              <select
                id="cam-dev"
                className={selectCls}
                value={deviceId}
                onChange={(e) => setDeviceId(e.target.value)}
                onFocus={() => void loadDevices()}
              >
                <option value="">Default camera</option>
                {devices.map((d) => (
                  <option key={d.deviceId} value={d.deviceId}>
                    {d.label || "Camera"}
                  </option>
                ))}
              </select>
            </div>
          )}
          {(kind === "ip-snapshot" || kind === "ip-mjpeg" || kind === "ip-hls") && (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="cam-url">Stream URL</Label>
              <Input
                id="cam-url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder={kind === "ip-hls" ? "https://nvr.local/stream.m3u8" : "http://192.168.1.80/snap.jpg"}
              />
            </div>
          )}
          <div className="mt-2 flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Add camera</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
