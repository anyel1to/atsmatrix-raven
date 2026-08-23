import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("ravenDesktop", {
  edition: "windows",
  product: "ATS MATRIX RAVEN",
  company: "ATS MATRIX",
  version: "1.0.1",
  platform: process.platform,
  hotAlert(payload) {
    ipcRenderer.send("raven:hot", payload);
  },
  onNavigate(handler) {
    const listen = (_event, path) => handler(path);
    ipcRenderer.on("raven:navigate", listen);
    return () => ipcRenderer.removeListener("raven:navigate", listen);
  },
});
