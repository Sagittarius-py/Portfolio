import assert from "node:assert/strict";
import { test } from "node:test";
import { featured, lightYears, others, starNames } from "./content.ts";

test("every star in the figure carries exactly one project", () => {
  const all = [...featured, ...others];
  assert.deepEqual(all.map((p) => p.star).sort(), Object.keys(starNames).sort());
  assert.equal(new Set(all.map((p) => p.slug)).size, all.length);
});

test("light-years are declined in Polish", () => {
  assert.equal(lightYears(182, "pl"), "182 lata świetlne");
  assert.equal(lightYears(228, "pl"), "228 lat świetlnych");
  assert.equal(lightYears(113, "pl"), "113 lat świetlnych");
  assert.equal(lightYears(5100, "en"), "5,100 light-years");
});
