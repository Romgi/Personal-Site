import {
  AbsoluteFill,
  CanvasImage,
  Easing,
  Interactive,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "./Software.css";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const smooth = { ...clamp, easing: Easing.bezier(0.34, 0, 0.14, 1) };

function TagCapture() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seconds = frame / fps;
  const zoom = interpolate(
    seconds,
    [0, 1.55, 4.3, 7.9],
    [0.67, 0.67, 1.28, 1.33],
    smooth,
  );
  const centerX = interpolate(
    seconds,
    [0, 1.55, 4.3, 7.9],
    [959.5, 959.5, 936, 973],
    smooth,
  );
  const centerY = interpolate(seconds, [0, 1.55, 4.3], [511, 511, 526], smooth);
  const targetX = interpolate(
    seconds,
    [0, 2.35, 2.85, 3.6, 4.12, 4.9, 5.42],
    [589, 589, 730, 730, 1000, 1000, 1266],
    smooth,
  );
  const targetY = interpolate(
    seconds,
    [0, 2.35, 2.85, 3.6, 4.12, 4.9, 5.42],
    [329, 329, 462, 462, 595, 595, 589],
    smooth,
  );

  return (
    <div className="sw-v-capture">
      <div className="sw-v-screen">
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 1919,
            height: 1022,
            marginLeft: -centerX * zoom,
            marginTop: -centerY * zoom,
            scale: zoom,
            transformOrigin: "0 0",
          }}
        >
          <CanvasImage
            name="AprilTag Studio capture"
            src={staticFile("images/projects/apriltag-studio.png")}
            width={1919}
            height={1022}
            style={{ width: 1919, height: 1022, display: "block" }}
          />
          <svg width="1919" height="1022" className="sw-v-lock" aria-hidden>
            <g
              transform={`translate(${targetX} ${targetY})`}
              fill="none"
              stroke="#ff673e"
              strokeWidth={5 / zoom}
              opacity={interpolate(seconds, [1.4, 1.8], [0, 1], clamp)}
            >
              <path d="M -65 -31 V -65 H -31 M 31 -65 H 65 V -31 M 65 31 V 65 H 31 M -31 65 H -65 V 31" />
              <path
                d="M -86 0 h 13 M 73 0 h 13 M 0 -86 v 13 M 0 73 v 13"
                strokeWidth={2 / zoom}
              />
            </g>
          </svg>
        </div>
      </div>
      <div className="sw-v-plate">
        <span>USB CAMERA</span>
        <span>APRILTAG 36h11</span>
      </div>
    </div>
  );
}

export function Vision() {
  return (
    <AbsoluteFill className="sw sw-vision">
      <div className="sw-v-sidebar">
        <Interactive.Div name="Vision discipline" className="sw-kicker">
          Computer vision
        </Interactive.Div>
        <Interactive.Div
          name="AprilTag Studio title"
          className="sw-head sw-v-title"
        >
          AprilTag
          <br />
          Studio
        </Interactive.Div>
        <Interactive.Div name="Vision description" className="sw-v-copy">
          Calibrate a camera and locate markers in 3D, all on one machine.
        </Interactive.Div>
        <div className="sw-v-stat">
          <strong>24</strong>
          <span>
            tags in
            <br />
            this frame
          </span>
        </div>
        <div className="sw-v-tools">Python / OpenCV / PySide6</div>
      </div>
      <TagCapture />
    </AbsoluteFill>
  );
}

const graphPoints = [
  [97, 412],
  [237, 258],
  [242, 539],
  [399, 123],
  [434, 343],
  [406, 659],
  [577, 221],
  [618, 475],
  [666, 688],
  [811, 120],
  [826, 359],
  [903, 586],
  [1031, 303],
  [1109, 489],
];
const graphEdges = [
  [0, 1],
  [0, 2],
  [1, 3],
  [1, 4],
  [2, 4],
  [2, 5],
  [3, 6],
  [4, 6],
  [4, 7],
  [5, 7],
  [5, 8],
  [6, 9],
  [6, 10],
  [7, 8],
  [7, 10],
  [7, 11],
  [8, 11],
  [9, 10],
  [9, 12],
  [10, 12],
  [10, 11],
  [11, 13],
  [12, 13],
];

// Run breadth-first search on the drawn graph so the result and visiting order agree.
function searchGraph(start: number, goal: number) {
  const queue = [start];
  const parent = new Map<number, number>([[start, -1]]);
  const visited: number[] = [];
  for (let head = 0; head < queue.length; head++) {
    const current = queue[head];
    visited.push(current);
    if (current === goal) break;
    for (const [a, b] of graphEdges) {
      const next = current === a ? b : current === b ? a : -1;
      if (next >= 0 && !parent.has(next)) {
        parent.set(next, current);
        queue.push(next);
      }
    }
  }
  const route: number[] = [];
  for (let node = goal; node !== -1; node = parent.get(node)!)
    route.unshift(node);
  return { visited, route };
}

