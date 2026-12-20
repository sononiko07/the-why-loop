import { Composition, Still } from "remotion";
import { calcEpisode, Episode } from "./Episode";
import { Thumbnail } from "./Thumbnail";
import { calcShortV3, ShortV3 } from "./ShortV3";
import { ShortV4 } from "./ShortV4";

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
      <Composition
        id="ShortV3"
        component={ShortV3}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        calculateMetadata={calcShortV3}
        defaultProps={{ title: "", lines: [] }}
      />
      <Composition
        id="ShortV4"
        component={ShortV4}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        calculateMetadata={calcShortV3}
        defaultProps={{ title: "", lines: [] }}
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
