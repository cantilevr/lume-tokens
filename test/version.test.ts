import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";

const version = (...args: string[]) => {
  const run = spawnSync("scripts/version.sh", args, { encoding: "utf8" });
  return { ok: run.status === 0, out: run.stdout };
};

test("needs exactly one release label", () => {
  assert.equal(version("").ok, false);
  assert.equal(version("bug,documentation").ok, false);
  assert.equal(version("minor,patch").ok, false);
  assert.equal(version("bug,patch").ok, true);
});

test("the first release is 0.1.0", () => {
  assert.equal(version("major").out, "bump=major\nversion=0.1.0\n");
  assert.equal(version("patch").out, "bump=patch\nversion=0.1.0\n");
});

test("later releases take the label bump", () => {
  assert.equal(version("major", "v1.2.3").out, "bump=major\nversion=2.0.0\n");
  assert.equal(version("minor", "v1.2.3").out, "bump=minor\nversion=1.3.0\n");
  assert.equal(version("patch", "v1.2.3").out, "bump=patch\nversion=1.2.4\n");
});

test("no-release releases nothing", () => {
  assert.equal(version("no-release").out, "bump=no-release\nversion=\n");
  assert.equal(version("no-release", "v1.2.3").out, "bump=no-release\nversion=\n");
});
