#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");

function readJson(rel, fallback) {
  try {
    return JSON.parse(fs.readFileSync(path.join(ROOT, rel), "utf8"));
  } catch (_) {
    return fallback;
  }
}

function faceFor(agentId, staff) {
  const agent = staff.find((item) => item.id === agentId);
  return {
    id: agentId || "unknown",
    name: agent ? agent.name : agentId || "Unknown",
    accent: agent ? agent.accent : "#64748b",
  };
}

function buildPayload() {
  const config = readJson("examples/agents.config.example.json", { staff: [] });
  const staff = config.staff || [];
  const mailbox = readJson("state/demo/mailbox.json", [])
    .slice()
    .sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")))
    .map((item) => ({
      ...item,
      from_face: faceFor(item.from, staff),
      to_face: faceFor(item.to, staff),
    }));
  const learning = readJson("state/demo/learning.json", [])
    .slice()
    .sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")));
  const deliverables = readJson("state/demo/deliverables.json", [])
    .slice()
    .sort((a, b) => String(b.completed_at || "").localeCompare(String(a.completed_at || "")));

  return {
    app: "AgentOS",
    generated_at: process.env.AGENTOS_GENERATED_AT || "2026-07-07T09:35:00.000Z",
    counts: {
      staff: staff.length,
      active: staff.filter((agent) => agent.mode === "resident" || agent.mode === "scheduled").length,
      mailbox: mailbox.length,
      learning: learning.length,
      deliverables: deliverables.length,
    },
    staff,
    mailbox,
    learning,
    deliverables,
  };
}

function writeDashboardData(payload) {
  const target = path.join(ROOT, "dashboard", "data.js");
  const body = "window.AGENTOS_DATA = " + JSON.stringify(payload, null, 2) + ";\n";
  fs.writeFileSync(target, body, "utf8");
  return target;
}

if (require.main === module) {
  const target = writeDashboardData(buildPayload());
  process.stdout.write("[AgentOS] wrote " + path.relative(ROOT, target) + "\n");
}

module.exports = { buildPayload, writeDashboardData };
