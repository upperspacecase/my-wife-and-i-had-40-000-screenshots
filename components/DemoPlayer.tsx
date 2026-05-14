"use client";

import { Player } from "@remotion/player";
import { Demo, DEMO_DURATION_FRAMES, DEMO_FPS } from "@/remotion/Demo";

export function DemoPlayer() {
  return (
    <Player
      component={Demo}
      durationInFrames={DEMO_DURATION_FRAMES}
      fps={DEMO_FPS}
      compositionWidth={1280}
      compositionHeight={800}
      autoPlay
      loop
      controls={false}
      style={{
        width: "100%",
        height: "100%",
        borderRadius: 20,
        overflow: "hidden",
      }}
    />
  );
}
