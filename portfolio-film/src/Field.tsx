import {
  AbsoluteFill,
  CanvasImage,
  Easing,
  Interactive,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "./Field.css";

const motion = {
  easing: Easing.bezier(0.22, 1, 0.36, 1),
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

function CompetitionShot() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div className="field-competition-photo">
      <CanvasImage
        name="Iron Bears on the competition field"
        src={staticFile("images/robotics/Robotics-main-reefscape.JPG")}
        width={1038}
        height={1080}
        fit="cover"
        style={{
          scale: interpolate(frame, [0, fps * 8], [1.02, 1.13], {
            output: "perceptual-scale",
            extrapolateRight: "clamp",
          }),
        }}
      />
      <div
        className="field-next-photo"
        style={{
          clipPath: `inset(${interpolate(frame, [fps * 4.15, fps * 4.76], [100, 0], motion)}% 0 0 0)`,
        }}
      >
        <CanvasImage
          name="Team 854 robot in the pit"
          src={staticFile("images/robotics/854-2025.JPG")}
          width={1038}
          height={1080}
          fit="cover"
          style={{
            scale: interpolate(frame, [fps * 4.15, fps * 8], [1.08, 1.015], {
              ...motion,
              output: "perceptual-scale",
            }),
          }}
        />
      </div>
      <div className="field-photo-shade" />
      <div className="field-photo-caption field-label">
        2025 &nbsp;/&nbsp; REEFSCAPE
      </div>
    </div>
  );
}

function AutonomousRoute() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div className="field-autonomous">
      <svg width="674" height="128" viewBox="0 0 674 128" aria-hidden="true">
        <defs>
          <pattern
            id="field-route-grid"
            width="28"
            height="22"
            patternUnits="userSpaceOnUse"
          >
            <path d="M28 0H0V22" fill="none" stroke="#596460" strokeWidth="1" />
          </pattern>
        </defs>
        <rect
          x="0"
          y="0"
          width="674"
          height="128"
          fill="url(#field-route-grid)"
        />
        <path
          d="M15 103H160C224 103 203 29 274 29H389C447 29 435 83 494 83H648"
          stroke="#5d6d67"
          strokeWidth="2"
          fill="none"
          strokeDasharray="4 7"
        />
        <path
          d="M15 103H160C224 103 203 29 274 29H389C447 29 435 83 494 83H648"
          stroke="#ed492d"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={interpolate(
            frame,
            [fps * 0.6, fps * 4.5],
            [1, 0],
            motion,
          )}
        />
        <rect x="8" y="96" width="14" height="14" fill="#f3f1ea" />
        <circle
          cx="648"
          cy="83"
          r="8"
          stroke="#f3f1ea"
          fill="#101819"
          strokeWidth="3"
        />
      </svg>
      <div className="field-label">Swerve drive &nbsp;/&nbsp; PathPlanner</div>
    </div>
  );
}

export function Robotics() {
  return (
    <AbsoluteFill className="field-scene field-robotics">
      <CompetitionShot />
      <div className="field-robot-copy">
        <div className="field-label field-accent">
          FRC Robotics Software &nbsp;/&nbsp; 2025
        </div>
        <Interactive.Div
          name="Iron Bears title"
          className="field-iron-title field-headline"
        >
          Iron
          <br />
          Bears<span>.</span>
        </Interactive.Div>
        <Interactive.Div name="Software lead" className="field-role">
          Software Lead, Team 854
        </Interactive.Div>
        <div className="field-tools">Command-based Java · WPILib</div>
        <AutonomousRoute />
        <Interactive.Div name="Team 854 result" className="field-qualification">
          Qualified for the 2025
          <br />
          Ontario District Championship.
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
}

function WorkshopPlates() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      <div
        className="field-plate field-mentor-plate"
        style={{
          clipPath: `inset(0 ${interpolate(frame, [0, fps * 0.82], [45, 0], motion)}% 0 0)`,
        }}
      >
        <CanvasImage
          name="Critical Circuits robot design"
          src={staticFile("images/robotics/9062REBUILT.png")}
          width={630}
          height={425}
          fit="cover"
          style={{
            scale: interpolate(frame, [0, fps * 8], [1.08, 1], {
              output: "perceptual-scale",
            }),
          }}
        />
        <div className="field-mentor-build">
          <CanvasImage
            name="Critical Circuits competition robot"
            src={staticFile("images/robotics/9062-2026.jpeg")}
            width={327}
            height={425}
            fit="cover"
          />
        </div>
      </div>
      <div
        className="field-plate field-ri3d-plate"
        style={{
          clipPath: `inset(0 0 0 ${interpolate(frame, [fps * 0.25, fps * 1.28], [55, 0], motion)}%)`,
        }}
      >
        <CanvasImage
          name="MAC Ri3D poster illustration"
          src={staticFile("images/robotics/mac-ri3d-poster.png")}
          width={810}
          height={860}
          style={{
            position: "absolute",
            right: -25,
            bottom: -5,
            translate: interpolate(
              frame,
              [0, fps * 8],
              ["0px 12px", "0px 0px"],
              { extrapolateRight: "clamp" },
            ),
          }}
        />
      </div>
    </>
  );
}

