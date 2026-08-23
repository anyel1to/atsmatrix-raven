import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plus, Trash2 } from "lucide-react";
import { useRaven } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { AddCameraDialog } from "@/components/live/add-camera-dialog";
import { CameraTile } from "@/components/live/camera-tile";

export const Route = createFileRoute("/cameras")({ component: CamerasPage });

const KIND_LABEL: Record<string, string> = {
  demo: "Simulated",
  usb: "USB",
  "ip-snapshot": "IP snapshot",
  "ip-mjpeg": "IP MJPEG",
  "ip-hls": "IP HLS",
};

function CamerasPage() {
  const cameras = useRaven((s) => s.cameras);
  const updateCamera = useRaven((s) => s.updateCamera);
  const removeCamera = useRaven((s) => s.removeCamera);
  const [open, setOpen] = useState(false);

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-4 p-4 lg:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Sources</p>
          <h1 className="text-2xl font-semibold tracking-tight">Cameras</h1>
        </div>
        <Button onClick={() => setOpen(true)}>
          <Plus />
          Connect
        </Button>
      </div>

      <p className="max-w-2xl text-sm text-muted-foreground">
        Connect a USB webcam, an IP camera snapshot/MJPEG/HLS URL, or keep the simulated neighborhood feeds. RTSP is not playable in the browser — point at the HTTP/HLS URL your NVR already publishes.
      </p>

      <ul className="flex flex-col gap-3">
        {cameras.map((c) => (
          <li key={c.id} className="grid gap-3 rounded-md border border-border bg-card p-3 sm:grid-cols-[minmax(0,16rem)_1fr]">
            <CameraTile camera={c} compact />
            <div className="flex min-w-0 flex-col justify-between gap-3 py-1">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-medium">{c.name}</h2>
                  <Badge variant={c.online ? "live" : "default"}>{c.online ? "Online" : "Offline"}</Badge>
                  <Badge>{KIND_LABEL[c.kind] ?? c.kind}</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{c.location}</p>
                {c.url && <p className="mt-1 truncate font-mono text-[11px] text-muted-foreground">{c.url}</p>}
              </div>
              <div className="flex items-center justify-between gap-3">
                <label className="flex items-center gap-2 text-sm">
                  Online
                  <Switch checked={c.online} onCheckedChange={(v) => updateCamera(c.id, { online: v })} />
                </label>
                <Button size="sm" variant="ghost" onClick={() => removeCamera(c.id)}>
                  <Trash2 />
                  Remove
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <AddCameraDialog open={open} onOpenChange={setOpen} />
    </div>
  );
}
