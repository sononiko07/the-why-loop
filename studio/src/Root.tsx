import { Composition, Still } from "remotion";
import { calcEpisode, Episode } from "./Episode";
import { Thumbnail } from "./Thumbnail";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Long"
        component={Episode}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
        calculateMetadata={calcEpisode}
        defaultProps={{ vertical: false, captions: false, series: "", scenes: [] }}
      />
      <Composition
        id="Short"
        component={Episode}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        calculateMetadata={calcEpisode}
        defaultProps={{ vertical: true, captions: true, series: "", scenes: [] }}
      />
      <Still
        id="Thumb"
        component={Thumbnail}
        width={1280}
        height={720}
        defaultProps={{ series: "Why does it happen?", headline: "Why is the sky *blue*?", big: "?" }}
      />
    </>
  );
};
