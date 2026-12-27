import React from 'react';
import { Composition } from 'remotion';
import { WorldLogic } from './Video';
import { WorldHistory } from './History';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="WorldLogic"
        component={WorldLogic}
        durationInFrames={1940}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="WorldHistory"
        component={WorldHistory}
        durationInFrames={1980}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
