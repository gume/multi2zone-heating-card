import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";

/**
 * The bundle prints its version and exposes it on `window`, which is how a stale
 * resource file is told apart from a broken card.  That only helps if the number
 * is the one that was packaged.
 */
const root = path.dirname(new URL(import.meta.url).pathname);
const pkg = JSON.parse(
  fs.readFileSync(path.join(root, "..", "package.json"), "utf8")
);
const source = fs.readFileSync(path.join(root, "..", "src", "version.ts"), "utf8");
const match = /export const VERSION = "([^"]+)"/.exec(source);

test("the bundle version is the package version", () => {
  assert.ok(match, "src/version.ts declares a VERSION");
  assert.equal(match[1], pkg.version);
});

test("the root copy is the built bundle", () => {
  const dist = fs.readFileSync(
    path.join(root, "..", "dist", "multi2zone-heating-card.js")
  );
  const rootCopy = fs.readFileSync(
    path.join(root, "..", "multi2zone-heating-card.js")
  );
  assert.ok(
    rootCopy.equals(dist),
    "multi2zone-heating-card.js at the root must be a copy of dist/ (npm run build does it)"
  );
});
