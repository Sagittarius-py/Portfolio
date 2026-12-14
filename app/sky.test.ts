import assert from "node:assert/strict";
import { test } from "node:test";
import { cameraAt, orbit, stopAt, toChart, toXYZ } from "./sky.ts";
import { figure } from "./stars.ts";

const stops = orbit([figure.nunki, figure.alnasl]);
const near = (a: number[], b: number[]) => a.forEach((v, i) => assert.ok(Math.abs(v - b[i]) < 1e-9, `${a} vs ${b}`));

test("the journey starts and ends on Earth", () => {
  near(cameraAt(stops, 0).position, [0, 0, 0]);
  near(cameraAt(stops, stops.length - 1).position, [0, 0, 0]);
  near(cameraAt(stops, 99).position, [0, 0, 0]);
  near(cameraAt(stops, -1).position, [0, 0, 0]);
});

test("the camera closes in on each star and backs off in between", () => {
  const distance = (t: number, star: typeof figure.nunki) => {
    const [a, b] = [cameraAt(stops, t).position, toXYZ(star)];
    return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  };
  near(cameraAt(stops, 1).target, toXYZ(figure.nunki));
  near(cameraAt(stops, 2).target, toXYZ(figure.alnasl));
  assert.ok(distance(1, figure.nunki) < 10 && distance(2, figure.alnasl) < 10);
  assert.ok(distance(1.5, figure.nunki) > 25 && distance(1.5, figure.alnasl) > 25);
});

test("stars keep their catalogue distance", () => {
  for (const star of Object.values(figure)) assert.ok(Math.abs(Math.hypot(...toXYZ(star)) - star[3] / 10) < 1e-9);
});

test("the chart has north up and west to the right", () => {
  assert.ok(toChart(figure.alnasl)[0] > toChart(figure.nunki)[0]);
  assert.ok(toChart(figure.kausBorealis)[1] < toChart(figure.kausAustralis)[1]);
});

test("scroll position interpolates between stops and clamps at the ends", () => {
  assert.equal(stopAt([10, 110, 210]), 0);
  assert.equal(stopAt([-50, 50, 150]), 0.5);
  assert.equal(stopAt([-100, 0, 100]), 1);
  assert.equal(stopAt([-300, -200, -100]), 2);
});
