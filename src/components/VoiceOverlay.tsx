import type { VoiceChatState } from "../hooks/useVoiceChat";

interface Props {
  state: VoiceChatState;
  transcript: string;
  response: string;
  error: string | null;
  onToggle: () => void;
}

const STATE_LABELS: Record<VoiceChatState, string> = {
  idle: "MIC OFF",
  listening: "LISTENING",
  transcribing: "TRANSCRIBING",
  thinking: "THINKING",
  speaking: "SPEAKING",
};

export function VoiceOverlay({
  state,
  transcript,
  response,
  error,
  onToggle,
}: Props) {
  const isActive = state !== "idle";

  return (
    <div className="voice-overlay">
      <button
        className={`voice-btn ${isActive ? "voice-btn-active" : ""}`}
        onClick={onToggle}
        title={isActive ? "Stop" : "Start voice chat"}
      >
        <div className={`voice-indicator ${isActive ? "voice-indicator-pulse" : ""}`} />
        <span className="voice-btn-label">{STATE_LABELS[state]}</span>
      </button>

      {(transcript || response || error) && (
        <div className="voice-transcript">
          {transcript && (
            <div className="voice-line voice-line-user">
              <span className="voice-tag">YOU</span> {transcript}
            </div>
          )}
          {response && (
            <div className="voice-line voice-line-assistant">
              <span className="voice-tag">AI</span> {response}
            </div>
          )}
          {error && (
            <div className="voice-line voice-line-error">
              <span className="voice-tag">ERR</span> {error}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
