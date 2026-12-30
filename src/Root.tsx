import React from 'react';
import {Composition} from 'remotion';
import {ClaudeVideoMotion} from './Composition';
export const Root: React.FC = () => (
  <Composition id="ClaudeVideoMotion" component={ClaudeVideoMotion} durationInFrames={900} fps={30} width={1280} height={720} />
);
