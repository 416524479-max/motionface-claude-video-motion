import React, { useRef, useLayoutEffect, useState } from "react";
import {
  Composition,
  registerRoot,
  Audio,
  useCurrentFrame,
  staticFile,
  delayRender,
  continueRender,
  cancelRender,
} from "remotion";
import { draw } from "./film.js";

const ready = Promise.all(
  ["Pen", "Bold", "Latin"].map(async (family) => {
    const face = new FontFace(
      family,
      'url("' + staticFile(family + ".woff2") + '")',
    );
    document.fonts.add(await face.load());
  }),
);
function Film({ audio = true }) {
  const frame = useCurrentFrame(),
    canvas = useRef(null);
  const [handle] = useState(() => delayRender("Load local fonts"));
  const [loaded, setLoaded] = useState(false);
  useLayoutEffect(() => {
    let active = true;
    ready
      .then(() => {
        if (active) setLoaded(true);
      })
      .catch(cancelRender);
    return () => {
      active = false;
    };
  }, []);
  useLayoutEffect(() => {
    if (loaded) {
      draw(canvas.current, frame);
      continueRender(handle);
    }
  }, [loaded, frame, handle]);
  return (
    <>
      <canvas
        ref={canvas}
        width={1280}
        height={720}
        style={{ display: "block", width: "100%", height: "100%" }}
      />
      {audio && <Audio src={staticFile("track.m4a")} />}
    </>
  );
}
const Root = () => (
  <Composition
    id="MotionFace"
    component={Film}
    durationInFrames={900}
    fps={30}
    width={1280}
    height={720}
    defaultProps={{ audio: true }}
  />
);
registerRoot(Root);
