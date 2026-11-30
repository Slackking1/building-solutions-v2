import React from "react";
import { Composition } from "remotion";
import { Clip1Opener } from "./clips/Clip1Opener";
import { Clip2Showcase } from "./clips/Clip2Showcase";
import { Clip3FeedbackLoop } from "./clips/Clip3FeedbackLoop";
import { FPS, HEIGHT, WIDTH } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Clip1Opener"
        component={Clip1Opener}
        durationInFrames={28 * FPS}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Clip2Showcase"
        component={Clip2Showcase}
        durationInFrames={16 * FPS}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Clip3FeedbackLoop"
        component={Clip3FeedbackLoop}
        durationInFrames={20 * FPS}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
