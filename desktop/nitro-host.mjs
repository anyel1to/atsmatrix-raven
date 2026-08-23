/**
 * Local Node host for the Vercel-preset Nitro build.
 * Imported by the Windows EXE (same process) so it cannot fail to spawn.
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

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

export async function startRavenEngine({ nitroRoot, port, log = console.log }) {
  if (!nitroRoot) throw new Error("RAVEN engine: nitroRoot missing");
  const staticDir = path.join(nitroRoot, "static");
  const serverEntry = path.join(nitroRoot, "functions", "__server.func", "index.mjs");
  if (!fs.existsSync(serverEntry)) {
    throw new Error(`RAVEN engine not found:\n${serverEntry}`);
  }

  log(`loading ${serverEntry}`);
  const nitro = await import(pathToFileURL(serverEntry).href);
  const fetchHandler = nitro.default?.fetch ?? nitro.fetch;
  if (typeof fetchHandler !== "function") {
    throw new Error("RAVEN engine has no fetch handler");
  }

  function tryStatic(urlPath) {
    const clean = decodeURIComponent((urlPath ?? "/").split("?")[0] ?? "/");
    if (clean === "/__raven/health") return { health: true };
    const rel = clean === "/" ? "index.html" : clean.replace(/^\/+/, "");
    const file = path.normalize(path.join(staticDir, rel));
    if (!file.startsWith(path.normalize(staticDir))) return null;
    if (!fs.existsSync(file) || !fs.statSync(file).isFile()) return null;
    return { file };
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
      const hit = tryStatic(req.url ?? "/");
      if (hit?.health) {
        res.setHeader("content-type", "application/json");
        res.end(JSON.stringify({ ok: true, product: "ATS MATRIX RAVEN" }));
        return;
      }
      if (hit?.file && ((req.method ?? "GET") === "GET" || req.method === "HEAD")) {
        const ext = path.extname(hit.file).toLowerCase();
        res.setHeader("content-type", mime[ext] ?? "application/octet-stream");
        if (req.method === "HEAD") {
          res.end();
          return;
        }
        fs.createReadStream(hit.file).pipe(res);
        return;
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
        res.end(Buffer.from(await response.arrayBuffer()));
      } else {
        res.end();
      }
    } catch (err) {
      log(err);
      res.statusCode = 500;
      res.setHeader("content-type", "text/plain; charset=utf-8");
      res.end(err instanceof Error ? err.message : "RAVEN engine error");
    }
  });

  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, "127.0.0.1", () => {
      server.removeListener("error", reject);
      resolve(undefined);
    });
  });
  log(`RAVEN engine http://127.0.0.1:${port}`);
  return server;
}

const invoked = process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;
if (invoked) {
  const nitroRoot = process.env.RAVEN_NITRO_ROOT;
  const port = Number(process.env.PORT ?? process.env.NITRO_PORT ?? 47821);
  startRavenEngine({ nitroRoot, port }).catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
