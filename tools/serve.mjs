#!/usr/bin/env node
// Zero-dependency static server for the experiment lab. Usage: node tools/serve.mjs <dir> [port]
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { gzipSync } from "node:zlib";

const root = path.resolve(process.argv[2] ?? "experiments");
const port = Number(process.argv[3] ?? 5190);
const types = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".avif": "image/avif", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".json": "application/json", ".woff2": "font/woff2" };


  createServer(async (req, res) => {
    let rel = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (rel === "/favicon.ico") { res.writeHead(204).end(); return; } // lab has no icon; keep audits free of 404 noise
    if (rel.endsWith("/")) rel += "index.html";
    const file = path.join(root, rel);
    if (!file.startsWith(root)) { res.writeHead(403).end(); return; } // no path traversal
    try {
      const body = await readFile(file);
      const head = { "content-type": types[path.extname(file)] ?? "application/octet-stream", "cache-control": "no-store", "accept-ranges": "bytes" };
      // Byte ranges: without them Chromium marks video unseekable and currentTime scrubbing silently does nothing.
      const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? "");
      if (m && (m[1] || m[2])) {
        const start = m[1] ? Number(m[1]) : Math.max(0, body.length - Number(m[2]));
        const end = m[1] && m[2] ? Math.min(Number(m[2]), body.length - 1) : body.length - 1;
        if (start > end || start >= body.length) { res.writeHead(416, { "content-range": `bytes */${body.length}` }).end(); return; }
        res.writeHead(206, { ...head, "content-range": `bytes ${start}-${end}/${body.length}`, "content-length": end - start + 1 }).end(body.subarray(start, end + 1));
        return;
      }
      // Gzip text like any real host does; uncompressed JS made throttled LCP ~1 s worse than production.
      if (/^(text|application\/json|image\/svg)/.test(head["content-type"]) && /\bgzip\b/.test(req.headers["accept-encoding"] ?? "")) {
        res.writeHead(200, { ...head, "content-encoding": "gzip", vary: "accept-encoding" }).end(gzipSync(body));
        return;
      }
      res.writeHead(200, head).end(body);
    } catch { res.writeHead(404).end("not found"); }
  }).listen(port, () => console.log(`lab: http://localhost:${port}/`));
