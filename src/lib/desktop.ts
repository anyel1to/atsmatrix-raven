export type RavenDesktop = {
  edition: "windows";
  product: string;
  company: string;
  version: string;
  platform: string;
  hotAlert: (payload: {
    plate: string;
    cameraName?: string;
    reason?: string;
  }) => void;
  onNavigate: (handler: (path: string) => void) => () => void;
};

declare global {
  interface Window {
    ravenDesktop?: RavenDesktop;
  }
}

export function isDesktopApp() {
  return typeof window !== "undefined" && Boolean(window.ravenDesktop);
}
