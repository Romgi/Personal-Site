import { Composition } from "remotion";
import { PortfolioFilm } from "./Composition";

export function RemotionRoot() {
  return (
    <Composition
      id="Portfolio"
      component={PortfolioFilm}
      width={1920}
      height={1080}
      fps={30}
      durationInFrames={2880}
    />
  );
}
