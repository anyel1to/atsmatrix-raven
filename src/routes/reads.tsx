import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useRaven } from "@/lib/store";
import { formatPlate, normalizePlate } from "@/lib/utils";
import { timeAgo, timeStamp } from "@/lib/format";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { Read } from "@/lib/types";

export const Route = createFileRoute("/reads")({ component: ReadsPage });

function ReadsPage() {
  const reads = useRaven((s) => s.reads);
  const cameras = useRaven((s) => s.cameras);
  const [q, setQ] = useState("");
  const [cam, setCam] = useState("all");
  const [tag, setTag] = useState<"all" | "hot" | "known" | "unknown">("all");
  const [active, setActive] = useState<Read | null>(null);

  const filtered = useMemo(() => {
    const nq = normalizePlate(q);
    return reads.filter((r) => {
      if (cam !== "all" && r.cameraId !== cam) return false;
      if (tag === "hot" && !r.hot) return false;
      if (tag === "known" && !r.known) return false;
      if (tag === "unknown" && (r.known || r.hot)) return false;
      if (nq && !normalizePlate(r.plate).includes(nq) && !r.make.toLowerCase().includes(q.toLowerCase()) && !r.colorName.toLowerCase().includes(q.toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [reads, q, cam, tag]);

  const selectCls = "h-10 rounded-sm border border-input bg-secondary px-3 text-sm";

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-4 p-4 lg:p-6">
      <div>
        <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Vehicle search</p>
        <h1 className="text-2xl font-semibold tracking-tight">Reads</h1>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Plate, make, or color"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <select className={selectCls} value={cam} onChange={(e) => setCam(e.target.value)}>
          <option value="all">All cameras</option>
          {cameras.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select className={selectCls} value={tag} onChange={(e) => setTag(e.target.value as typeof tag)}>
          <option value="all">All tags</option>
          <option value="hot">Hotlist</option>
          <option value="known">Known</option>
          <option value="unknown">Unknown</option>
        </select>
      </div>

      <p className="text-xs text-muted-foreground">
        {filtered.length} of {reads.length} reads
      </p>

      <ul className="flex flex-col overflow-hidden rounded-md border border-border bg-card">
        {filtered.slice(0, 80).map((r) => (
          <li key={r.id}>
            <button
              type="button"
              onClick={() => setActive(r)}
              className="flex w-full items-center gap-3 border-b border-border px-3 py-3 text-left last:border-0 hover:bg-secondary/50"
            >
              {r.snapshot ? (
                <img src={r.snapshot} alt="" className="size-12 rounded-xs object-cover" />
              ) : (
                <span className="size-12 rounded-xs" style={{ background: r.color }} />
              )}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-sm font-medium">{formatPlate(r.plate)}</span>
                  {r.hot && <Badge variant="hot">Hot</Badge>}
                  {r.known && !r.hot && <Badge variant="known">Known</Badge>}
                </div>
                <p className="truncate text-xs text-muted-foreground">
                  {r.colorName} {r.make} · {r.cameraName} · {r.direction}
                </p>
              </div>
              <time className="hidden shrink-0 text-xs text-muted-foreground sm:block">{timeStamp(r.ts)}</time>
              <time className="shrink-0 text-xs text-muted-foreground sm:hidden">{timeAgo(r.ts)}</time>
            </button>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="px-4 py-10 text-center text-sm text-muted-foreground">No matching reads.</li>
        )}
      </ul>

      <Dialog open={Boolean(active)} onOpenChange={() => setActive(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-mono tracking-wide">{active ? formatPlate(active.plate) : ""}</DialogTitle>
          </DialogHeader>
          {active && (
            <div className="flex flex-col gap-3">
              {active.snapshot && (
                <img src={active.snapshot} alt="" className="w-full rounded-sm object-cover" />
              )}
              <dl className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <dt className="text-xs text-muted-foreground">Vehicle</dt>
                  <dd>{active.colorName} {active.make}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Camera</dt>
                  <dd>{active.cameraName}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Direction</dt>
                  <dd className="capitalize">{active.direction}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">Confidence</dt>
                  <dd className="font-mono">{Math.round(active.plateConf * 100)}%</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-xs text-muted-foreground">Captured</dt>
                  <dd>{timeStamp(active.ts)}</dd>
                </div>
              </dl>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
