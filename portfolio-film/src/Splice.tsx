import { AbsoluteFill } from "remotion";
import type { TransitionPresentationComponentProps } from "@remotion/transitions";

type SpliceProps = { shape: "diagonal" | "iris" | "shutter"; color: string };

function mask(shape: SpliceProps["shape"], progress: number) {
  const p = Math.max(0, Math.min(1, progress));
  if (shape === "iris") return `circle(${p * 122}% at 68% 47%)`;
  if (shape === "shutter") {
    const gap = Math.max(0, 50 - 50 * p);
    return `inset(${gap}% 0%)`;
  }
  const x = p * 128 - 28;
  return `polygon(0 0, ${x + 28}% 0, ${x}% 100%, 0 100%)`;
}

function Splice({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}: TransitionPresentationComponentProps<SpliceProps>) {
  if (presentationDirection === "exiting") return <>{children}</>;
  const { color, shape } = passedProps;
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          background: color,
          clipPath: mask(shape, presentationProgress * 1.25),
        }}
      />
      <AbsoluteFill
        style={{ clipPath: mask(shape, (presentationProgress - 0.15) / 0.85) }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

export const diagonal = {
  component: Splice,
  props: { shape: "diagonal" as const, color: "#ed492d" },
};
export const iris = {
  component: Splice,
  props: { shape: "iris" as const, color: "#f3f1ea" },
};
export const shutter = {
  component: Splice,
  props: { shape: "shutter" as const, color: "#ed492d" },
};
