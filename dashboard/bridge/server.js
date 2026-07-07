#!/usr/bin/env node
"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const { runCodex } = require("../../delegate/lib/spawn_codex");
const { evaluateDelegationRisk, buildChildGuardPrompt } = require("../../delegate/lib/risk_gate");

const HOST = "127.0.0.1";
const PORT = Number(process.env.AGENTOS_PORT || 8643);
const ROOT = path.resolve(__dirname, "..");
const REPO_ROOT = path.resolve(__dirname, "..", "..");
const MAX_BODY_BYTES = 1024 * 1024;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
};

function isLocalRequest(req) {
  const addr = req.socket && req.socket.remoteAddress;
  return addr === "127.0.0.1" || addr === "::1" || addr === "::ffff:127.0.0.1";
}

function readBody(req, maxBytes) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error("request too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function sendJson(res, status, body) {
  const text = JSON.stringify(body);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(text),
  });
  res.end(text);
}

function chatCompletion(content) {
  return { choices: [{ message: { role: "assistant", content: String(content || "") } }] };
}

function safeJoin(root, urlPath) {
  const decoded = decodeURIComponent((urlPath || "/").split("?")[0]);
  const rel = decoded === "/" ? "index.html" : decoded.replace(/^\/+/, "");
  const full = path.resolve(root, rel);
  if (!full.startsWith(root + path.sep) && full !== root) return null;
  return full;
}

function serveStatic(req, res) {
  const filePath = safeJoin(ROOT, req.url || "/");
  if (!filePath) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("Not Found");
      return;
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(filePath).toLowerCase()] || "application/octet-stream" });
    if (req.method === "HEAD") res.end();
    else res.end(data);
  });
}

function newestUserText(messages) {
  for (let i = messages.length - 1; i >= 0; i--) {
    const item = messages[i] || {};
    if (item.role === "user" && typeof item.content === "string") return item.content;
  }
  return "";
}

function buildCodexPrompt(messages, agentName) {
  const history = (Array.isArray(messages) ? messages : []).slice(-20);
  const lines = [
    buildChildGuardPrompt(),
    "",
    "You are the AgentOS card named " + (agentName || "Codex") + ".",
    "Reply concisely. If you are Codex, identify yourself as Codex when asked.",
    "Do not claim to be a different product or private orchestrator.",
    "",
    "Conversation:",
  ];
  for (const msg of history) {
    if (!msg || typeof msg.content !== "string") continue;
    const role = msg.role === "assistant" ? "assistant" : "user";
    lines.push("[" + role + "] " + msg.content.trim());
  }
  lines.push("", "Answer the newest user message.");
  return lines.join("\n");
}

async function handleChat(req, res) {
  let payload;
  try {
    const body = await readBody(req, MAX_BODY_BYTES);
    payload = JSON.parse(body.toString("utf8"));
  } catch (_) {
    sendJson(res, 400, { ok: false, error: "invalid json" });
    return;
  }

  const messages = Array.isArray(payload.messages) ? payload.messages : [];
  const agentId = String(payload.agentId || "");
  const agentName = String(payload.agentName || agentId || "AgentOS");
  const userText = newestUserText(messages);
  const risk = evaluateDelegationRisk({ prompt: userText });
  if (!risk.ok) {
    sendJson(res, 403, { ok: false, error: risk.reason, message: risk.message, blocked_categories: risk.blocked_categories });
    return;
  }

  if (agentId === "codex" && process.env.AGENTOS_ENABLE_CODEX === "1") {
    const result = await runCodex({
      prompt: buildCodexPrompt(messages, agentName),
      cwd: REPO_ROOT,
      timeoutMs: Number(process.env.AGENTOS_CODEX_TIMEOUT_MS || 240000),
    });
    if (!result.ok || !String(result.lastMessage || "").trim()) {
      const message = result.authError ? "Codex is not logged in." :
        result.timedOut ? "Codex timed out." :
        "Codex execution failed.";
      sendJson(res, 502, { ok: false, error: "codex unavailable", message });
      return;
    }
    sendJson(res, 200, chatCompletion(result.lastMessage.trim()));
    return;
  }

  const demoReply = agentId === "codex"
    ? "I am Codex. In this public demo, live Codex delegation is disabled until AGENTOS_ENABLE_CODEX=1 is set."
    : "AgentOS demo reply from " + agentName + ". Connect this card to your own adapter when you are ready.";
  sendJson(res, 200, chatCompletion(demoReply));
}

function requestHandler(req, res) {
  if (!isLocalRequest(req)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  const urlPath = (req.url || "/").split("?")[0];
  if (req.method === "GET" && urlPath === "/api/health") {
    sendJson(res, 200, { ok: true, app: "AgentOS", codex_enabled: process.env.AGENTOS_ENABLE_CODEX === "1" });
    return;
  }
  if (req.method === "POST" && urlPath === "/api/chat") {
    handleChat(req, res);
    return;
  }
  if (req.method === "GET" || req.method === "HEAD") {
    serveStatic(req, res);
    return;
  }
  res.writeHead(405);
  res.end("Method Not Allowed");
}

function createServer() {
  return http.createServer(requestHandler);
}

function run() {
  const server = createServer();
  server.listen(PORT, HOST, () => {
    process.stdout.write("[AgentOS] listening on http://" + HOST + ":" + PORT + "\n");
  });
  return server;
}

if (require.main === module) run();

module.exports = {
  createServer,
  isLocalRequest,
  buildCodexPrompt,
};
