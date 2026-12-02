/**
 * Publish the bundle at the repository root as well as in dist/.
 *
 * HACS declares the file it serves in hacs.json, and the installed layout is not
 * the same everywhere: with `filename: dist/...` an install that puts the file at
 * the root fails its own update check ("The installed content has no
 * dist/multi2zone-heating-card.js").  A real copy at the root, named by
 * hacs.json, is the only path both layouts have.
 *
 * dist/ stays, because it is what the manual instructions and half the existing
 * resource URLs point at.  tests/version.test.js fails if the two copies differ.
 */
import { copyFileSync, readFileSync } from "node:fs";

const source = "dist/multi2zone-heating-card.js";
const target = "multi2zone-heating-card.js";

copyFileSync(source, target);

const bytes = readFileSync(target);
if (bytes.length === 0) {
  throw new Error(`${target} is empty`);
}
console.log(`copied ${source} (${bytes.length} bytes) to ${target}`);
