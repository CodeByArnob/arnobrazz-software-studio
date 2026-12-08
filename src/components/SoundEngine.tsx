"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

interface SoundContextValue {
  enabled: boolean;
  toggleSound: () => void;
  enableSound: () => void;
  playHover: () => void;
  playClick: () => void;
  playMaskSwell: () => void;
  playToneShift: (ascending?: boolean) => void;
}

const SoundContext = createContext<SoundContextValue | undefined>(undefined);

interface AmbientNodes {
  masterGain: GainNode;
  oscillators: OscillatorNode[];
  lfo: OscillatorNode;
}

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const sfxBusRef = useRef<GainNode | null>(null);
  const ambientRef = useRef<AmbientNodes | null>(null);
  const lastHoverTimeRef = useRef(0);

  const ensureContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;

      const ctx = new AudioCtx();

      // Master compressor for studio-clean headroom without clipping
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-16, ctx.currentTime);
      compressor.knee.setValueAtTime(18, ctx.currentTime);
      compressor.ratio.setValueAtTime(3, ctx.currentTime);
      compressor.attack.setValueAtTime(0.005, ctx.currentTime);
      compressor.release.setValueAtTime(0.15, ctx.currentTime);
      compressor.connect(ctx.destination);

      const sfxGain = ctx.createGain();
      sfxGain.gain.setValueAtTime(0.55, ctx.currentTime);
      sfxGain.connect(compressor);

      ctxRef.current = ctx;
      sfxBusRef.current = sfxGain;
    }

    if (ctxRef.current.state === "suspended") {
      void ctxRef.current.resume();
    }
    return ctxRef.current;
  }, []);

  const startAmbientPad = useCallback(() => {
    const ctx = ensureContext();
    if (!ctx || !sfxBusRef.current) return;

    if (ambientRef.current) {
      const now = ctx.currentTime;
      ambientRef.current.masterGain.gain.cancelScheduledValues(now);
      ambientRef.current.masterGain.gain.setValueAtTime(
        ambientRef.current.masterGain.gain.value,
        now
      );
      ambientRef.current.masterGain.gain.linearRampToValueAtTime(0.065, now + 1.1);
      return;
    }

    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.065, now + 1.4);

    // Warm analog low-pass filter
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(360, now);
    filter.Q.setValueAtTime(0.9, now);

    // Slow breathing LFO modulating filter cutoff
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = "sine";
    lfo.frequency.setValueAtTime(0.09, now);
    lfoGain.gain.setValueAtTime(110, now);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start(now);

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Warm A-minor 9 chord harmonics (A2, E3, A3, B3, C4)
    const freqs = [110, 164.81, 220, 246.94, 261.63];
    const detunes = [-4, 3, 0, -5, 5];

    const oscillators = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      const voiceGain = ctx.createGain();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime(detunes[idx], now);
      voiceGain.gain.setValueAtTime(idx < 2 ? 0.28 : 0.12, now);
      osc.connect(voiceGain);
      voiceGain.connect(filter);
      osc.start(now);
      return osc;
    });

    ambientRef.current = { masterGain, oscillators, lfo };
  }, [ensureContext]);

  const stopAmbientPad = useCallback(() => {
    const ctx = ctxRef.current;
    const ambient = ambientRef.current;
    if (!ctx || !ambient) return;

    const now = ctx.currentTime;
    ambient.masterGain.gain.cancelScheduledValues(now);
    ambient.masterGain.gain.setValueAtTime(ambient.masterGain.gain.value, now);
    ambient.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.55);
  }, []);

  const playHover = useCallback(() => {
    if (!enabled) return;
    const nowMs = performance.now();
    if (nowMs - lastHoverTimeRef.current < 65) return;
    lastHoverTimeRef.current = nowMs;

    const ctx = ensureContext();
    const bus = sfxBusRef.current;
    if (!ctx || !bus) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = "sine";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.045);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1400, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.075, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(bus);

    osc.start(now);
    osc.stop(now + 0.06);
  }, [enabled, ensureContext]);

  const playClick = useCallback(() => {
    if (!enabled) return;
    const ctx = ensureContext();
    const bus = sfxBusRef.current;
    if (!ctx || !bus) return;

    const now = ctx.currentTime;

    // Warm tactile body thump
    const bodyOsc = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    bodyOsc.type = "triangle";
    bodyOsc.frequency.setValueAtTime(210, now);
    bodyOsc.frequency.exponentialRampToValueAtTime(85, now + 0.045);
    bodyGain.gain.setValueAtTime(0.14, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    bodyOsc.connect(bodyGain);
    bodyGain.connect(bus);
    bodyOsc.start(now);
    bodyOsc.stop(now + 0.055);

    // Crisp transient ping
    const pingOsc = ctx.createOscillator();
    const pingGain = ctx.createGain();
    pingOsc.type = "sine";
    pingOsc.frequency.setValueAtTime(1180, now);
    pingOsc.frequency.exponentialRampToValueAtTime(740, now + 0.03);
    pingGain.gain.setValueAtTime(0.045, now);
    pingGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
    pingOsc.connect(pingGain);
    pingGain.connect(bus);
    pingOsc.start(now);
    pingOsc.stop(now + 0.04);
  }, [enabled, ensureContext]);

  const playMaskSwell = useCallback(() => {
    if (!enabled) return;
    const ctx = ensureContext();
    const bus = sfxBusRef.current;
    if (!ctx || !bus) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(329.63, now);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.14);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.04, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

    osc.connect(gain);
    gain.connect(bus);
    osc.start(now);
    osc.stop(now + 0.18);
  }, [enabled, ensureContext]);

  const playToneShift = useCallback(
    (ascending = true) => {
      if (!enabled) return;
      const ctx = ensureContext();
      const bus = sfxBusRef.current;
      if (!ctx || !bus) return;

      const now = ctx.currentTime;
      const notes = ascending ? [440, 659.25] : [659.25, 440];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + i * 0.045;
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.06, start + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.16);
        osc.connect(gain);
        gain.connect(bus);
        osc.start(start);
        osc.stop(start + 0.18);
      });
    },
    [enabled, ensureContext]
  );

  const enableSound = useCallback(() => {
    setEnabled(true);
    startAmbientPad();
    // Immediate feedback chime
    const ctx = ensureContext();
    const bus = sfxBusRef.current;
    if (ctx && bus) {
      const now = ctx.currentTime;
      [440, 554.37, 659.25].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const t = now + idx * 0.055;
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.055, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
        osc.connect(g);
        g.connect(bus);
        osc.start(t);
        osc.stop(t + 0.26);
      });
    }
  }, [ensureContext, startAmbientPad]);

  const toggleSound = useCallback(() => {
    if (enabled) {
      setEnabled(false);
      stopAmbientPad();
    } else {
      enableSound();
    }
  }, [enabled, enableSound, stopAmbientPad]);

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        void ctxRef.current.close();
      }
    };
  }, []);

  return (
    <SoundContext.Provider
      value={{
        enabled,
        toggleSound,
        enableSound,
        playHover,
        playClick,
        playMaskSwell,
        playToneShift,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
}

export function useSoundEngine() {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    throw new Error("useSoundEngine must be used within SoundProvider");
  }
  return ctx;
}

export function SoundHud() {
  const { enabled, toggleSound } = useSoundEngine();

  return (
    <div className="fixed bottom-8 right-5 z-40 hidden 2xl:block">
      <button
        type="button"
        onClick={toggleSound}
        aria-pressed={enabled}
        aria-label={enabled ? "Turn studio sound off" : "Turn studio sound on"}
        data-cursor="contract"
        style={{ writingMode: "vertical-rl" }}
        className="group flex rotate-180 items-center gap-2.5 rounded-full border border-border bg-surface/85 px-2 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ink shadow-lg backdrop-blur-md transition-colors hover:border-accent"
      >
        <span className="text-ink-muted transition-colors group-hover:text-ink">
          Sound
        </span>
        <span className="font-bold text-accent">
          {enabled ? "On" : "Off"}
        </span>
        <span className="flex items-center gap-[2px]" aria-hidden="true">
          {[0.5, 1, 0.65].map((w, i) => (
            <span
              key={i}
              className={`h-[2px] rounded-full transition-all duration-300 ${
                enabled ? "bg-accent animate-pulse" : "bg-ink-muted/45"
              }`}
              style={{ width: enabled ? `${Math.round(w * 11)}px` : "3px" }}
            />
          ))}
        </span>
      </button>
    </div>
  );
}
