import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
test("public metadata", () => {
  for (const file of ["logo.svg", "robots.txt", "sitemap.xml", "404.html"])
    assert.ok(fs.statSync("public/" + file).size);
});
import { available, initial } from "./menu.mjs";
test("past sessions excluded", () => {
  assert.deepEqual(available("2026-02-01", 1, 3, "2026-02-02T15:00"), []);
  assert.ok(
    available("2026-02-02", 1, 3, "2026-02-02T15:00").every((h) => h > "15:00"),
  );
});
test("translations", () => {
  assert.equal(initial.length, 30);
  for (let x of initial) assert.equal(x.name.split("|").length, 3);
});
