"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { audit } = require("../scripts/public-release-audit");

test("public release audit passes for the clean AgentOS tree", () => {
  const result = audit();
  assert.equal(result.ok, true, JSON.stringify(result.samples, null, 2));
});
