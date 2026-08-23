import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { mapCars, subscribeSim } from "@/lib/sim/engine";
import { useRaven } from "@/lib/store";
import type { Camera, MapCar } from "@/lib/types";
import { cn } from "@/lib/utils";

const STREETS = [
  { d: "M 80 70 H 920", name: "Trace Blvd", lx: 200, ly: 62 },
  { d: "M 80 240 H 920", name: "Palm Court", lx: 200, ly: 232 },
  { d: "M 80 410 H 920", name: "Oak Lane", lx: 200, ly: 402 },
  { d: "M 80 570 H 540", name: "Marlin Drive", lx: 200, ly: 562 },
  { d: "M 500 70 V 630", name: "88th Ave", lx: 510, ly: 160 },
  { d: "M 220 240 V 570", name: "Palmetto", lx: 230, ly: 360 },
  { d: "M 780 70 V 500", name: "Harbor Way", lx: 790, ly: 160 },
];

const LOTS = [
  [110, 100, 80, 52],
  [210, 100, 70, 52],
  [310, 96, 84, 56],
  [560, 100, 76, 52],
  [660, 104, 80, 50],
  [110, 280, 74, 50],
  [310, 276, 86, 54],
  [560, 280, 70, 50],
  [640, 276, 90, 56],
  [110, 450, 78, 52],
  [300, 446, 82, 54],
  [560, 450, 88, 52],
  [110, 600, 90, 48],
  [300, 600, 76, 48],
];

export function NeighborhoodMap({ selectedId, onSelect }: { selectedId?: string; onSelect?: (id: string) => void }) {
  const cameras = useRaven((s) => s.cameras);
  const [cars, setCars] = useState<MapCar[]>([]);

  useEffect(() => {
    return subscribeSim(() => setCars(mapCars()));
  }, []);

  return (
    <svg viewBox="0 0 1000 700" className="h-full w-full" role="img" aria-label="Cutler Trace camera map">
      <rect width="1000" height="700" fill="var(--color-background)" />
      <rect x="40" y="36" width="920" height="640" rx="18" fill="var(--color-card)" stroke="var(--color-border)" />

      {LOTS.map(([x, y, w, h], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} rx="4" fill="#1c242c" stroke="rgba(232,237,242,0.06)" />
          <rect x={x + 8} y={y + 10} width={18} height="12" rx="1" fill="#d4a054" opacity="0.55" />
        </g>
      ))}

      <rect x="820" y="300" width="110" height="70" rx="8" fill="#1a2830" stroke="rgba(94,224,200,0.2)" />
      <text x="875" y="340" textAnchor="middle" fill="#8b959e" fontSize="10" fontFamily="Outfit, sans-serif">
        Clubhouse
      </text>

      {STREETS.map((s) => (
        <path key={s.name} d={s.d} stroke="#2f3944" strokeWidth="26" fill="none" strokeLinecap="round" />
      ))}
      {STREETS.map((s) => (
        <path
          key={`${s.name}-dash`}
          d={s.d}
          stroke="rgba(210,190,80,0.35)"
          strokeWidth="1.6"
          fill="none"
          strokeDasharray="8 10"
        />
      ))}
      {STREETS.map((s) => (
        <text
          key={`${s.name}-label`}
          x={s.lx}
          y={s.ly}
          fill="#6b7682"
          fontSize="9"
          fontFamily="Outfit, sans-serif"
          letterSpacing="0.12em"
        >
          {s.name.toUpperCase()}
        </text>
      ))}

      <text
        x="500"
        y="58"
        textAnchor="middle"
        fill="#8b959e"
        fontSize="12"
        fontFamily="Outfit, sans-serif"
        letterSpacing="0.28em"
      >
        CUTLER TRACE
      </text>

      {cars.map((c) => (
        <circle
          key={c.id}
          cx={c.x * 10}
          cy={c.y * 7}
          r={c.hot ? 5.5 : 3.4}
          fill={c.hot ? "var(--color-hot)" : c.color}
        />
      ))}

      {cameras.map((cam) => (
        <CameraPin
          key={cam.id}
          camera={cam}
          selected={selectedId === cam.id}
          onSelect={onSelect}
        />
      ))}
    </svg>
  );
}

function CameraPin({
  camera,
  selected,
  onSelect,
}: {
  camera: Camera;
  selected: boolean;
  onSelect?: (id: string) => void;
}) {
  const cx = camera.x * 10;
  const cy = camera.y * 7;
  const rad = ((camera.heading - 90) * Math.PI) / 180;
  const spread = ((camera.fov / 2) * Math.PI) / 180;
  const reach = 78;
  const a1 = rad - spread;
  const a2 = rad + spread;
  const d = `M ${cx} ${cy} L ${cx + Math.cos(a1) * reach} ${cy + Math.sin(a1) * reach} A ${reach} ${reach} 0 0 1 ${cx + Math.cos(a2) * reach} ${cy + Math.sin(a2) * reach} Z`;

  return (
    <g
      className="cursor-pointer"
      onClick={() => onSelect?.(camera.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter") onSelect?.(camera.id);
      }}
    >
      <path
        d={d}
        fill={camera.online ? "rgba(94,224,200,0.16)" : "rgba(139,149,158,0.08)"}
        stroke="rgba(94,224,200,0.45)"
        strokeWidth="1.2"
      />
      <circle cx={cx} cy={cy} r={selected ? 9 : 7} fill={camera.online ? "var(--color-detect)" : "#3a4450"} />
      <circle
        cx={cx}
        cy={cy}
        r={selected ? 14 : 12}
        fill="none"
        stroke={selected ? "var(--color-foreground)" : "rgba(232,237,242,0.28)"}
        strokeWidth="1.2"
      />
      <text
        x={cx}
        y={cy + 24}
        textAnchor="middle"
        fill="var(--color-foreground)"
        fontSize="11"
        fontFamily="Outfit, sans-serif"
      >
        {camera.name}
      </text>
    </g>
  );
}

export function MapLegend() {
  return (
    <div className="flex flex-wrap gap-4 text-[11px] text-muted-foreground">
      <span className="inline-flex items-center gap-1.5">
        <span className="size-2 rounded-full bg-detect" /> Camera
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="size-2 rounded-full bg-foreground" /> Vehicle
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="size-2 rounded-full bg-hot" /> Hotlist
      </span>
    </div>
  );
}

export function CameraList({ selectedId, onSelect }: { selectedId?: string; onSelect: (id: string) => void }) {
  const cameras = useRaven((s) => s.cameras);
  return (
    <ul className="flex flex-col gap-1">
      {cameras.map((c) => (
        <li key={c.id}>
          <button
            type="button"
            onClick={() => onSelect(c.id)}
            className={cn(
              "flex w-full items-center justify-between rounded-sm px-3 py-2 text-left text-sm transition-colors duration-150",
              selectedId === c.id ? "bg-secondary" : "hover:bg-secondary/60",
            )}
          >
            <span>{c.name}</span>
            <span className={cn("size-1.5 rounded-full", c.online ? "bg-detect" : "bg-muted-foreground")} />
          </button>
        </li>
      ))}
      <li className="pt-2">
        <Link to="/" className="px-3 text-xs text-muted-foreground hover:text-foreground">
          Open live wall
        </Link>
      </li>
    </ul>
  );
}
