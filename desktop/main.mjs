import {
  app,
  BrowserWindow,
  Menu,
  Tray,
  nativeImage,
  shell,
  ipcMain,
  Notification,
  dialog,
  session,
} from "electron";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import http from "node:http";
import fs from "node:fs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PRODUCT = "ATS MATRIX RAVEN";
const VERSION = app.getVersion();
const DEV_URL = process.env.RAVEN_DEV_URL ?? "http://127.0.0.1:8080/";
const PACKAGED_PORT = Number(process.env.RAVEN_PORT ?? 47821);

let mainWindow = null;
let splashWindow = null;
let tray = null;
let engineServer = null;
const logLines = [];

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
}

app.setName(PRODUCT);
app.setAppUserModelId("com.atsmatrix.raven");

function iconPath(file) {
  const packaged = path.join(process.resourcesPath, "build", file);
  const local = path.join(__dirname, "build", file);
  return fs.existsSync(packaged) ? packaged : local;
}

function loadIcon() {
  const png = iconPath("icon.png");
  if (fs.existsSync(png)) return nativeImage.createFromPath(png);
  return nativeImage.createEmpty();
}

function createSplash() {
  splashWindow = new BrowserWindow({
    width: 520,
    height: 340,
    frame: false,
    resizable: false,
    show: true,
    center: true,
    backgroundColor: "#090b0e",
    icon: loadIcon(),
    webPreferences: { sandbox: true },
  });
  splashWindow.loadFile(path.join(__dirname, "splash.html"));
  splashWindow.on("closed", () => {
    splashWindow = null;
  });
}

function createWindow(targetUrl) {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    show: false,
    backgroundColor: "#090b0e",
    autoHideMenuBar: true,
    icon: loadIcon(),
    title: `${PRODUCT}  ·  Command Center`,
    titleBarStyle: "hidden",
    titleBarOverlay: {
      color: "#090b0e",
      symbolColor: "#e8edf2",
      height: 36,
    },
    webPreferences: {
      preload: path.join(__dirname, "preload.mjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
    },
  });

  mainWindow.setMenuBarVisibility(false);
  void mainWindow.loadURL(targetUrl);

  mainWindow.once("ready-to-show", () => {
    splashWindow?.close();
    mainWindow?.show();
    mainWindow?.focus();
  });

  mainWindow.on("closed", () => {
    mainWindow = null;
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    void shell.openExternal(url);
    return { action: "deny" };
  });
}

