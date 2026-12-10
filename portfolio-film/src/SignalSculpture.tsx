import { useCurrentFrame, useVideoConfig } from "remotion";

type Point = [number, number, number];
const tau = Math.PI * 2;

function normalize([x, y, z]: Point): Point {
  const length = Math.hypot(x, y, z);
  return [x / length, y / length, z / length];
}

function cross(a: Point, b: Point): Point {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

// One continuous tube. Build its cross sections once, then rotate the camera.
const sections = Array.from({ length: 136 }, (_, i) => {
  const t = (tau * i) / 136;
  const r = 1.78 + 0.65 * Math.cos(3 * t);
  const dr = -1.95 * Math.sin(3 * t);
  const center: Point = [
    r * Math.cos(2 * t),
    r * Math.sin(2 * t),
    0.94 * Math.sin(3 * t),
  ];
  const tangent = normalize([
    dr * Math.cos(2 * t) - 2 * r * Math.sin(2 * t),
    dr * Math.sin(2 * t) + 2 * r * Math.cos(2 * t),
    2.82 * Math.cos(3 * t),
  ]);
  const axis = normalize(cross(tangent, [0, 0, 1]));
  const up = cross(axis, tangent);
  const points = Array.from({ length: 26 }, (_, j): Point => {
    const a = (tau * j) / 26;
    return center.map(
      (v, k) => v + 0.43 * (axis[k] * Math.cos(a) + up[k] * Math.sin(a)),
    ) as Point;
  });
  return { center, points };
});

export function SignalSculpture() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = -0.27 + (frame / fps) * 0.16;
  const b = -0.47 + Math.sin((frame / fps) * 0.45) * 0.09;
  const project = ([x, y, z]: Point): Point => {
    const side = x * Math.cos(a) + z * Math.sin(a);
    const depth = -x * Math.sin(a) + z * Math.cos(a);
    return [
      420 + 135 * side,
      408 + 135 * (y * Math.cos(b) - depth * Math.sin(b)),
      y * Math.sin(b) + depth * Math.cos(b),
    ];
  };
  const rings = sections
    .map(({ center, points }, i) => {
      const depth = project(center)[2];
      const d =
        points
          .map((p, j) => {
            const [x, y] = project(p);
            return (j === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1);
          })
          .join("") + "Z";
      return { d, depth, i };
    })
    .sort((l, r) => l.depth - r.depth);
  return (
    <svg
      aria-hidden
      viewBox="0 0 840 816"
      style={{
        position: "absolute",
        top: 120,
        right: 38,
        width: 902,
        height: 840,
      }}
    >
      <circle
        cx="420"
        cy="408"
        r="366"
        fill="none"
        stroke="#bebdb1"
        strokeWidth="1"
        strokeDasharray="3 11"
      />
      {rings.map(({ d, depth, i }) => {
        const light = Math.round(48 + depth * 5);
        return (
          <path
            key={i}
            d={d}
            fill={`hsl(9 83% ${light}%)`}
            stroke="#692a1b"
            strokeWidth="1.45"
          />
        );
      })}
    </svg>
  );
}
