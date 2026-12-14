import { dotSize, FRAME, toChart } from "./sky";
import { field, lines, figure } from "./stars";

const S = 1500; // SVG units per tangent unit, so dotSize() is in SVG units too
const at = (star: Parameters<typeof toChart>[0]) => toChart(star).map((v) => +(v * S).toFixed(1));

/** The constellation as seen from Earth. Stays on screen when the 3D scene cannot run. */
export default function Chart() {
  const w = FRAME.width * S,
    h = FRAME.height * S;
  const faint = field.filter((s) => s[2] < 6 && Math.abs(at(s)[0]) < 1100 && Math.abs(at(s)[1]) < 560);
  return (
    <div className="chart-fade">
      <svg className="chart" viewBox={`${-w / 2} ${-h / 2} ${w} ${h}`} aria-hidden="true">
        {lines.map(([a, b]) => {
          const [x1, y1] = at(figure[a]),
            [x2, y2] = at(figure[b]);
          return <line key={a + b} {...{ x1, y1, x2, y2 }} />;
        })}
        {[...Object.values(figure), ...faint].map((s) => {
          const [cx, cy] = at(s);
          return <circle key={`${s[0]},${s[1]}`} cx={cx} cy={cy} r={+(dotSize(s[2]) / 2).toFixed(1)} />;
        })}
      </svg>
    </div>
  );
}
