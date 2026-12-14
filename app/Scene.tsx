"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import type { Mark } from "./Backdrop";
import { cameraAt, dotSize, FRAME, orbit, stopAt, SWELL, toXYZ } from "./sky";
import { field, figure, lines } from "./stars";

type Props = { marks: Mark[]; root: RefObject<HTMLDivElement | null>; onDrawn: () => void; onLost: () => void };

const INK = "#1b2a33";
const allStars = [...Object.values(figure), ...field];

const starPositions = new Float32Array(allStars.flatMap(toXYZ));
const starSizes = new Float32Array(allStars.map((s) => dotSize(s[2])));
const linePositions = new Float32Array(lines.flatMap(([a, b]) => [...toXYZ(figure[a]), ...toXYZ(figure[b])]));
const rayPositions = new Float32Array(Object.values(figure).flatMap((s) => [0, 0, 0, ...toXYZ(s)]));

const starShader = {
  vertexShader: `
    attribute float size;
    attribute float limit;
    uniform float scale;
    uniform float away;
    varying float vSize;
    void main() {
      vec4 seen = modelViewMatrix * vec4(position, 1.0);
      float swell = clamp(${SWELL.from.toFixed(1)} / length(seen.xyz), 1.0, limit);
      vSize = size * scale * mix(1.0, swell, away);
      gl_PointSize = vSize + 2.0;
      gl_Position = projectionMatrix * seen;
    }`,
  fragmentShader: `
    uniform vec3 ink;
    varying float vSize;
    void main() {
      float d = length(gl_PointCoord - 0.5) * (vSize + 2.0);
      // Up close the edge feathers, like an overexposed star on a photographic plate.
      float soft = max(0.75, vSize * 0.06 - 1.5);
      float a = 1.0 - smoothstep(vSize * 0.5 - 2.0 * soft + 0.75, vSize * 0.5 + 0.75, d);
      if (a < 0.01) discard;
      gl_FragColor = vec4(ink, a);
      #include <colorspace_fragment>
    }`,
};

