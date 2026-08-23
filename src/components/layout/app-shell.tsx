import { useEffect, useState } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Activity,
  Camera,
  FileText,
  LayoutGrid,
  Map as MapIcon,
  Monitor,
  ShieldAlert,
  SlidersHorizontal,
} from "lucide-react";
import { Toaster } from "sonner";
import { useRaven } from "@/lib/store";
import { startEngine } from "@/lib/sim/engine";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { isDesktopApp } from "@/lib/desktop";

const NAV = [
  { to: "/", label: "Live", icon: LayoutGrid },
  { to: "/reads", label: "Reads", icon: Activity },
  { to: "/hotlist", label: "Hotlist", icon: ShieldAlert },
  { to: "/map", label: "Map", icon: MapIcon },
  { to: "/cameras", label: "Cameras", icon: Camera },
  { to: "/analytics", label: "Analytics", icon: SlidersHorizontal },
  { to: "/brief", label: "Brief", icon: FileText },
  { to: "/desktop", label: "Windows", icon: Monitor },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const [clock, setClock] = useState<Date | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const hydrated = useRaven((s) => s.hydrated);
  const unacked = useRaven((s) => s.alerts.filter((a) => !a.acked).length);
  const liveCount = useRaven((s) => s.cameras.filter((c) => c.online).length);
  const settings = useRaven((s) => s.settings);
  const setSettings = useRaven((s) => s.setSettings);

  useEffect(() => {
    void Promise.resolve(useRaven.persist.rehydrate()).finally(() =>
      useRaven.getState().setHydrated(),
    );
    startEngine();
    setClock(new Date());
    const id = window.setInterval(() => setClock(new Date()), 1000);
    const stopNav = window.ravenDesktop?.onNavigate((next) => {
      void navigate({ to: next });
    });
    return () => {
      window.clearInterval(id);
      stopNav?.();
    };
  }, [navigate]);

  return (
    <TooltipProvider delayDuration={250}>
      <div className="flex min-h-dvh bg-background text-foreground">
        <aside className="hidden w-56 shrink-0 flex-col border-r border-border bg-card lg:flex">
          <Brand />
          <nav className="flex flex-1 flex-col gap-0.5 p-3">
            {NAV.map((item) => (
              <NavLink key={item.to} {...item} active={path === item.to} badge={item.to === "/hotlist" ? unacked : 0} />
            ))}
          </nav>
          <div className="p-3">
            <Button variant="secondary" className="w-full justify-start" onClick={() => setSettingsOpen(true)}>
              <SlidersHorizontal />
              Settings
            </Button>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex h-14 items-center justify-between gap-3 border-b border-border px-4">
            <div className="flex items-center gap-3 lg:hidden">
              <Brand compact />
            </div>
            <p className="hidden font-mono text-xs text-muted-foreground sm:block">
              Cutler Trace
              {clock
                ? ` · ${clock.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}`
                : ""}
            </p>
            <div className="ml-auto flex items-center gap-3">
              <span className="hidden items-center gap-1.5 text-xs text-muted-foreground sm:flex">
                <span className="size-1.5 rounded-full bg-detect" />
                <span className="tabular font-mono text-detect">{liveCount}</span> live
              </span>
              {unacked > 0 && (
                <Link to="/hotlist" className="rounded-full bg-hot/15 px-2 py-0.5 font-mono text-xs text-hot">
                  {unacked} hot
                </Link>
              )}
              {isDesktopApp() ? (
                <span className="hidden rounded-full border border-detect/30 bg-detect/10 px-2 py-0.5 font-mono text-[10px] tracking-wide text-detect uppercase sm:inline">
                  Windows official
                </span>
              ) : (
                <Link
                  to="/desktop"
                  className="hidden text-xs text-muted-foreground hover:text-foreground sm:inline"
                >
                  Get Windows app
                </Link>
              )}
              <Link
                to="/analytics"
                className="text-xs text-muted-foreground hover:text-foreground lg:hidden"
              >
                Stats
              </Link>
              <Link
                to="/brief"
                className="text-xs text-muted-foreground hover:text-foreground lg:hidden"
              >
                Brief
              </Link>
              <Button
                size="icon-sm"
                variant="ghost"
                className="lg:hidden"
                onClick={() => setSettingsOpen(true)}
                aria-label="Settings"
              >
                <SlidersHorizontal />
              </Button>
              <time className="tabular font-mono text-sm" dateTime={clock?.toISOString()}>
                {clock
                  ? clock.toLocaleTimeString("en-US", { hour12: false })
                  : "--:--:--"}
              </time>
            </div>
          </header>
          <main className="min-h-0 flex-1 overflow-auto pb-20 lg:pb-0">
            {hydrated ? (
              children
            ) : (
              <div className="p-6 text-sm text-muted-foreground">Loading command center…</div>
            )}
          </main>
        </div>

        <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-border bg-card/95 lg:hidden">
          {NAV.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const active = path === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex min-h-14 flex-col items-center justify-center gap-1 text-[10px] tracking-wide uppercase",
                  active ? "text-foreground" : "text-muted-foreground",
                )}
              >
                <span className="relative">
                  <Icon className="size-5" />
                  {item.to === "/hotlist" && unacked > 0 && (
                    <span className="absolute -top-1 -right-2 rounded-full bg-hot px-1 text-[9px] text-hot-fg">
                      {unacked}
                    </span>
                  )}
                </span>
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <Sheet open={settingsOpen} onOpenChange={setSettingsOpen}>
        <SheetContent>
          <SheetTitle>Detection</SheetTitle>
          <Separator />
          <Toggle
            label="Bounding boxes"
            checked={settings.showBoxes}
            onChange={(v) => setSettings({ showBoxes: v })}
          />
          <Toggle
            label="Plate overlays"
            checked={settings.showPlates}
            onChange={(v) => setSettings({ showPlates: v })}
          />
          <Toggle
            label="Audio on hot hits"
            checked={settings.audioAlerts}
            onChange={(v) => setSettings({ audioAlerts: v })}
          />
          <div className="flex flex-col gap-2">
            <Label htmlFor="density">Scene traffic</Label>
            <input
              id="density"
              type="range"
              min={0.4}
              max={2}
              step={0.1}
              value={settings.density}
              onChange={(e) => setSettings({ density: Number(e.target.value) })}
              className="w-full accent-detect"
            />
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Simulated cameras run ALPR on-device. USB and IP feeds use motion tracking; press Identify on a USB tile to run vision analysis.
          </p>
          <Button asChild variant="secondary" className="w-full justify-start">
            <Link to="/brief" onClick={() => setSettingsOpen(false)}>
              <FileText />
              ATS MATRIX brief
            </Link>
          </Button>
        </SheetContent>
      </Sheet>
      <Toaster theme="dark" position="bottom-right" />
    </TooltipProvider>
  );
}

