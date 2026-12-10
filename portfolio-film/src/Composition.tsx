import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill, Easing, useVideoConfig } from "remotion";
import {
  Credits,
  Fieldwork,
  Identity,
  Recital,
  Toolkit,
  WebProjects,
} from "./Editorial";
import { Leadership, Music, Robotics } from "./Field";
import { Arcade, Routes, Turf, Vision } from "./Software";
import { diagonal, iris, shutter } from "./Splice";
import score from "./media/score.mp3";
import "./film.css";

export function PortfolioFilm() {
  const { fps } = useVideoConfig();
  const cutFrames = Math.round(0.5 * fps);
  const beat = linearTiming({
    durationInFrames: cutFrames,
    easing: Easing.inOut(Easing.cubic),
  });
  // Every cut lands on a downbeat, with an extra half-second for the outgoing overlap.
  const shot = 8 * fps + cutFrames;
  return (
    <AbsoluteFill className="film">
      <TransitionSeries>
        <TransitionSeries.Sequence
          name="Jonathan Graydon"
          durationInFrames={shot}
        >
          <Identity />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={iris} timing={beat} />
        <TransitionSeries.Sequence
          name="AprilTag Studio"
          durationInFrames={shot}
        >
          <Vision />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={diagonal} timing={beat} />
        <TransitionSeries.Sequence name="RouteLab" durationInFrames={shot}>
          <Routes />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={iris} timing={beat} />
        <TransitionSeries.Sequence
          name="Water quality monitoring"
          durationInFrames={4 * fps + cutFrames}
        >
          <Fieldwork />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutter} timing={beat} />
        <TransitionSeries.Sequence name="PC Turf" durationInFrames={shot}>
          <Turf />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={diagonal} timing={beat} />
        <TransitionSeries.Sequence name="Web projects" durationInFrames={shot}>
          <WebProjects />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutter} timing={beat} />
        <TransitionSeries.Sequence name="FRC software" durationInFrames={shot}>
          <Robotics />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={diagonal} timing={beat} />
        <TransitionSeries.Sequence
          name="Robotics leadership"
          durationInFrames={shot}
        >
          <Leadership />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={iris} timing={beat} />
        <TransitionSeries.Sequence
          name="Games and simulation"
          durationInFrames={shot}
        >
          <Arcade />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={diagonal} timing={beat} />
        <TransitionSeries.Sequence
          name="Computer science and tools"
          durationInFrames={shot}
        >
          <Toolkit />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={shutter} timing={beat} />
        <TransitionSeries.Sequence
          name="Trumpet performance"
          durationInFrames={shot}
        >
          <Music />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={beat} />
        <TransitionSeries.Sequence
          name="Bugler’s Holiday"
          durationInFrames={4 * fps + cutFrames}
        >
          <Recital />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={beat} />
        <TransitionSeries.Sequence
          name="Portfolio and contact"
          durationInFrames={8 * fps}
        >
          <Credits />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      <Audio name="Original instrumental score" src={score} />
    </AbsoluteFill>
  );
}