function Stars({ marks, root, onDrawn }: Omit<Props, "onLost">) {
  const { camera, size, gl, invalidate } = useThree();
  const featured = useMemo(() => marks.filter((m) => m.featured), [marks]);
  const stops = useMemo(() => orbit(featured.map((m) => m.star)), [featured]);
  const spots = useMemo(() => marks.map((m) => new THREE.Vector3(...toXYZ(m.star))), [marks]);
  const limits = useMemo(() => {
    // Marks come from the server as copies, so compare values, not references.
    const projects = new Set(featured.map((m) => m.star.join()));
    return new Float32Array(allStars.map((s) => (projects.has(s.join()) ? SWELL.featured : SWELL.other)));
  }, [featured]);
  const now = useRef({ t: 0, x: 0, y: 0 });
  const goal = useRef({ t: 0, x: 0, y: 0 });
  const started = useRef(false);
  const rays = useRef<THREE.LineBasicMaterial>(null);
  const uniforms = useMemo(() => ({ scale: { value: 1 }, away: { value: 0 }, ink: { value: new THREE.Color(INK) } }), []);
  const point = useMemo(() => new THREE.Vector3(), []);

  // Match the lens to the flat chart, so swapping one for the other does not show.
  useLayoutEffect(() => {
    const chart = root.current!.querySelector<SVGElement>(".chart")!.getBoundingClientRect();
    const unit = chart.width / FRAME.width;
    const shiftX = chart.left + chart.width / 2 - size.width / 2;
    const shiftY = chart.top + chart.height / 2 - size.height / 2;
    const lens = camera as THREE.PerspectiveCamera;
    lens.fov = THREE.MathUtils.radToDeg(2 * Math.atan(size.height / 2 / unit));
    lens.aspect = size.width / size.height;
    lens.setViewOffset(size.width, size.height, -shiftX, -shiftY, size.width, size.height);
    uniforms.scale.value = (unit / 1500) * gl.getPixelRatio();
    invalidate();
  }, [camera, size, gl, root, uniforms, invalidate]);

  useEffect(() => {
    const sections = [...document.querySelectorAll("[data-stop]")];
    const onScroll = () => {
      goal.current.t = stopAt(
        sections.map((el) => {
          const box = el.getBoundingClientRect();
          return box.top + box.height / 2 - innerHeight / 2;
        }),
      );
      invalidate();
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      goal.current.x = (e.clientX / innerWidth - 0.5) * -16;
      goal.current.y = (e.clientY / innerHeight - 0.5) * 10;
      invalidate();
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      removeEventListener("pointermove", onPointer);
    };
  }, [invalidate]);

  useFrame((_, delta) => {
    const n = now.current,
      g = goal.current;
    if (!started.current) n.t = g.t; // a reload halfway down the page should not replay the trip
    const ease = 1 - Math.exp(-5 * Math.min(delta, 0.05));
    let moving = false;
    for (const key of ["t", "x", "y"] as const) {
      n[key] += (g[key] - n[key]) * ease;
      if (Math.abs(g[key] - n[key]) > 0.0005) moving = true;
      else n[key] = g[key];
    }

    const { position, target } = cameraAt(stops, n.t, n.x, n.y);
    camera.position.set(...position);
    camera.lookAt(...target);
    camera.updateMatrixWorld();
    // Lines of sight from Earth only make sense once the camera has left it.
    const away = THREE.MathUtils.smoothstep(camera.position.length(), 4, 18);
    rays.current!.opacity = away * 0.3;
    // Seen from Earth the stars must keep the sizes of the flat chart.
    uniforms.away.value = THREE.MathUtils.smoothstep(camera.position.length(), 3, 7);

    const place = (label: HTMLElement) => {
      point.project(camera);
      label.style.left = `${((point.x + 1) / 2) * size.width}px`;
      label.style.top = `${((1 - point.y) / 2) * size.height}px`;
      label.style.visibility = point.z < 1 ? "visible" : "hidden";
    };
    const earth = root.current!.querySelector<HTMLElement>(".earth")!;
    point.set(0, 0, 0);
    place(earth);
    earth.style.opacity = String(away);

    const active = Math.round(n.t);
    root.current!.querySelectorAll<HTMLElement>(".star").forEach((label, i) => {
      point.copy(spots[i]);
      if (marks[i].featured) {
        // Same formula as in the shader, so the ring stays around the dot.
        const swell = THREE.MathUtils.clamp(SWELL.from / point.distanceTo(camera.position), 1, SWELL.featured);
        const dot = dotSize(marks[i].star[2]) * THREE.MathUtils.lerp(1, swell, uniforms.away.value);
        label.style.setProperty("--dot", ((dot * uniforms.scale.value) / gl.getPixelRatio()).toFixed(2));
      }
      place(label);
      label.dataset.dim = String(active > 0 && active <= featured.length && active !== i + 1);
    });

    if (!started.current) {
      started.current = true;
      onDrawn();
    }
    if (moving) invalidate();
  });

  return (
    <>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[rayPositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial ref={rays} color="#e2571e" transparent opacity={0} depthWrite={false} />
      </lineSegments>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={INK} transparent opacity={0.6} depthWrite={false} />
      </lineSegments>
      <points frustumCulled={false} renderOrder={1}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starPositions, 3]} />
          <bufferAttribute attach="attributes-size" args={[starSizes, 1]} />
          <bufferAttribute attach="attributes-limit" args={[limits, 1]} />
        </bufferGeometry>
        <shaderMaterial args={[{ ...starShader, uniforms }]} transparent depthWrite={false} />
      </points>
    </>
  );
}

export default function Scene({ marks, root, onDrawn, onLost }: Props) {
  return (
    <Canvas
      className="canvas"
      frameloop="demand"
      dpr={[1, 2]}
      camera={{ near: 0.1, far: 700 }}
      gl={{ alpha: true, antialias: true }}
      flat
      aria-hidden="true"
      onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", onLost, { once: true })}
    >
      <Stars marks={marks} root={root} onDrawn={onDrawn} />
    </Canvas>
  );
}
