import { useMemo } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useRaven } from "@/lib/store";
import { format } from "date-fns";

export const Route = createFileRoute("/analytics")({ component: AnalyticsPage });

function AnalyticsPage() {
  const reads = useRaven((s) => s.reads);
  const cameras = useRaven((s) => s.cameras);
  const hotlist = useRaven((s) => s.hotlist);

  const hourData = useMemo(() => {
    const now = Date.now();
    const buckets = Array.from({ length: 24 }, (_, i) => {
      const t = now - (23 - i) * 3600_000;
      return { hour: format(t, "HH"), count: 0, label: format(t, "HH:00") };
    });
    for (const r of reads) {
      const idx = 23 - Math.floor((now - r.ts) / 3600_000);
      if (idx >= 0 && idx < 24) buckets[idx]!.count += 1;
    }
    return buckets;
  }, [reads]);

  const camData = useMemo(() => {
    return cameras.map((c) => ({
      name: c.name.replace(" ", "\n"),
      label: c.name,
      count: reads.filter((r) => r.cameraId === c.id).length,
    }));
  }, [cameras, reads]);

  const unique = new Set(reads.map((r) => r.plate)).size;
  const hot = reads.filter((r) => r.hot).length;
  const known = reads.filter((r) => r.known).length;
  const lastHour = reads.filter((r) => Date.now() - r.ts < 3600_000).length;

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-4 p-4 lg:p-6">
      <div>
        <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Operations</p>
        <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Reads (24h)" value={reads.length} />
        <Stat label="Unique plates" value={unique} />
        <Stat label="Last hour" value={lastHour} />
        <Stat label="Hot hits" value={hot} hot />
      </div>

      <section className="rounded-md border border-border bg-card p-4">
        <h2 className="mb-3 text-sm font-medium">Volume by hour</h2>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={hourData}>
              <CartesianGrid stroke="rgba(232,237,242,0.06)" vertical={false} />
              <XAxis dataKey="label" tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} interval={3} />
              <YAxis tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} width={28} />
              <Tooltip
                contentStyle={{
                  background: "var(--color-popover)",
                  border: "1px solid var(--color-border)",
                  borderRadius: 8,
                  color: "var(--color-foreground)",
                }}
              />
              <Area type="monotone" dataKey="count" stroke="var(--color-detect)" fill="rgba(94,224,200,0.18)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="rounded-md border border-border bg-card p-4">
        <h2 className="mb-3 text-sm font-medium">Reads by camera</h2>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={camData}>
              <CartesianGrid stroke="rgba(232,237,242,0.06)" vertical={false} />
              <XAxis dataKey="label" tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} width={28} />
              <Tooltip
                contentStyle={{
                  background: "var(--color-popover)",
                  border: "1px solid var(--color-border)",
                  borderRadius: 8,
                  color: "var(--color-foreground)",
                }}
              />
              <Bar dataKey="count" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <p className="text-xs text-muted-foreground">
        {known} known-resident reads · {hotlist.filter((h) => h.active).length} active hotlist plates
      </p>
    </div>
  );
}

function Stat({ label, value, hot }: { label: string; value: number; hot?: boolean }) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={`mt-1 font-mono text-2xl tabular ${hot ? "text-hot" : "text-foreground"}`}>{value}</p>
    </div>
  );
}
