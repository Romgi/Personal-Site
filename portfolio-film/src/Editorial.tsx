import {
  AbsoluteFill,
  Easing,
  Img,
  Interactive,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import siteCapture from "./media/portfolio-home.png";
import { SignalSculpture } from "./SignalSculpture";

const motion = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
  easing: Easing.bezier(0.18, 0.77, 0.18, 1),
} as const;
const src = (name: string) => staticFile("images/" + name);

export function Identity() {
  const frame = useCurrentFrame();
  const reveal = interpolate(frame, [0, 28], [0, 1], motion);
  return (
    <div className="identity">
      <SignalSculpture />
      <div className="identity-top film-kicker">
        <div className="identity-mark">
          <Img src={src("JGLogo.png")} />
          Portfolio film
        </div>
        <span>Hamilton, Ontario</span>
      </div>
      <div className="name-block">
        <Interactive.Div
          name="First name"
          className="name-line"
          style={{ translate: `${(1 - reveal) * -12}px 0` }}
        >
          Jonathan
        </Interactive.Div>
        <Interactive.Div
          name="Surname"
          className="name-line"
          style={{
            color: "var(--accent)",
            translate: `${(1 - reveal) * 28}px 0`,
          }}
        >
          Graydon
        </Interactive.Div>
        <Interactive.P name="Education">
          Computer Science at McMaster University
        </Interactive.P>
      </div>
      <div className="film-bottom-row film-kicker">
        <span>Software engineering</span>
        <span>Competition robotics</span>
        <span>Trumpet performance</span>
      </div>
    </div>
  );
}

