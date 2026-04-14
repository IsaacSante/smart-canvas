import { useState, useRef, useCallback, useEffect } from "react";
import type { TopicBriefing } from "../types";

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY as string;
const ELEVEN_LABS_API_KEY = import.meta.env.VITE_ELEVEN_LABS_API_KEY as string;

const ELEVEN_VOICE_ID = "VuLPiW02W0Qm8465ksBZ";

// Silence detection config
const SILENCE_THRESHOLD = 0.015;
const SILENCE_DURATION_MS = 1500;
const MIN_SPEECH_MS = 500;
const MIN_PEAK_RMS = 0.03; // utterance must hit this RMS to be worth sending

export type VoiceChatState = "idle" | "listening" | "transcribing" | "thinking" | "speaking";

interface UseVoiceChatOptions {
  briefing: TopicBriefing;
  handActive: boolean;
}

export function useVoiceChat({ briefing, handActive }: UseVoiceChatOptions) {
  const [state, setState] = useState<VoiceChatState>("idle");
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [micLevel, setMicLevel] = useState(0);

  // Persistent mic refs — stay alive across utterances
  const streamRef = useRef<MediaStream | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const micReadyRef = useRef(false);

  // Per-utterance refs
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const silenceTimerRef = useRef<number | null>(null);
  const speechStartRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const listeningRef = useRef(false);
  const peakRmsRef = useRef(0);
  const envRef = useRef(0);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const conversationRef = useRef<{ role: string; content: string }[]>([]);
  const briefingRef = useRef(briefing);
  briefingRef.current = briefing;

  // ── Acquire mic once and keep it open ──
  const initMic = useCallback(async () => {
    if (micReadyRef.current) return true;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const audioCtx = new AudioContext();
      audioCtxRef.current = audioCtx;
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 512;
      source.connect(analyser);
      analyserRef.current = analyser;

      micReadyRef.current = true;
      return true;
    } catch (err) {
      console.error("Mic access error:", err);
      setError("Microphone access denied");
      return false;
    }
  }, []);

  // ── Start a new recording + silence detection cycle ──
  const beginListening = useCallback(() => {
    if (!micReadyRef.current || !streamRef.current || !analyserRef.current) return;
    if (listeningRef.current) return;

    listeningRef.current = true;
    setState("listening");
    setError(null);
    speechStartRef.current = null;
    peakRmsRef.current = 0;

    const recorder = new MediaRecorder(streamRef.current, {
      mimeType: MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
        ? "audio/webm;codecs=opus"
        : "audio/webm",
    });
    recorderRef.current = recorder;
    chunksRef.current = [];

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };

    recorder.onstop = () => {
      listeningRef.current = false;
      if (chunksRef.current.length > 0 && peakRmsRef.current >= MIN_PEAK_RMS) {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        processUtterance(blob);
      } else {
        // Too quiet — discard and resume listening
        beginListening();
      }
    };

    recorder.start(100);

    // Silence detection loop
    const analyser = analyserRef.current;
    const dataArray = new Float32Array(analyser.fftSize);

    const checkSilence = () => {
      if (!listeningRef.current) return;

      analyser.getFloatTimeDomainData(dataArray);
      let sum = 0;
      for (let i = 0; i < dataArray.length; i++) {
        sum += dataArray[i] * dataArray[i];
      }
      const rms = Math.sqrt(sum / dataArray.length);
      if (rms > peakRmsRef.current) peakRmsRef.current = rms;
      // Envelope follower — gentle attack, very slow release so the glow
      // ebbs and flows naturally rather than snapping.
      const attack = 0.18;
      const release = 0.025;
      const env = envRef.current;
      envRef.current = rms > env ? env + (rms - env) * attack : env + (rms - env) * release;
      setMicLevel(envRef.current);
      const now = Date.now();

      if (rms > SILENCE_THRESHOLD) {
        if (!speechStartRef.current) speechStartRef.current = now;
        if (silenceTimerRef.current) {
          clearTimeout(silenceTimerRef.current);
          silenceTimerRef.current = null;
        }
      } else if (speechStartRef.current) {
        const speechDuration = now - speechStartRef.current;
        if (speechDuration > MIN_SPEECH_MS && !silenceTimerRef.current) {
          silenceTimerRef.current = window.setTimeout(() => {
            // Utterance done — stop recorder only (mic stays open)
            listeningRef.current = false;
            if (recorderRef.current && recorderRef.current.state !== "inactive") {
              recorderRef.current.stop();
            }
          }, SILENCE_DURATION_MS);
        }
      }

      rafRef.current = requestAnimationFrame(checkSilence);
    };

    rafRef.current = requestAnimationFrame(checkSilence);
  }, []);

  // ── Process utterance: STT → LLM → TTS → resume listening ──
  const processUtterance = useCallback(async (audioBlob: Blob) => {
    try {
      // Step 1: Transcribe
      setState("transcribing");
      const formData = new FormData();
      formData.append("file", audioBlob, "audio.webm");
      formData.append("model", "whisper-large-v3");

      const sttRes = await fetch(
        "https://api.groq.com/openai/v1/audio/transcriptions",
        {
          method: "POST",
          headers: { Authorization: `Bearer ${GROQ_API_KEY}` },
          body: formData,
        }
      );

      if (!sttRes.ok) throw new Error(`Groq STT failed: ${sttRes.status}`);

      const sttData = await sttRes.json();
      const userText = sttData.text?.trim();
      if (!userText) {
        beginListening();
        return;
      }

      setTranscript(userText);

      // Step 2: LLM
      setState("thinking");
      const b = briefingRef.current;

      const contextParts = [
        `Topic: "${b.title}" (${b.content_type}, ${b.date}).`,
      ];
      if (b.system_note) contextParts.push(b.system_note);
      for (const block of b.blocks) {
        if (block.context) {
          if (block.context.overview) contextParts.push(block.context.overview);
          if (block.context.detail) contextParts.push(block.context.detail);
          if (block.context.reviews) contextParts.push(block.context.reviews);
        }
      }

      const systemMsg = {
        role: "system",
        content: contextParts.join("\n\n") +
          "\n\nYou're a friend having a casual conversation about this topic. Talk like a real person — short, natural, no filler. One sentence is fine. Never use bullet points or lists. Don't over-explain. Match the energy of whatever they said.",
      };

      conversationRef.current.push({ role: "user", content: userText });

      const chatRes = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${GROQ_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: [systemMsg, ...conversationRef.current],
            temperature: 0.8,
            max_tokens: 120,
          }),
        }
      );

      if (!chatRes.ok) throw new Error(`Groq LLM failed: ${chatRes.status}`);

      const chatData = await chatRes.json();
      const assistantText = chatData.choices?.[0]?.message?.content?.trim() || "";

      setResponse(assistantText);
      conversationRef.current.push({ role: "assistant", content: assistantText });

      // Step 3: TTS
      setState("speaking");

      const ttsRes = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${ELEVEN_VOICE_ID}/stream`,
        {
          method: "POST",
          headers: {
            "xi-api-key": ELEVEN_LABS_API_KEY,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            text: assistantText,
            model_id: "eleven_turbo_v2_5",
            voice_settings: { stability: 0.5, similarity_boost: 0.75 },
          }),
        }
      );

      if (!ttsRes.ok) throw new Error(`ElevenLabs TTS failed: ${ttsRes.status}`);

      const ttsBlob = await ttsRes.blob();
      const audioUrl = URL.createObjectURL(ttsBlob);
      const audio = new Audio(audioUrl);
      audioElRef.current = audio;

      await new Promise<void>((resolve) => {
        audio.onended = () => { URL.revokeObjectURL(audioUrl); resolve(); };
        audio.onerror = () => { URL.revokeObjectURL(audioUrl); resolve(); };
        audio.play();
      });

      // Resume listening automatically
      beginListening();
    } catch (err) {
      console.error("Voice chat error:", err);
      setError(err instanceof Error ? err.message : "Unknown error");
      // Still resume listening on error
      beginListening();
    }
  }, [beginListening]);

  // ── Tear down mic completely ──
  const shutdown = useCallback(() => {
    listeningRef.current = false;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }
    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
    micReadyRef.current = false;
    setState("idle");
  }, []);

  // ── Acquire mic on mount, clean up on unmount ──
  useEffect(() => {
    initMic();
    return () => shutdown();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Start/stop listening based on hand presence ──
  useEffect(() => {
    if (!micReadyRef.current) return;
    if (handActive && state === "idle") {
      beginListening();
    } else if (!handActive && state === "listening") {
      listeningRef.current = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      if (recorderRef.current && recorderRef.current.state !== "inactive") {
        // Discard — don't process partial audio when hand disappears
        recorderRef.current.ondataavailable = null;
        recorderRef.current.onstop = null;
        recorderRef.current.stop();
      }
      setState("idle");
    }
  }, [handActive, state, beginListening]);

  // Reset conversation when topic changes
  useEffect(() => {
    conversationRef.current = [];
    setTranscript("");
    setResponse("");
  }, [briefing.topic]);

  // Zero the mic meter whenever we're not actively listening
  useEffect(() => {
    if (state !== "listening") {
      envRef.current = 0;
      setMicLevel(0);
    }
  }, [state]);

  const toggle = useCallback(() => {
    if (state === "idle" && !micReadyRef.current) {
      initMic().then((ok) => { if (ok) beginListening(); });
    } else if (state === "idle") {
      beginListening();
    } else if (state === "listening") {
      listeningRef.current = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      if (recorderRef.current && recorderRef.current.state !== "inactive") {
        recorderRef.current.stop();
      }
      setState("idle");
    } else if (state === "speaking") {
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current = null;
      }
      beginListening();
    }
  }, [state, initMic, beginListening]);

  return { state, transcript, response, error, toggle, micLevel };
}