export function Leadership() {
  return (
    <AbsoluteFill className="field-scene field-leadership">
      <div className="field-lead-top">
        <div className="field-label">Robotics leadership</div>
        <div className="field-label">2026</div>
      </div>
      <WorkshopPlates />
      <div className="field-mentor-copy">
        <div className="field-label field-paper-accent">FRC Team 9062</div>
        <Interactive.Div
          name="Critical Circuits"
          className="field-lead-title field-headline"
        >
          Critical Circuits
        </Interactive.Div>
        <div className="field-lead-role">Software Mentor</div>
        <div className="field-lead-detail">
          The team won the 2026 McMaster
          <br />
          University FRC event.
        </div>
      </div>
      <div className="field-ri3d-copy">
        <div className="field-label field-paper-accent">
          McMaster University
        </div>
        <Interactive.Div
          name="MAC Ri3D"
          className="field-lead-title field-headline"
        >
          MAC Ri3D
        </Interactive.Div>
        <div className="field-lead-role">Programming Lead</div>
        <div className="field-lead-detail">
          Three days to build and program
          <br />
          an FRC robot.
        </div>
      </div>
    </AbsoluteFill>
  );
}

function PerformancePhotos() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <>
      <div className="field-performer">
        <CanvasImage
          name="Jonathan playing trumpet"
          src={staticFile("images/music/hero-stage.png")}
          width={750}
          height={1080}
          fit="cover"
          style={{
            scale: interpolate(frame, [0, fps * 8], [1.015, 1.09], {
              output: "perceptual-scale",
            }),
          }}
        />
        <div
          className="field-next-photo"
          style={{
            clipPath: `inset(0 0 ${interpolate(frame, [fps * 4.45, fps * 5.18], [100, 0], motion)}% 0)`,
          }}
        >
          <CanvasImage
            name="Conn-Selmer Centerstage Jazz Band at Walter Hall"
            src={staticFile("images/music/conn-selmer.jpg")}
            width={1890}
            height={1418}
            style={{
              position: "absolute",
              left: -850,
              bottom: 0,
              transformOrigin: "66% 55%",
              scale: interpolate(frame, [fps * 4.45, fps * 8], [1.07, 1], {
                ...motion,
                output: "perceptual-scale",
              }),
            }}
          />
        </div>
      </div>
      <div
        className="field-orchestra"
        style={{
          clipPath: `inset(0 0 ${interpolate(frame, [fps * 0.3, fps * 1.3], [100, 0], motion)}% 0)`,
        }}
      >
        <CanvasImage
          name="McMaster Symphony Orchestra onstage"
          src={staticFile("images/music/msu-starwars.jpg")}
          width={1170}
          height={454}
          fit="cover"
          style={{
            scale: interpolate(frame, [0, fps * 8], [1.08, 1.01], {
              output: "perceptual-scale",
            }),
          }}
        />
        <div className="field-orchestra-shade" />
        <div className="field-orchestra-caption field-label">
          McMaster Symphony Orchestra
        </div>
      </div>
    </>
  );
}

export function Music() {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill className="field-scene field-music">
      <PerformancePhotos />
      <div className="field-music-copy">
        <Sequence
          name="McMaster Concert Band credit"
          durationInFrames={Math.round(fps * 4.62)}
          layout="none"
        >
          <div className="field-label field-accent">McMaster Concert Band</div>
          <Interactive.Div
            name="Principal trumpet"
            className="field-music-title field-headline"
          >
            Principal trumpet
          </Interactive.Div>
        </Sequence>
        <Sequence
          name="Conn-Selmer Centerstage Jazz Band credit"
          from={Math.round(fps * 4.62)}
          layout="none"
        >
          <div className="field-label field-accent">
            Conn-Selmer Centerstage Jazz Band
          </div>
          <Interactive.Div
            name="Lead trumpet"
            className="field-music-title field-headline"
          >
            Lead trumpet
          </Interactive.Div>
        </Sequence>
        <div className="field-music-stats">
          <div>
            <strong>30+</strong>
            <span>concerts</span>
          </div>
          <div>
            <strong>10+</strong>
            <span>ensembles</span>
          </div>
        </div>
        <Interactive.Div name="MusicFest award" className="field-music-award">
          <span className="field-award-year">2025</span> MusicFest Canada Honour
          Award
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
}
