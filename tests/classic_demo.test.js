"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), "utf8");
}

test("classic public demo is static and linked from the root page", () => {
  const root = read("index.html");
  const classic = read("dashboard/classic.html");
  assert.match(root, /dashboard\/classic\.html/);
  assert.match(classic, /classic-data\.js/);
  assert.doesNotMatch(classic, /\/api\/chat|\/api\/collab|127\.0\.0\.1|localhost/i);
});

test("classic public demo data contains projects and no private runtime paths", () => {
  const data = read("dashboard/classic-data.js");
  const classic = read("dashboard/classic.html");
  assert.match(data, /AgentOS live collaboration proof/);
  assert.match(classic, /Core Brain Set/);
  const privateProfile = ["PC", "_", "User"].join("");
  const privateDrive = ["My", "Drive"].join("");
  const legacyStore = ["\\.", "cla", "ude"].join("");
  const oldName = ["her", "mes"].join("");
  const forbidden = new RegExp(["C:\\\\", privateProfile, privateDrive, legacyStore, oldName].join("|"), "i");
  assert.doesNotMatch(data + "\n" + classic, forbidden);
});
