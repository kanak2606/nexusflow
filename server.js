import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runWorkflowJob, listJobs } from "./agent/gemini-runner.js";
import { searchSkills } from "./agent/skill-sync.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, "dist");
const PUBLIC_DIR = fs.existsSync(DIST_DIR) ? DIST_DIR : path.join(__dirname, "public");
const PORT = Number(process.env.PORT || 3456);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml"
};

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1_000_000) req.destroy();
    });
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://localhost:${PORT}`);

  if (url.pathname === "/api/health" && req.method === "GET") {
    return sendJson(res, 200, { ok: true, service: "nexusflow" });
  }

  if (url.pathname === "/api/skills/search" && req.method === "GET") {
    const q = url.searchParams.get("q") || "";
    return sendJson(res, 200, { query: q, skills: searchSkills(q) });
  }

  if (url.pathname === "/api/agent/jobs" && req.method === "GET") {
    return sendJson(res, 200, { jobs: listJobs() });
  }

  if (url.pathname === "/api/agent/run" && req.method === "POST") {
    try {
      const body = await readBody(req);
      const job = await runWorkflowJob(body.workflow || {});
      return sendJson(res, 200, job);
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  // Static files
  const safePath = url.pathname === "/" ? "/index.html" : url.pathname;
  const fullPath = path.normalize(path.join(PUBLIC_DIR, safePath));
  if (!fullPath.startsWith(PUBLIC_DIR) || !fs.existsSync(fullPath)) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Not Found");
  }

  const ext = path.extname(fullPath);
  res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
  fs.createReadStream(fullPath).pipe(res);
});

server.listen(PORT, () => {
  console.log(`NexusFlow server running at http://localhost:${PORT}`);
});
