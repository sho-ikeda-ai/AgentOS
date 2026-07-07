#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");

const SKIP_DIRS = new Set([".git", "node_modules", "coverage", "tmp"]);
const BINARY_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".pdf", ".pptx", ".docx", ".xlsx", ".ico"]);

function rx(parts, flags) {
  return new RegExp(parts.join(""), flags || "i");
}

const BLOCKERS = [
  { id: "private-windows-user-path", re: rx(["C:", "[\\\\/]+", "Users", "[\\\\/]+", "PC", "_", "User"]) },
  { id: "private-user-name", re: rx(["Ike", "da"]) },
  { id: "private-user-profile-name", re: rx(["PC", "_", "User"]) },
  { id: "legacy-private-storage", re: rx(["\\.", "cla", "ude"]) },
  { id: "private-drive-path", re: new RegExp("\\u30de\\u30a4\\u30c9\\u30e9\\u30a4\\u30d6|" + "My" + "Drive", "i") },
  { id: "old-product-name", re: rx(["her", "mes", "(?:-base)?"]) },
  { id: "token-shape", re: rx(["(?:xo", "x[baprs]-|sk-", "proj-|sk-", "ant-|gh", "p_[A-Za-z0-9_]+)"]) },
];

function walk(dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

function rel(filePath) {
  return path.relative(ROOT, filePath).replace(/\\/g, "/");
}

function readText(filePath) {
  if (BINARY_EXTS.has(path.extname(filePath).toLowerCase())) return "";
  const stat = fs.statSync(filePath);
  if (stat.size > 2 * 1024 * 1024) return "";
  return fs.readFileSync(filePath, "utf8");
}

function audit() {
  const files = walk(ROOT, []);
  const findings = [];
  for (const file of files) {
    const relative = rel(file);
    const text = readText(file);
    const hits = [];
    for (const rule of BLOCKERS) {
      if (rule.re.test(relative) || (text && rule.re.test(text))) hits.push(rule.id);
    }
    if (hits.length) findings.push({ file: relative, hits });
  }
  const byRule = {};
  for (const finding of findings) {
    for (const hit of finding.hits) byRule[hit] = (byRule[hit] || 0) + 1;
  }
  return {
    ok: findings.length === 0,
    scanned_files: files.length,
    blocker_files: findings.length,
    by_rule: byRule,
    samples: findings.slice(0, 30),
  };
}

function print(result) {
  console.log("AgentOS public release audit");
  console.log("scanned_files=" + result.scanned_files);
  console.log("verdict=" + (result.ok ? "GO" : "NOGO"));
  console.log("blocker_files=" + result.blocker_files);
  if (!result.ok) {
    console.log("by_rule=" + JSON.stringify(result.by_rule));
    for (const sample of result.samples) {
      console.log("- " + sample.file + " [" + sample.hits.join(",") + "]");
    }
  }
}

if (require.main === module) {
  const result = audit();
  if (process.argv.includes("--json")) process.stdout.write(JSON.stringify(result, null, 2) + "\n");
  else print(result);
  process.exitCode = result.ok ? 0 : 1;
}

module.exports = { audit };
