import { useState, useCallback, useRef } from "react";
import { Canvas, type CanvasHandle } from "./components/Canvas";
import { HandCamera } from "./components/HandCamera";
import { KnobOverlay } from "./components/KnobOverlay";
import { useHandKnobs, type KnobsOutput } from "./hooks/useHandKnobs";
import { useVoiceChat } from "./hooks/useVoiceChat";
import type { HandFrameData } from "./components/HandCamera";
import { allBriefings } from "./data/sampleBriefing";

const DEAD_KNOB: KnobsOutput["left"] = {
  active: false,
  angle: 0,
  smoothAngle: 0,
  thumbPos: { x: 0, y: 0 },
  indexPos: { x: 0, y: 0 },
  wristPos: { x: 0, y: 0 },
  centerPos: { x: 0, y: 0 },
  smoothCenter: { x: 0, y: 0 },
  handSpan: 0,
  smoothSpan: 0,
  pinchDist: 0,
  engaged: false,
};

const DEAD_KNOBS: KnobsOutput = {
  left: { ...DEAD_KNOB },
  right: { ...DEAD_KNOB },
};

function App() {
  const [knobs, setKnobs] = useState<KnobsOutput>(DEAD_KNOBS);
  const [topicIndex, setTopicIndex] = useState(0);
  const [stackPos, setStackPos] = useState({ current: 1, total: 1 });
  const canvasRef = useRef<CanvasHandle>(null);

  const handleStackChange = useCallback((current: number, total: number) => {
    setStackPos({ current, total });
  }, []);

  // Left hand — cycle through topics
  const onLeftTick = useCallback((dir: 1 | -1) => {
    setTopicIndex((prev) => {
      const next = prev - dir;
      if (next < 0) return allBriefings.length - 1;
      if (next >= allBriefings.length) return 0;
      return next;
    });
  }, []);

  // Right hand — deal / undeal from the stack
  const onRightTick = useCallback((dir: 1 | -1) => {
    if (dir < 0) {
      canvasRef.current?.dealCard();
    } else {
      canvasRef.current?.undealCard();
    }
  }, []);

  const { processHands } = useHandKnobs(onLeftTick, onRightTick);

  const handleFrame = useCallback(
    (data: HandFrameData) => {
      const result = processHands(data.landmarks, data.handedness);
      setKnobs(result);
    },
    [processHands]
  );

  const briefing = allBriefings[topicIndex];
  const handActive = knobs.left.active || knobs.right.active;

  const voice = useVoiceChat({ briefing, handActive });

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <HandCamera onFrame={handleFrame} />
      <KnobOverlay
        knobs={knobs}
        leftLabel={briefing.topic}
        rightLabel={`MEDIA ASSET (${stackPos.current}/${stackPos.total})`}
      />
      <Canvas
        key={briefing.topic}
        ref={canvasRef}
        briefing={briefing}
        agentText={voice.response}
        onStackChange={handleStackChange}
        voiceState={voice.state}
        micLevel={voice.micLevel}
      />
    </div>
  );
}

export default App;