import type { Star } from "./stars";

export type Vec3 = [number, number, number];
export type Stop = { target: Vec3; azimuth: number; elevation: number; radius: number };

const RAD = Math.PI / 180;
// Centre of the chart on the sky: right ascension and declination in degrees
const RA0 = 284.2;
const DEC0 = -31.5 * RAD;
const LY_PER_UNIT = 10;

/** Width and height of the chart as seen from Earth, in tangent units (1 = 45 degrees). */
export const FRAME = { width: 0.6, height: 0.56 };

/** Star position with Earth at the origin, north up, the chart centre along -z. */
export function toXYZ([ra, dec, , ly]: Star): Vec3 {
  const a = (ra - RA0) * RAD;
  const d = dec * RAD;
  const r = ly / LY_PER_UNIT;
  const east = Math.cos(d) * Math.sin(a);
  const north = Math.sin(d) * Math.cos(DEC0) - Math.cos(d) * Math.cos(a) * Math.sin(DEC0);
  const depth = Math.sin(d) * Math.sin(DEC0) + Math.cos(d) * Math.cos(a) * Math.cos(DEC0);
  return [-east * r, north * r, -depth * r]; // east is left when you look up
}

/** Where a star sits on the flat chart seen from Earth; y points down, as on screen. */
export function toChart(star: Star): [number, number] {
  const [x, y, z] = toXYZ(star);
  return [x / -z, y / z];
}

/** Dot diameter in pixels at the reference scale of 1500 px per tangent unit. */
export const dotSize = (mag: number) => Math.max(1.6, 15 - 2.2 * mag);

/** Distance at which a star starts to swell as the camera nears it, and the limits for projects and the rest. */
export const SWELL = { from: 40, featured: 10, other: 2 };

// Distance from the camera to a project's star, and how far it backs off on the way to the next one
const CLOSE = 4;
const BACK_OFF = 30;

const PIVOT: Vec3 = [0, 0, -17];
export const EARTH: Stop = { target: PIVOT, azimuth: 0, elevation: 0, radius: 17 };

const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const mix3 = (a: Vec3, b: Vec3, k: number): Vec3 => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];

// Azimuth and elevation per project. The constellation is ten times deeper than wide,
// so exact side views (90 and 270) would squash it to a line.
const VIEWS = [[36, 20], [58, 38], [138, 30], [214, 24], [304, 36]];

/** One full trip: Earth, a close-up of each star, then back to Earth for the list of other projects and the contact. */
export function orbit(stars: Star[]): Stop[] {
  return [
    EARTH,
    ...stars.map((star, i) => ({
      target: toXYZ(star),
      azimuth: VIEWS[i % VIEWS.length][0],
      elevation: VIEWS[i % VIEWS.length][1],
      radius: CLOSE,
    })),
    { ...EARTH, azimuth: 360 },
    { ...EARTH, azimuth: 360 },
  ];
}

/** Camera position and target at scroll position t, where whole numbers are stops. */
export function cameraAt(stops: Stop[], t: number, tiltX = 0, tiltY = 0): { position: Vec3; target: Vec3 } {
  const clamped = Math.min(Math.max(t, 0), stops.length - 1);
  const i = Math.min(Math.floor(clamped), stops.length - 2);
  const f = clamped - i;
  const k = f * f * (3 - 2 * f);
  const a = stops[i], b = stops[i + 1];
  const target = mix3(a.target, b.target, k);
  const az = (mix(a.azimuth, b.azimuth, k) + tiltX) * RAD;
  const el = (mix(a.elevation, b.elevation, k) + tiltY) * RAD;
  const hop = a.radius === CLOSE && b.radius === CLOSE ? BACK_OFF * 4 * k * (1 - k) : 0;
  const r = mix(a.radius, b.radius, k) + hop;
  return {
    target,
    position: [
      target[0] + r * Math.sin(az) * Math.cos(el),
      target[1] + r * Math.sin(el),
      target[2] + r * Math.cos(az) * Math.cos(el),
    ],
  };
}

/** Scroll position in stops, given each stop's centre relative to the viewport centre. */
export function stopAt(centres: number[]): number {
  const next = centres.findIndex((c) => c > 0);
  if (next === 0) return 0;
  if (next === -1) return centres.length - 1;
  return next - 1 + centres[next - 1] / (centres[next - 1] - centres[next]);
}
