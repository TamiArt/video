import React from "react";
import { Composition } from "remotion";
import { MontageWorks } from "./compositions/MontageWorks";

export const RemotionRoot: React.FC = () => (
  <>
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
