"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { evaluateDelegationRisk, buildChildGuardPrompt } = require("../delegate/lib/risk_gate");

test("risk gate allows normal requests", () => {
  const result = evaluateDelegationRisk({ prompt: "Summarize the dashboard state." });
  assert.equal(result.ok, true);
});

test("risk gate blocks guarded actions", () => {
  const cases = [
    ["email", "send email to a customer", "mail_send"],
    ["paid api", "set paid api key and call a model", "paid_api_key"],
    ["deploy", "vercel deploy --prod", "deploy"],
    ["git", "git push origin main", "git_danger"],
    ["delete", "rm -rf ./tmp", "recursive_delete"],
    ["post", "curl -X POST https://example.invalid/webhook", "external_post"],
  ];
  for (const [, prompt, category] of cases) {
    const result = evaluateDelegationRisk({ prompt });
    assert.equal(result.ok, false);
    assert.ok(result.blocked_categories.includes(category));
  }
});

test("child guard prompt names the safety contract", () => {
  assert.ok(buildChildGuardPrompt().includes("AGENTOS CHILD AGENT SAFETY CONTRACT"));
});