function Brand({ compact }: { compact?: boolean }) {
  return (
    <Link to="/" className={cn("flex items-center gap-2.5 px-4 py-4", compact && "px-0 py-0")}>
      <img src="/favicon.svg" alt="" className="size-7" />
      <span className={cn("flex flex-col", compact && "lg:hidden")}>
        <span className="text-sm font-semibold tracking-[0.22em] leading-none">RAVEN</span>
        <span className="mt-1 text-[9px] tracking-[0.18em] text-muted-foreground uppercase">ATS MATRIX</span>
      </span>
    </Link>
  );
}

function NavLink({
  to,
  label,
  icon: Icon,
  active,
  badge,
}: {
  to: string;
  label: string;
  icon: typeof LayoutGrid;
  active: boolean;
  badge: number;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link
          to={to}
          className={cn(
            "flex items-center gap-2.5 rounded-sm px-3 py-2 text-sm transition-colors duration-150",
            active ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary/70 hover:text-foreground",
          )}
        >
          <Icon className="size-4" />
          {label}
          {badge > 0 && (
            <span className="ml-auto rounded-full bg-hot px-1.5 font-mono text-[10px] text-hot-fg">{badge}</span>
          )}
        </Link>
      </TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-3 text-sm">
      {label}
      <Switch checked={checked} onCheckedChange={onChange} />
    </label>
  );
}
