// Shim for the resource URL.
//
// HACS lays a dashboard repository out in one of two ways: keeping the tree, so
// the bundle is at dist/multi2zone-heating-card.js, or flattening it, so the
// bundle lands at the repository root under the basename from hacs.json.  A URL
// that guesses wrong 404s, and Home Assistant then reports "Custom element
// doesn't exist" with no other clue.
//
// This file makes both URLs resolve.  If HACS flattens the tree it overwrites
// this file with the real bundle, which is exactly what the root URL wants; if
// it keeps the tree, this re-export loads the built module.
export * from "./dist/multi2zone-heating-card.js";
