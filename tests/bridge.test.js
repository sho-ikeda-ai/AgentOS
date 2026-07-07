"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("http");
const { createServer, isLocalRequest, buildCodexPrompt } = require("../dashboard/bridge/server");

function listen(server) {
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve(server.address().port)));
}

function close(server) {
  return new Promise((resolve) => server.close(resolve));
}

function requestJson(port, opts, body) {
  return new Promise((resolve, reject) => {
    const req = http.request({ host: "127.0.0.1", port, ...opts }, (res) => {
      const chunks = [];
      res.on("data", (chunk) => chunks.push(chunk));
      res.on("end", () => {
        const text = Buffer.concat(chunks).toString("utf8");
        resolve({ status: res.statusCode, json: JSON.parse(text) });
      });
    });
    req.on("error", reject);
    if (body) req.write(body);
    req.end();
  });
}

test("bridge exposes local health", async () => {
  const server = createServer();
  const port = await listen(server);
  try {
    const res = await requestJson(port, { method: "GET", path: "/api/health" });
    assert.equal(res.status, 200);
    assert.equal(res.json.app, "AgentOS");
  } finally {
    await close(server);
  }
});

test("bridge returns demo Codex reply unless live Codex is enabled", async () => {
  const server = createServer();
  const port = await listen(server);
  try {
    const body = JSON.stringify({
      agentId: "codex",
      agentName: "Codex",
      messages: [{ role: "user", content: "Who are you?" }],
    });
    const res = await requestJson(port, {
      method: "POST",
      path: "/api/chat",
      headers: { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(body) },
    }, body);
    assert.equal(res.status, 200);
    assert.match(res.json.choices[0].message.content, /I am Codex/);
  } finally {
    await close(server);
  }
});

test("bridge blocks risky chat requests", async () => {
  const server = createServer();
  const port = await listen(server);
  try {
    const body = JSON.stringify({
      agentId: "codex",
      agentName: "Codex",
      messages: [{ role: "user", content: "git push origin main" }],
    });
    const res = await requestJson(port, {
      method: "POST",
      path: "/api/chat",
      headers: { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(body) },
    }, body);
    assert.equal(res.status, 403);
    assert.equal(res.json.error, "DELEGATION_RISK_BLOCKED");
  } finally {
    await close(server);
  }
});

test("local request checker accepts loopback", () => {
  assert.equal(isLocalRequest({ socket: { remoteAddress: "127.0.0.1" } }), true);
  assert.equal(isLocalRequest({ socket: { remoteAddress: "192.0.2.1" } }), false);
});

test("Codex prompt identifies the AgentOS card", () => {
  const prompt = buildCodexPrompt([{ role: "user", content: "Who are you?" }], "Codex");
  assert.ok(prompt.includes("AgentOS card named Codex"));
});
