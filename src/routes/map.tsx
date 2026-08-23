import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CameraList, MapLegend, NeighborhoodMap } from "@/components/map/neighborhood-map";
import { useRaven } from "@/lib/store";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/map")({ component: MapPage });

function MapPage() {
  const cameras = useRaven((s) => s.cameras);
  const [selected, setSelected] = useState(cameras[0]?.id);

  return (
    <div className="mx-auto flex h-full max-w-[1400px] flex-col gap-4 p-4 lg:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Site</p>
          <h1 className="text-2xl font-semibold tracking-tight">Neighborhood map</h1>
        </div>
        <MapLegend />
      </div>

      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[1fr_16rem]">
        <div className="min-h-[420px] overflow-hidden rounded-md border border-border bg-card">
          <NeighborhoodMap selectedId={selected} onSelect={setSelected} />
        </div>
        <aside className="rounded-md border border-border bg-card p-3">
          <h2 className="mb-2 px-3 text-sm font-medium">Cameras</h2>
          <CameraList selectedId={selected} onSelect={setSelected} />
          <Button asChild variant="secondary" className="mt-4 w-full">
            <Link to="/">Watch live</Link>
          </Button>
        </aside>
      </div>
    </div>
  );
}
