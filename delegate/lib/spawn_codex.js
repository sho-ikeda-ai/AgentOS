"use strict";

const { spawn, spawnSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const AUTH_ERROR_RE = /please run \/login|not logged in|401|unauthorized|oauth.*expired|authentication|login.*expired/i;

function resolveCodex() {
  if (process.env.CODEX_CMD && fs.existsSync(process.env.CODEX_CMD)) return process.env.CODEX_CMD;
  const candidates = [
    path.join(process.env.APPDATA || "", "npm", "codex.cmd"),
    path.join(os.homedir(), "AppData", "Roaming", "npm", "codex.cmd"),
  ];
  for (const candidate of candidates) {
    if (candidate && fs.existsSync(candidate)) return candidate;
  }
  return "codex";
}

function buildChildEnv() {
  const env = { ...process.env };
  delete env.OPENAI_API_KEY;
  delete env.OPENAI_ORG_ID;
  delete env.OPENAI_PROJECT;
  delete env.OPENAI_BASE_URL;
  delete env.ANTHROPIC_API_KEY;
  delete env.ANTHROPIC_AUTH_TOKEN;
  delete env.ANTHROPIC_BASE_URL;
  return env;
}

function killTree(pid) {
  try {
    spawnSync("taskkill", ["/T", "/F", "/PID", String(pid)], { windowsHide: true, timeout: 15000 });
  } catch (_) {
    // Best effort on Windows. Non-Windows child cleanup is handled by process close/timeout.
  }
}

function shellQuote(value) {
  return '"' + String(value).replace(/"/g, '\\"') + '"';
}

function runCodex(opts) {
  const prompt = String((opts && opts.prompt) || "");
  const cwd = path.resolve((opts && opts.cwd) || process.cwd());
  const timeoutMs = Math.min((opts && opts.timeoutMs) || 300000, 1800000);
  const lastMessagePath = path.join(
    os.tmpdir(),
    "agentos-codex-last-" + Date.now() + "-" + Math.floor(Math.random() * 1e6) + ".txt"
  );
  const codex = resolveCodex();
  const cmdline = [
    shellQuote(codex),
    "exec",
    "--skip-git-repo-check",
    "--ephemeral",
    "--sandbox",
    "workspace-write",
    "--color",
    "never",
    "--output-last-message",
    shellQuote(lastMessagePath),
    "--cd",
    shellQuote(cwd),
    "-",
  ].join(" ");

  return new Promise((resolve) => {
    const started = Date.now();
    let out = "";
    let err = "";
    let timedOut = false;
    const child = spawn(cmdline, {
      shell: true,
      windowsHide: true,
      stdio: ["pipe", "pipe", "pipe"],
      env: buildChildEnv(),
    });
    const timer = setTimeout(() => {
      timedOut = true;
      killTree(child.pid);
    }, timeoutMs);
    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (chunk) => { out += chunk; });
    child.stderr.on("data", (chunk) => { err += chunk; });
    child.on("error", (error) => {
      clearTimeout(timer);
      resolve({
        ok: false,
        code: null,
        out,
        err: String((error && error.message) || error),
        lastMessage: "",
        authError: false,
        durationS: (Date.now() - started) / 1000,
        timedOut,
      });
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      let lastMessage = "";
      try {
        lastMessage = fs.readFileSync(lastMessagePath, "utf8");
      } catch (_) {}
      try {
        fs.unlinkSync(lastMessagePath);
      } catch (_) {}
      const authError = AUTH_ERROR_RE.test(out + "\n" + err);
      resolve({
        ok: code === 0 && !timedOut && !authError,
        code,
        out,
        err,
        lastMessage,
        authError,
        durationS: Math.round((Date.now() - started) / 100) / 10,
        timedOut,
      });
    });
    child.stdin.write(prompt, "utf8");
    child.stdin.end();
  });
}

module.exports = { runCodex, buildChildEnv, resolveCodex };
