import { createFileRoute } from "@tanstack/react-router";
import { Check, Download, Monitor, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { isDesktopApp } from "@/lib/desktop";

export const Route = createFileRoute("/desktop")({ component: DesktopPage });

const VERSION = "1.0.0";
const ZIP = `/desktop/ATS-MATRIX-RAVEN-${VERSION}-win.zip`;
const GITHUB_RELEASE =
  "https://github.com/anyel1to/ATSMATRIX-SYSTEM-TRACKER-ALPR/releases/latest";
const GITHUB_ZIP = `https://github.com/anyel1to/ATSMATRIX-SYSTEM-TRACKER-ALPR/releases/download/v${VERSION}/ATS-MATRIX-RAVEN-${VERSION}-win.zip`;
const SHA256 = "2d6d12190cba973a021651b5acaf9b8dc6748b8edff93833dcf2c881fdb6324c";

const SPECS = [
  ["Edition", "Command Center for Windows"],
  ["Build", `RAVEN ${VERSION} · official`],
  ["OS", "Windows 10 / 11 · 64-bit"],
  ["Publisher", "ATS MATRIX"],
  ["App ID", "com.atsmatrix.raven"],
  ["License", "ATS MATRIX Product License"],
];

const INCLUDED = [
  "Native window, splash, and system tray",
  "USB webcam access (video only — no mic)",
  "IP cameras: HLS, snapshot, MJPEG",
  "Windows toast on hotlist hits",
  "Single-instance lock — one command center",
  "Wall fullscreen for a duty monitor",
  "English and Spanish installer languages",
];

export function DesktopPage() {
  const running = isDesktopApp();

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 p-4 lg:p-8">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <p className="text-xs tracking-[0.22em] text-muted-foreground uppercase">
            ATS MATRIX · official runtime
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight">
            RAVEN for Windows
          </h1>
          <p className="mt-3 max-w-xl text-muted-foreground">
            The command center as a signed-style desktop application. Double-click.
            Fullscreen wall. USB cameras. Hot hits as Windows notifications. Not a
            browser tab.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Badge>Windows x64</Badge>
            <Badge>v{VERSION}</Badge>
            <Badge>ATS MATRIX</Badge>
            {running && <Badge variant="live">Running official EXE</Badge>}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button asChild>
              <a href={ZIP} download>
                <Download />
                Download Windows ZIP
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a href={GITHUB_ZIP}>
                GitHub Release
              </a>
            </Button>
          </div>
          <p className="mt-3 max-w-xl text-xs leading-relaxed text-muted-foreground">
            Extract and run <span className="font-mono text-foreground">ATS-MATRIX-RAVEN.exe</span>.
            Windows 10/11 x64. If SmartScreen warns: More info → Run anyway (unsigned ATS MATRIX
            preview). SHA-256 {SHA256.slice(0, 16)}… ·{" "}
            <a className="underline" href={GITHUB_RELEASE}>
              github.com/anyel1to/ATSMATRIX-SYSTEM-TRACKER-ALPR
            </a>
            . Independent product — not affiliated with Flock Safety.
          </p>
        </div>

        <WindowChrome />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-md border border-border bg-card p-5">
          <h2 className="flex items-center gap-2 text-sm font-medium">
            <Monitor className="size-4 text-detect" />
            What ships in the EXE
          </h2>
          <ul className="mt-4 space-y-2">
            {INCLUDED.map((item) => (
              <li key={item} className="flex gap-2 text-sm text-muted-foreground">
                <Check className="mt-0.5 size-4 shrink-0 text-detect" />
                {item}
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-md border border-border bg-card p-5">
          <h2 className="flex items-center gap-2 text-sm font-medium">
            <Shield className="size-4 text-detect" />
            Build identity
          </h2>
          <dl className="mt-4 space-y-2">
            {SPECS.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-border/60 py-1.5 text-sm last:border-0">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="text-right font-mono text-xs">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section className="rounded-md border border-border bg-card p-5">
        <h2 className="text-sm font-medium">Install</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Download the Windows ZIP (162 MB).</li>
          <li>Extract the folder. Run <span className="font-mono text-foreground">ATS-MATRIX-RAVEN.exe</span>.</li>
          <li>If SmartScreen appears: More info → Run anyway (unsigned ATS MATRIX preview).</li>
          <li>Grant camera access when connecting a USB webcam.</li>
          <li>Pin to the taskbar. Use View → Wall fullscreen on the duty monitor.</li>
        </ol>
      </section>
    </div>
  );
}

function WindowChrome() {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-[#090b0e] shadow-soft">
      <div className="flex h-9 items-center justify-between border-b border-border px-3">
        <span className="text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
          ATS MATRIX RAVEN · Command Center
        </span>
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-secondary" />
          <span className="size-2.5 rounded-full bg-secondary" />
          <span className="size-2.5 rounded-full bg-hot/80" />
        </span>
      </div>
      <div className="grid grid-cols-[4.5rem_1fr] gap-px bg-border">
        <div className="bg-card p-3">
          <div className="text-[9px] tracking-[0.2em] text-muted-foreground">RAVEN</div>
          <div className="mt-3 space-y-2">
            {["Live", "Reads", "Hot", "Map"].map((l) => (
              <div key={l} className="h-6 rounded-sm bg-secondary/80" />
            ))}
          </div>
        </div>
        <div className="bg-background p-3">
          <div className="grid grid-cols-2 gap-2">
            <div className="aspect-video rounded-sm bg-card" />
            <div className="aspect-video rounded-sm bg-card" />
            <div className="aspect-video rounded-sm bg-card" />
            <div className="aspect-video rounded-sm bg-card" />
          </div>
        </div>
      </div>
    </div>
  );
}
