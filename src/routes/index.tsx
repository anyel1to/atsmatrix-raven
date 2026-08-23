import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { useRaven } from "@/lib/store";
import { formatPlate } from "@/lib/utils";
import { timeAgo } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CameraTile } from "@/components/live/camera-tile";
import { AddCameraDialog } from "@/components/live/add-camera-dialog";
import { HotAlert } from "@/components/live/hot-alert";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { Camera } from "@/lib/types";

export const Route = createFileRoute("/")({ component: LiveWall });

function LiveWall() {
  const cameras = useRaven((s) => s.cameras);
  const reads = useRaven((s) => s.reads);
  const [addOpen, setAddOpen] = useState(false);
  const [focus, setFocus] = useState<Camera | null>(null);
  const [layout, setLayout] = useState<"auto" | "one">("auto");

  const grid = useMemo(() => {
    if (layout === "one" && cameras[0]) return "grid-cols-1";
    if (cameras.length <= 1) return "grid-cols-1";
    return "grid-cols-1 sm:grid-cols-2";
  }, [cameras.length, layout]);

  return (
    <div className="mx-auto flex max-w-[1600px] flex-col gap-4 p-4 lg:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Live wall</p>
          <h1 className="text-2xl font-semibold tracking-tight">Cutler Trace</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant={layout === "auto" ? "secondary" : "ghost"}
            onClick={() => setLayout("auto")}
          >
            Grid
          </Button>
          <Button
            size="sm"
            variant={layout === "one" ? "secondary" : "ghost"}
            onClick={() => setLayout("one")}
          >
            Focus
          </Button>
          <Button size="sm" onClick={() => setAddOpen(true)}>
            <Plus />
            Add camera
          </Button>
        </div>
      </div>

      <HotAlert />

      <div className="grid items-start gap-4 lg:grid-cols-[1fr_20rem]">
        <div className={`grid gap-3 ${grid}`}>
          {(layout === "one" ? cameras.slice(0, 1) : cameras).map((cam) => (
            <CameraTile key={cam.id} camera={cam} onExpand={() => setFocus(cam)} />
          ))}
        </div>

        <aside className="rounded-md border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-3 py-2">
            <h2 className="text-sm font-medium">Live reads</h2>
            <span className="font-mono text-[11px] text-muted-foreground">{reads.length}</span>
          </div>
          <ul className="max-h-[70vh] overflow-auto">
            {reads.slice(0, 14).map((r) => (
              <li key={r.id} className="flex items-center gap-3 border-b border-border px-3 py-2.5 last:border-0">
                <span className="size-2.5 shrink-0 rounded-full" style={{ background: r.color }} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-mono text-sm font-medium">{formatPlate(r.plate)}</p>
                    {r.hot && <Badge variant="hot">Hot</Badge>}
                    {r.known && !r.hot && <Badge variant="known">Known</Badge>}
                  </div>
                  <p className="truncate text-[11px] text-muted-foreground">
                    {r.make} · {r.cameraName}
                  </p>
                </div>
                <time className="shrink-0 text-[11px] text-muted-foreground">{timeAgo(r.ts)}</time>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <AddCameraDialog open={addOpen} onOpenChange={setAddOpen} />

      <Dialog open={Boolean(focus)} onOpenChange={() => setFocus(null)}>
        <DialogContent className="max-w-3xl p-3">
          <DialogHeader className="px-2 pt-1">
            <DialogTitle>{focus?.name}</DialogTitle>
          </DialogHeader>
          {focus && <CameraTile camera={focus} compact />}
        </DialogContent>
      </Dialog>
    </div>
  );
}
