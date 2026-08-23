/**
 * Local Node host for the Vercel-preset Nitro build.
 * Used by the Windows EXE (ELECTRON_RUN_AS_NODE).
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const port = Number(process.env.PORT ?? process.env.NITRO_PORT ?? 47821);
const nitroRoot = process.env.RAVEN_NITRO_ROOT;
if (!nitroRoot) {
  console.error("RAVEN_NITRO_ROOT is required");
  process.exit(1);
}

const staticDir = path.join(nitroRoot, "static");
const serverEntry = path.join(nitroRoot, "functions", "__server.func", "index.mjs");
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json",
};

const nitro = await import(pathToFileURL(serverEntry).href);
const fetchHandler = nitro.default?.fetch ?? nitro.fetch;
if (typeof fetchHandler !== "function") {
  console.error("Nitro entry has no fetch handler");
  process.exit(1);
}

function tryStatic(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0] ?? "/");
  const rel = clean === "/" ? "index.html" : clean.replace(/^\/+/, "");
  const file = path.normalize(path.join(staticDir, rel));
  if (!file.startsWith(staticDir)) return null;
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return null;
  return file;
}

async function toRequest(req) {
  const url = `http://127.0.0.1:${port}${req.url ?? "/"}`;
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (value === undefined) continue;
    headers.set(key, Array.isArray(value) ? value.join(", ") : String(value));
  }
  const method = req.method ?? "GET";
  const hasBody = method !== "GET" && method !== "HEAD";
  return new Request(url, {
    method,
    headers,
    body: hasBody ? req : undefined,
    duplex: hasBody ? "half" : undefined,
  });
}

const server = http.createServer(async (req, res) => {
  try {
    if ((req.method ?? "GET") === "GET" || (req.method ?? "") === "HEAD") {
      const file = tryStatic(req.url ?? "/");
      if (file) {
        const ext = path.extname(file).toLowerCase();
        res.setHeader("content-type", mime[ext] ?? "application/octet-stream");
        if (req.method === "HEAD") {
          res.end();
          return;
        }
        fs.createReadStream(file).pipe(res);
        return;
      }
    }
    const request = await toRequest(req);
    const response = await fetchHandler(request, {});
    res.statusCode = response.status;
    response.headers.forEach((value, key) => {
      if (key.toLowerCase() === "set-cookie") return;
      res.setHeader(key, value);
    });
    const cookies =
      typeof response.headers.getSetCookie === "function" ? response.headers.getSetCookie() : [];
    for (const cookie of cookies) res.appendHeader("set-cookie", cookie);
    if (response.body) {
      const buf = Buffer.from(await response.arrayBuffer());
      res.end(buf);
    } else {
      res.end();
    }
  } catch (err) {
    res.statusCode = 500;
    res.setHeader("content-type", "text/plain; charset=utf-8");
    res.end(err instanceof Error ? err.message : "RAVEN engine error");
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`RAVEN engine http://127.0.0.1:${port}`);
});
