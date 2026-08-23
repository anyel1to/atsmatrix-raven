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
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";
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
let serverChild = null;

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

function waitForHttp(url, timeoutMs = 60_000) {
  const started = Date.now();
  return new Promise((resolve, reject) => {
    const tick = () => {
      const req = http.get(url, (res) => {
        res.resume();
        if ((res.statusCode ?? 500) < 500) {
          resolve(url);
          return;
        }
        retry();
      });
      req.on("error", retry);
      req.setTimeout(1500, () => {
        req.destroy();
        retry();
      });
    };
    const retry = () => {
      if (Date.now() - started > timeoutMs) {
        reject(new Error("RAVEN server did not start in time"));
        return;
      }
      setTimeout(tick, 250);
    };
    tick();
  });
}

function startPackagedServer() {
  const hostScript = path.join(__dirname, "nitro-host.mjs");
  const packagedNitro = path.join(process.resourcesPath, "nitro");
  const localNitro = path.join(__dirname, "..", ".vercel", "output");
  const nitroRoot = fs.existsSync(path.join(packagedNitro, "functions"))
    ? packagedNitro
    : localNitro;
  const entry = path.join(nitroRoot, "functions", "__server.func", "index.mjs");
  if (!fs.existsSync(entry) || !fs.existsSync(hostScript)) {
    return Promise.resolve(DEV_URL);
  }
  const port = PACKAGED_PORT;
  serverChild = spawn(process.execPath, [hostScript], {
    env: {
      ...process.env,
      ELECTRON_RUN_AS_NODE: "1",
      PORT: String(port),
      NITRO_PORT: String(port),
      RAVEN_NITRO_ROOT: nitroRoot,
    },
    stdio: "ignore",
    windowsHide: true,
  });
  serverChild.on("exit", (code) => {
    if (code && mainWindow) {
      dialog.showErrorBox(PRODUCT, `The command center engine stopped (${code}).`);
    }
  });
  return waitForHttp(`http://127.0.0.1:${port}/`);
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
  if (serverChild && !serverChild.killed) serverChild.kill();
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
    const url = app.isPackaged ? await startPackagedServer() : await waitForHttp(DEV_URL, 8_000).catch(() => startPackagedServer());
    createWindow(url);
  } catch (err) {
    splashWindow?.close();
    dialog.showErrorBox(PRODUCT, err instanceof Error ? err.message : String(err));
    app.quit();
  }
});
