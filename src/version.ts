/**
 * The bundle's own version.
 *
 * It is printed on load and exposed on `window`, because the usual way this card
 * breaks is a stale file at the resource URL: Home Assistant then says "custom
 * element doesn't exist" and there is no way to tell which build is loaded.
 *
 * `tests/version.test.js` keeps it equal to `package.json`.
 */
export const VERSION = "0.3.12";