const traversal = searchGraph(0, 13);
const pathPoints = traversal.route
  .map((node) => graphPoints[node].join(","))
  .join(" ");

function SearchDiagram() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seconds = frame / fps;
  const walk = interpolate(
    seconds,
    [0.55, 4.6],
    [0, traversal.visited.length - 1],
    clamp,
  );
  const trace = interpolate(seconds, [4.7, 6.55], [0, 1], smooth);

  return (
    <svg
      className="sw-r-graph"
      width="1230"
      height="790"
      viewBox="0 0 1230 790"
      aria-label="Illustrative breadth-first search from A to N"
    >
      <defs>
        <pattern
          id="sw-graph-grid"
          width="48"
          height="48"
          patternUnits="userSpaceOnUse"
        >
          <path d="M48 0H0V48" stroke="#32403f" strokeWidth="1" fill="none" />
          <circle cx="0" cy="0" r="2" fill="#61706c" />
        </pattern>
      </defs>
      <rect width="1230" height="790" fill="url(#sw-graph-grid)" />
      {graphEdges.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={graphPoints[a][0]}
          y1={graphPoints[a][1]}
          x2={graphPoints[b][0]}
          y2={graphPoints[b][1]}
          stroke="#75857e"
          strokeWidth="3"
        />
      ))}
      <polyline
        points={pathPoints}
        pathLength={1}
        fill="none"
        stroke="#b5f9b7"
        strokeWidth="9"
        strokeDasharray="1"
        strokeDashoffset={1 - trace}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={trace > 0 ? 1 : 0}
      />
      {graphPoints.map(([x, y], node) => {
        const step = traversal.visited.indexOf(node);
        const pulse = interpolate(walk - step, [0, 1.4], [1, 0], clamp);
        const found = step <= walk;
        const endpoint = node === 0 || node === 13;
        return (
          <g key={node} transform={`translate(${x} ${y})`}>
            {found && pulse > 0 && (
              <circle
                r={18 + (1 - pulse) * 41}
                fill="none"
                stroke="#c6f7bb"
                opacity={pulse}
                strokeWidth="2"
              />
            )}
            {endpoint && (
              <circle
                r="27"
                fill="#111d1c"
                stroke={node === 0 ? "#b5f9b7" : "#fb7453"}
                strokeWidth="2"
              />
            )}
            <circle
              r={endpoint ? 12 : 10}
              fill={found ? "#cbf5c3" : "#152222"}
              stroke={found ? "#cbf5c3" : "#a1b1aa"}
              strokeWidth="3"
            />
            <text
              x={endpoint ? 0 : 17}
              y={endpoint ? -46 : -15}
              textAnchor={endpoint ? "middle" : "start"}
              fill={endpoint ? "#f3f1ea" : "#abbab3"}
              fontFamily="var(--mono)"
              fontSize={endpoint ? 25 : 18}
            >
              {node === 0
                ? "START / A"
                : node === 13
                  ? "GOAL / N"
                  : String.fromCharCode(65 + node)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function Routes() {
  return (
    <AbsoluteFill className="sw sw-routes">
      <Interactive.Div
        name="RouteLab discipline"
        className="sw-r-kicker sw-kicker"
      >
        Algorithm visualization
      </Interactive.Div>
      <Interactive.Div name="RouteLab title" className="sw-head sw-r-title">
        Route<span>Lab</span>
      </Interactive.Div>
      <Interactive.Div name="RouteLab description" className="sw-r-copy">
        Seven search algorithms.
        <br />
        Follow each decision,
        <br />
        one step at a time.
      </Interactive.Div>
      <div className="sw-r-caption">
        <span />
        Breadth-first search
      </div>
      <SearchDiagram />
    </AbsoluteFill>
  );
}

function PuttingGreen() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shift = interpolate(frame, [0, 8 * fps], [0, -40], clamp);
  return (
    <svg
      width="1920"
      height="1080"
      className="sw-t-green"
      viewBox="0 0 1920 1080"
      aria-hidden
    >
      <g
        fill="none"
        stroke="#a7b990"
        strokeWidth="1.5"
        opacity="0.35"
        transform={`translate(${shift} 0)`}
      >
        {Array.from({ length: 18 }, (_, index) => (
          <path
            key={index}
            transform={`translate(${index * 27} ${index * 14})`}
            d="M-250 797C-70 563 34 566 169 661C294 759 227 993 408 1007C592 1023 676 813 831 867C987 918 1013 1124 1268 1167"
          />
        ))}
      </g>
      <path
        d="M562 946V807l82 27-82 25"
        fill="#f3774e"
        stroke="#f3774e"
        strokeWidth="3"
      />
      <ellipse cx="562" cy="949" rx="12" ry="4" fill="#c7d5aa" />
    </svg>
  );
}

function CrewDashboard() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      className="sw-t-capture"
      style={{
        translate: interpolate(
          frame,
          [0, fps * 0.9, fps * 8],
          ["55px 15px", "0px 0px", "-10px -5px"],
          smooth,
        ),
      }}
    >
      <CanvasImage
        name="Actual PC Turf superintendent dashboard"
        src={staticFile("images/projects/pc-turf.png")}
        width={1919}
        height={1079}
        style={{ display: "block", width: "100%", height: "100%" }}
      />
    </div>
  );
}

export function Turf() {
  return (
    <AbsoluteFill className="sw sw-turf">
      <PuttingGreen />
      <Interactive.Div
        name="PC Turf discipline"
        className="sw-kicker sw-t-kicker"
      >
        Full-stack development
      </Interactive.Div>
      <Interactive.Div name="PC Turf title" className="sw-head sw-t-title">
        PC Turf
      </Interactive.Div>
      <Interactive.Div name="PC Turf brief" className="sw-t-copy">
        I built the job board
        <br />
        my greens crew uses.
      </Interactive.Div>
      <div className="sw-t-client">
        Port Carling Golf
        <br />
        and Country Club
      </div>
      <CrewDashboard />
      <div className="sw-t-stack">Next.js / TypeScript / Prisma / SQLite</div>
    </AbsoluteFill>
  );
}

type GameShotProps = {
  image: string;
  title: string;
  secondLine: string;
  technology: string;
  color: string;
  kind: "flight" | "field" | "drum";
};

function GameShot({
  image,
  title,
  secondLine,
  technology,
  color,
  kind,
}: GameShotProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = frame / fps;
  const isFlight = kind === "flight";
  const wipe = interpolate(elapsed, [0, 0.32], [1, 0], smooth);
  return (
    <AbsoluteFill className={`sw-game sw-game-${kind}`}>
      <div
        className="sw-game-image"
        style={{
          scale: interpolate(elapsed, [0, 2.66], [1.015, 1.065], clamp),
        }}
      >
        <CanvasImage
          name={`${title} original screenshot`}
          src={staticFile(`images/projects/${image}`)}
          width={isFlight ? 1920 : kind === "field" ? 1313 : 1902}
          height={isFlight ? 1080 : kind === "field" ? 615 : 1162}
          fit={isFlight ? "cover" : "contain"}
          style={{ width: "100%", height: "100%", display: "block" }}
        />
      </div>
      <div className="sw-game-shade" />
      <div className="sw-game-caption">
        <div className="sw-kicker sw-game-kicker">
          <i style={{ backgroundColor: color }} />
          {technology}
        </div>
        <Interactive.Div name="Game title" className="sw-head sw-game-title">
          {title}
          <br />
          {secondLine}
        </Interactive.Div>
      </div>
      {!isFlight && wipe > 0 && (
        <div
          className="sw-game-cut"
          style={{ background: color, translate: `${(1 - wipe) * 2200}px 0px` }}
        />
      )}
    </AbsoluteFill>
  );
}

export function Arcade() {
  const { fps } = useVideoConfig();
  const shotFrames = Math.round((8 * fps) / 3);
  return (
    <AbsoluteFill className="sw sw-arcade">
      <Sequence name="Lightning Air Combat" durationInFrames={shotFrames}>
        <GameShot
          kind="flight"
          image="lightning-air-combat.png"
          title="Lightning"
          secondLine="Air Combat"
          technology="Unity / C# / flight game"
          color="#ffad51"
        />
      </Sequence>
      <Sequence
        name="CRESCENDO Simulator"
        from={shotFrames}
        durationInFrames={shotFrames}
      >
        <GameShot
          kind="field"
          image="crescendo-simulator.png"
          title="CRESCENDO"
          secondLine="Simulator"
          technology="Unity / C# / field physics"
          color="#ef6949"
        />
      </Sequence>
      <Sequence name="Whiplash" from={shotFrames * 2}>
        <GameShot
          kind="drum"
          image="whiplash.png"
          title="Whiplash"
          secondLine="An Incremental Game"
          technology="JavaScript / browser game"
          color="#f1bc70"
        />
      </Sequence>
    </AbsoluteFill>
  );
}
