"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { buildPayload, writeDashboardData } = require("../scripts/build-dashboard-data");

test("build dashboard payload from sanitized demo data", () => {
  const payload = buildPayload();
  assert.equal(payload.app, "AgentOS");
  assert.equal(payload.staff.length, 5);
  assert.equal(payload.mailbox.length, 3);
  assert.equal(payload.learning.length, 2);
  assert.equal(payload.deliverables.length, 2);
});

test("write dashboard data as executable browser script", () => {
  const target = writeDashboardData(buildPayload());
  const code = fs.readFileSync(target, "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: path.basename(target) });
  assert.equal(sandbox.window.AGENTOS_DATA.app, "AgentOS");
});