type WebPlateProps = {
  index: number;
  title: string;
  description: string;
  image: string;
  alt: string;
  color: string;
};
function WebPlate({
  index,
  title,
  description,
  image,
  alt,
  color,
}: WebPlateProps) {
  const frame = useCurrentFrame();
  const reveal = interpolate(frame, [0, 14], [0, 1], motion);
  return (
    <AbsoluteFill>
      <div className="web-window" style={{ background: color }}>
        <div
          className="web-screen"
          style={{
            transform: `perspective(2200px) rotateY(-10deg) rotateZ(-2deg) translateX(${(1 - reveal) * 145 - frame * 0.14}px)`,
          }}
        >
          <Img src={image} alt={alt} />
        </div>
      </div>
      <div
        className="web-current"
        style={{ translate: `0 ${(1 - reveal) * 25}px` }}
      >
        <div className="film-kicker" style={{ color: "#b2c5b6" }}>
          0{index + 1} / 03
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <div className="web-steps">
        {[0, 1, 2].map((i) => (
          <i
            key={i}
            style={{ background: i === index ? "#f76b4a" : "#68786e" }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
}

export function WebProjects() {
  const { fps } = useVideoConfig();
  return (
    <div className="web-projects">
      <div className="web-rail">
        <div className="film-kicker">Web development</div>
        <h2>
          For the
          <br />
          community.
        </h2>
      </div>
      <Sequence name="Personal portfolio" durationInFrames={3 * fps}>
        <WebPlate
          index={0}
          title="Personal portfolio"
          description="Accessible pages and scroll animation with Next.js and GSAP."
          image={siteCapture}
          alt="Jonathan Graydon’s portfolio home page"
          color="#b7c8ef"
        />
      </Sequence>
      <Sequence
        name="Iron Bears Team Website"
        from={3 * fps}
        durationInFrames={2.5 * fps}
      >
        <WebPlate
          index={1}
          title="Iron Bears Team Website"
          description="A home for Team 854’s recruits, sponsors and competition updates."
          image={src("projects/iron-bears-site.png")}
          alt="Team 854 website"
          color="#dbab7f"
        />
      </Sequence>
      <Sequence name="Concert Helper" from={5.5 * fps}>
        <WebPlate
          index={2}
          title="Concert Helper"
          description="A team-built app for planning concerts and managing sheet music."
          image={src("projects/concert-helper.png")}
          alt="Concert Helper application"
          color="#c59297"
        />
      </Sequence>
    </div>
  );
}

function SkillRow({
  title,
  children,
  delay,
}: {
  title: string;
  children: string;
  delay: number;
}) {
  const frame = useCurrentFrame();
  return (
    <section
      style={{
        opacity: interpolate(frame, [delay, delay + 12], [0, 1], motion),
        translate: `0 ${interpolate(frame, [delay, delay + 15], [18, 0], motion)}px`,
      }}
    >
      <strong>{title}</strong>
      <p>{children}</p>
    </section>
  );
}

export function Toolkit() {
  return (
    <div className="toolkit">
      <div className="tools-main">
        <div className="film-kicker" style={{ color: "#aa3923" }}>
          McMaster University
        </div>
        <h2 className="tools-caption">
          Computer
          <br />
          science.
        </h2>
        <div className="tools-proof">
          <h3>Coursework projects</h3>
          <p>Algorithms, recursion and data structures in Java and Python.</p>
        </div>
        <div className="tools-proof">
          <h3>FRC Team Icon Downloader</h3>
          <p>A Python command-line tool for collecting FIRST team logos.</p>
        </div>
      </div>
      <div className="tools-ledger">
        <SkillRow title="Languages and markup" delay={3}>
          TypeScript, JavaScript, Java, Python, C#, C/C++, SQL, Bash, MATLAB,
          Haskell and LaTeX
        </SkillRow>
        <SkillRow title="Web development" delay={9}>
          Next.js, React, HTML, CSS, Tailwind, Prisma, accessibility and GSAP
        </SkillRow>
        <SkillRow title="Robotics" delay={15}>
          WPILib, CTRE Phoenix, REVLib, PathPlanner, machine vision and
          AdvantageScope
        </SkillRow>
        <SkillRow title="Design and development tools" delay={21}>
          Git, GitHub, Unity, Figma, Jira, Confluence, VS Code, Vercel, ESLint
          and Prettier
        </SkillRow>
      </div>
    </div>
  );
}

export function Fieldwork() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ background: "#dbe8e4", color: "#132f32" }}>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" aria-hidden>
        <defs>
          <clipPath id="ripple-window">
            <rect x="973" y="0" width="947" height="1080" />
          </clipPath>
        </defs>
        <g clipPath="url(#ripple-window)">
          <rect x="973" width="947" height="1080" fill="#11383c" />
          {Array.from({ length: 54 }, (_, i) => {
            const phase = (i + t * 1.7) % 54;
            const ry = phase * 12;
            return (
              <ellipse
                key={i}
                cx="1498"
                cy={490 + 0.55 * phase}
                rx={ry * 1.68}
                ry={ry}
                fill="none"
                stroke={i % 4 === 0 ? "#c7e8d9" : "#83bdb5"}
                strokeWidth={1.1 + (2.5 * (1 + Math.sin(0.33 * phase - t))) / 2}
                opacity={Math.min(0.78, phase / 7, (54 - phase) / 7)}
              />
            );
          })}
          <circle cx="1498" cy="488" r="7" fill="#f5bc89" />
        </g>
      </svg>
      <div
        style={{ position: "absolute", left: 96, top: 95 }}
        className="film-kicker"
      >
        Fieldwork &nbsp; / &nbsp; 2021–2024
      </div>
      <div style={{ position: "absolute", left: 94, top: 292, width: 850 }}>
        <h2
          style={{
            font: "700 136px/.87 var(--display)",
            margin: 0,
            letterSpacing: "-.025em",
          }}
        >
          Water quality
          <br />
          monitor.
        </h2>
        <p style={{ font: "600 44px/1.15 var(--body)", margin: "45px 0 18px" }}>
          Muskoka Lakes Association
        </p>
        <p
          style={{
            font: "400 37px/1.22 var(--body)",
            margin: 0,
            maxWidth: 740,
          }}
        >
          Collected water samples for a long-term lake monitoring program.
        </p>
      </div>
    </AbsoluteFill>
  );
}

export function Recital() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div className="recital">
      <Img
        src={src("music/buglers-holiday-video-hd.jpg")}
        alt="Trumpet trio and the McMaster Concert Band"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: 1.04 + frame / (fps * 110),
          objectPosition: "center 43%",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(0deg, rgba(7,13,14,.99) 0%, rgba(7,13,14,.82) 20%, transparent 59%)",
        }}
      />
      <div className="recital-panel">
        <div className="film-kicker" style={{ color: "#ffd7a4" }}>
          Leroy Anderson
        </div>
        <h2 className="recital-title">Bugler’s Holiday</h2>
        <p>Trumpet trio with the McMaster Concert Band</p>
      </div>
    </div>
  );
}

export function Credits() {
  const frame = useCurrentFrame();
  return (
    <div className="credits">
      <div className="credits-photo">
        <Img
          src={src("music/trumpetlake.jpg")}
          alt="Jonathan playing trumpet by a lake"
          style={{ scale: 1.08 - 0.00022 * frame }}
        />
      </div>
      <div className="credits-top film-kicker">
        <span>Hamilton, Ontario</span>
      </div>
      <div className="credits-left">
        <h2 className="credits-name">
          Jonathan
          <br />
          <span style={{ color: "#ff7858" }}>Graydon.</span>
        </h2>
        <div className="credits-contact">
          <Interactive.Div name="Portfolio URL" className="credits-url">
            jonathangraydon.com
          </Interactive.Div>
          <div className="credits-links">
            github.com/Romgi
            <br />
            graydj1@mcmaster.ca
          </div>
        </div>
      </div>
    </div>
  );
}
