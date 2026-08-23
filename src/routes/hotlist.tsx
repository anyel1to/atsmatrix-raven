import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useRaven } from "@/lib/store";
import { formatPlate, normalizePlate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { HotAlert } from "@/components/live/hot-alert";
import type { HotlistEntry } from "@/lib/types";

export const Route = createFileRoute("/hotlist")({ component: HotlistPage });

function HotlistPage() {
  const hotlist = useRaven((s) => s.hotlist);
  const known = useRaven((s) => s.knownPlates);
  const alerts = useRaven((s) => s.alerts);
  const addHotlist = useRaven((s) => s.addHotlist);
  const toggleHotlist = useRaven((s) => s.toggleHotlist);
  const removeHotlist = useRaven((s) => s.removeHotlist);
  const addKnown = useRaven((s) => s.addKnown);
  const removeKnown = useRaven((s) => s.removeKnown);
  const ackAll = useRaven((s) => s.ackAll);

  const [plate, setPlate] = useState("");
  const [reason, setReason] = useState("");
  const [severity, setSeverity] = useState<HotlistEntry["severity"]>("custom");
  const [kPlate, setKPlate] = useState("");
  const [kLabel, setKLabel] = useState("");

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-4 p-4 lg:p-6">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Watchlists</p>
          <h1 className="text-2xl font-semibold tracking-tight">Hotlist</h1>
        </div>
        {alerts.some((a) => !a.acked) && (
          <Button size="sm" variant="secondary" onClick={ackAll}>
            Ack all
          </Button>
        )}
      </div>

      <HotAlert />

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-md border border-border bg-card p-4">
          <h2 className="mb-3 text-sm font-medium">Add plate</h2>
          <form
            className="flex flex-col gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (!normalizePlate(plate)) return;
              addHotlist({
                id: `hl-${Date.now()}`,
                plate: normalizePlate(plate),
                reason: reason.trim() || "Custom watch",
                severity,
                addedAt: Date.now(),
                active: true,
              });
              setPlate("");
              setReason("");
            }}
          >
            <Label htmlFor="hl-plate">Plate</Label>
            <Input id="hl-plate" value={plate} onChange={(e) => setPlate(e.target.value.toUpperCase())} placeholder="ABC1234" className="font-mono" />
            <Label htmlFor="hl-reason">Reason</Label>
            <Input id="hl-reason" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Stolen, BOLO, trespass…" />
            <select
              className="h-10 rounded-sm border border-input bg-secondary px-3 text-sm"
              value={severity}
              onChange={(e) => setSeverity(e.target.value as HotlistEntry["severity"])}
            >
              <option value="stolen">Stolen</option>
              <option value="bolo">BOLO</option>
              <option value="missing">Missing person</option>
              <option value="custom">Custom</option>
            </select>
            <Button type="submit" className="mt-1">Watch plate</Button>
          </form>

          <ul className="mt-4 flex flex-col gap-2">
            {hotlist.map((h) => (
              <li key={h.id} className="flex items-center gap-3 rounded-sm border border-border px-3 py-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm">{formatPlate(h.plate)}</span>
                    <Badge variant="hot">{h.severity}</Badge>
                  </div>
                  <p className="truncate text-xs text-muted-foreground">{h.reason}</p>
                </div>
                <Switch checked={h.active} onCheckedChange={() => toggleHotlist(h.id)} />
                <Button size="sm" variant="ghost" onClick={() => removeHotlist(h.id)}>
                  Remove
                </Button>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-md border border-border bg-card p-4">
          <h2 className="mb-3 text-sm font-medium">Known residents</h2>
          <form
            className="flex flex-col gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (!normalizePlate(kPlate)) return;
              addKnown({
                id: `kn-${Date.now()}`,
                plate: normalizePlate(kPlate),
                label: kLabel.trim() || "Resident",
              });
              setKPlate("");
              setKLabel("");
            }}
          >
            <Label htmlFor="kn-plate">Plate</Label>
            <Input id="kn-plate" value={kPlate} onChange={(e) => setKPlate(e.target.value.toUpperCase())} className="font-mono" placeholder="MIA4ELM" />
            <Label htmlFor="kn-label">Label</Label>
            <Input id="kn-label" value={kLabel} onChange={(e) => setKLabel(e.target.value)} placeholder="Elena — 214 Palmetto" />
            <Button type="submit" variant="secondary" className="mt-1">
              Add known
            </Button>
          </form>
          <ul className="mt-4 flex flex-col gap-2">
            {known.map((k) => (
              <li key={k.id} className="flex items-center justify-between gap-3 rounded-sm border border-border px-3 py-2">
                <div>
                  <p className="font-mono text-sm">{formatPlate(k.plate)}</p>
                  <p className="text-xs text-muted-foreground">{k.label}</p>
                </div>
                <Button size="sm" variant="ghost" onClick={() => removeKnown(k.id)}>
                  Remove
                </Button>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-md border border-border bg-card p-4">
        <h2 className="mb-3 text-sm font-medium">Recent alerts</h2>
        {alerts.length === 0 ? (
          <p className="text-sm text-muted-foreground">No hot hits this session. Watched plates trigger here the moment they pass a camera.</p>
        ) : (
          <ul className="flex flex-col">
            {alerts.slice(0, 20).map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-3 border-b border-border py-2 last:border-0">
                <div>
                  <p className="font-mono text-sm">{formatPlate(a.plate)}</p>
                  <p className="text-xs text-muted-foreground">
                    {a.reason} · {a.cameraName}
                  </p>
                </div>
                {a.acked ? <Badge>Acked</Badge> : <Badge variant="hot">New</Badge>}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
