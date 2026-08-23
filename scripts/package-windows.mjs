#!/usr/bin/env node
/**
 * Official ATS MATRIX RAVEN Windows package:
 * 1. product icon
 * 2. vite/nitro production build (when possible)
 * 3. electron-builder portable EXE + ZIP
 * 4. copy artifacts to public/desktop for in-app download
 */
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "public", "desktop");
mkdirSync(outDir, { recursive: true });

function run(cmd, args, extra = {}) {
  console.log("$", cmd, args.join(" "));
  const r = spawnSync(cmd, args, { stdio: "inherit", cwd: root, env: process.env, ...extra });
  if (r.status !== 0) throw new Error(`${cmd} ${args.join(" ")} failed (${r.status})`);
}

function sha256(file) {
  return createHash("sha256").update(readFileSync(file)).digest("hex");
}

run("python3", ["scripts/make-desktop-icon.py"]);

try {
  const envPath = { ...process.env, PATH: `${path.join(root, "node_modules", ".bin")}:${process.env.PATH ?? ""}` };
  run("node", ["scripts/with-app-env.mjs", "vite", "build"], { env: envPath });
} catch (err) {
  console.warn("[dist:win] vite build skipped/failed — packaging Electron shell anyway:", err.message);
}

const env = {
  ...process.env,
  CSC_IDENTITY_AUTO_DISCOVERY: "false",
  ELECTRON_BUILDER_CACHE: path.join(root, ".cache", "electron-builder"),
};

try {
  run("npx", ["electron-builder", "--win", "portable", "zip", "--x64"], { env });
} catch (err) {
  console.warn("[dist:win] electron-builder failed:", err.message);
  throw err;
}

const release = path.join(root, "release");
mkdirSync(release, { recursive: true });
const files = existsSync(release) ? readdirSync(release) : [];
const copied = [];
for (const name of files) {
  if (!/\.(exe|zip)$/i.test(name)) continue;
  const src = path.join(release, name);
  const dest = path.join(outDir, name);
  copyFileSync(src, dest);
  copied.push({ name, bytes: readFileSync(src).length, sha256: sha256(src) });
}

writeFileSync(
  path.join(outDir, "latest.json"),
  JSON.stringify(
    {
      product: "ATS MATRIX RAVEN",
      company: "ATS MATRIX",
      version: "1.0.0",
      platform: "win32-x64",
      publisher: "ATS MATRIX",
      files: copied,
    },
    null,
    2,
  ),
);

const readme = `ATS MATRIX RAVEN  1.0.0
Windows Command Center  ·  Official build
Copyright © 2026 ATS MATRIX (Anyelo)

Portable EXE  —  double-click, no installer
ZIP package   —  extract, run "ATS MATRIX RAVEN.exe"

If Windows SmartScreen appears: More info → Run anyway.
This preview build is not Authenticode-signed.

Independent product. Not affiliated with Flock Safety.
`;
writeFileSync(path.join(outDir, "README.txt"), readme);
console.log("[dist:win] copied", copied);
