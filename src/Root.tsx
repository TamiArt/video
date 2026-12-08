import React from "react";
import { Composition } from "remotion";
import { MontageWorks } from "./compositions/MontageWorks";
import { TriVeshchi } from "./compositions/TriVeshchi";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="TriVeshchi"
      component={TriVeshchi}
      durationInFrames={750}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="MontageWorks"
      component={MontageWorks}
      durationInFrames={150}
      fps={30}
      width={1080}
      height={1920}
    />
  </>
);