function buildMenu() {
  const template = [
    {
      label: "File",
      submenu: [
        { label: "Open command center", click: () => mainWindow?.show() },
        { type: "separator" },
        {
          label: "Export product brief…",
          click: () => mainWindow?.webContents.send("raven:navigate", "/brief"),
        },
        { type: "separator" },
        { role: "quit", label: "Quit RAVEN" },
      ],
    },
    {
      label: "View",
      submenu: [
        { role: "reload" },
        { role: "togglefullscreen", label: "Wall fullscreen" },
        { type: "separator" },
        { role: "resetZoom" },
        { role: "zoomIn" },
        { role: "zoomOut" },
      ],
    },
    {
      label: "Cameras",
      submenu: [
        {
          label: "Live wall",
          click: () => mainWindow?.webContents.send("raven:navigate", "/"),
        },
        {
          label: "Camera registry",
          click: () => mainWindow?.webContents.send("raven:navigate", "/cameras"),
        },
        {
          label: "Hotlist",
          click: () => mainWindow?.webContents.send("raven:navigate", "/hotlist"),
        },
      ],
    },
    {
      label: "Help",
      submenu: [
        {
          label: "ATS MATRIX product brief",
          click: () => mainWindow?.webContents.send("raven:navigate", "/brief"),
        },
        {
          label: "Windows edition",
          click: () => mainWindow?.webContents.send("raven:navigate", "/desktop"),
        },
        { type: "separator" },
        {
          label: `About ${PRODUCT}`,
          click: () => {
            dialog.showMessageBox(mainWindow ?? undefined, {
              type: "info",
              title: PRODUCT,
              message: PRODUCT,
              detail: [
                "Street-level vehicle intelligence",
                "Command Center edition for Windows",
                `Version ${VERSION}`,
                "",
                "Copyright © 2026 ATS MATRIX (Anyelo)",
                "All rights reserved.",
                "",
                "Independent product. Not affiliated with Flock Safety.",
              ].join("\n"),
            });
          },
        },
      ],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

function createTray() {
  const icon = loadIcon().resize({ width: 16, height: 16 });
  tray = new Tray(icon.isEmpty() ? nativeImage.createEmpty() : icon);
  tray.setToolTip(PRODUCT);
  tray.setContextMenu(
    Menu.buildFromTemplate([
      { label: "Open command center", click: () => mainWindow?.show() },
      { type: "separator" },
      { label: "Quit", click: () => app.quit() },
    ]),
  );
  tray.on("click", () => mainWindow?.show());
}

function engineLog(msg) {
  const line = `[${new Date().toISOString()}] ${msg instanceof Error ? (msg.stack ?? msg.message) : String(msg)}`;
  logLines.push(line);
  if (logLines.length > 200) logLines.shift();
  try {
    const dir = app.getPath("userData");
    fs.mkdirSync(dir, { recursive: true });
    fs.appendFileSync(path.join(dir, "engine.log"), `${line}\n`);
  } catch {
    /* ignore */
  }
}

function waitForHttp(url, timeoutMs = 20_000) {
  const started = Date.now();
  return new Promise((resolve, reject) => {
    const tick = () => {
      const req = http.get(url, (res) => {
        res.resume();
        resolve(url);
      });
      req.on("error", retry);
      req.setTimeout(1500, () => {
        req.destroy();
        retry();
      });
    };
    const retry = () => {
      if (Date.now() - started > timeoutMs) {
        reject(new Error(`RAVEN engine did not answer at ${url}`));
        return;
      }
      setTimeout(tick, 200);
    };
    tick();
  });
}

async function startPackagedServer() {
  const packagedNitro = path.join(process.resourcesPath, "nitro");
  const localNitro = path.join(__dirname, "..", ".vercel", "output");
  const nitroRoot = fs.existsSync(path.join(packagedNitro, "functions"))
    ? packagedNitro
    : localNitro;
  const extraHost = path.join(process.resourcesPath, "engine", "nitro-host.mjs");
  const localHost = path.join(__dirname, "nitro-host.mjs");
  const hostPath = fs.existsSync(extraHost) ? extraHost : localHost;
  const port = PACKAGED_PORT;

  engineLog(`host=${hostPath}`);
  engineLog(`nitro=${nitroRoot}`);
  engineLog(`port=${port}`);

  const mod = await import(pathToFileURL(hostPath).href);
  engineServer = await mod.startRavenEngine({
    nitroRoot,
    port,
    log: engineLog,
  });
  await waitForHttp(`http://127.0.0.1:${port}/__raven/health`, 12_000);
  return `http://127.0.0.1:${port}/`;
}

ipcMain.on("raven:hot", (_event, payload) => {
  if (!Notification.isSupported()) return;
  const plate = payload?.plate ?? "PLATE";
  const n = new Notification({
    title: "RAVEN hot hit",
    body: `${plate}  ·  ${payload?.cameraName ?? "camera"}  ·  ${payload?.reason ?? "watchlist"}`,
    icon: loadIcon(),
    urgency: "critical",
  });
  n.on("click", () => {
    mainWindow?.show();
    mainWindow?.webContents.send("raven:navigate", "/hotlist");
  });
  n.show();
});

app.on("second-instance", () => {
  if (mainWindow) {
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.show();
    mainWindow.focus();
  }
});

app.on("window-all-closed", () => {
  app.quit();
});

app.on("before-quit", () => {
  try {
    engineServer?.close();
  } catch {
    /* ignore */
  }
});

app.whenReady().then(async () => {
  session.defaultSession.setPermissionRequestHandler((_wc, permission, callback) => {
    callback(["media", "notifications", "display-capture"].includes(permission));
  });
  session.defaultSession.setPermissionCheckHandler((_wc, permission) =>
    ["media", "notifications", "display-capture", "geolocation"].includes(permission),
  );

  buildMenu();
  createSplash();
  createTray();

  try {
    const url = app.isPackaged
      ? await startPackagedServer()
      : await waitForHttp(DEV_URL, 8_000).catch(() => startPackagedServer());
    createWindow(url);
  } catch (err) {
    splashWindow?.close();
    const detail = [
      err instanceof Error ? err.message : String(err),
      "",
      ...logLines.slice(-12),
    ].join("\n");
    dialog.showErrorBox(PRODUCT, detail);
    app.quit();
  }
});
