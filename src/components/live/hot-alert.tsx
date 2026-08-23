import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";
import { useRaven } from "@/lib/store";
import { playHotPing } from "@/lib/motion";
import { formatPlate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function HotAlert() {
  const alert = useRaven((s) => s.alerts.find((a) => !a.acked));
  const audio = useRaven((s) => s.settings.audioAlerts);
  const ackAlert = useRaven((s) => s.ackAlert);
  const lastId = useRef<string | null>(null);

  useEffect(() => {
    if (!alert || alert.id === lastId.current) return;
    lastId.current = alert.id;
    if (audio) playHotPing();
  }, [alert, audio]);

  if (!alert) return null;

  return (
    <div
      role="alert"
      className="flex flex-col gap-3 rounded-md border border-hot/40 bg-hot/10 p-3 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-3">
        <ShieldAlert className="mt-0.5 size-5 shrink-0 text-hot" />
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-mono text-lg font-semibold tracking-wide">{formatPlate(alert.plate)}</p>
            <Badge variant="hot">{alert.severity}</Badge>
          </div>
          <p className="text-sm text-foreground">{alert.reason}</p>
          <p className="text-xs text-muted-foreground">{alert.cameraName}</p>
        </div>
      </div>
      <div className="flex gap-2">
        <Button asChild variant="secondary" size="sm">
          <Link to="/reads">Open read</Link>
        </Button>
        <Button size="sm" onClick={() => ackAlert(alert.id)}>
          Acknowledge
        </Button>
      </div>
    </div>
  );
}
