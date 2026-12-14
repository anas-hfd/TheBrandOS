"use client";

import { Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

import {
  DEMO_MOTION_DURATION_MS,
  demoMotionBeats,
  demoSonicNotes,
} from "@/content/demo";
import { clamp, cn, easeOutCubic, formatTimecode } from "@/lib/utils";

type WindowWithWebkitAudio = Window &
  typeof globalThis & { webkitAudioContext?: typeof AudioContext };

const DURATION = DEMO_MOTION_DURATION_MS;
const INITIAL_MS = Math.round(DURATION * 0.72);

const WAVE_BARS = Array.from({ length: 54 }, (_, index) => {
  const base = Math.abs(Math.sin(index * 0.68) * Math.cos(index * 0.21));
  const envelope = 0.5 + 0.5 * Math.sin((index / 54) * Math.PI);
  return Math.round(8 + base * envelope * 44);
});

export function DemoMotionSound() {
  const [timeMs, setTimeMs] = useState(INITIAL_MS);
  const [playing, setPlaying] = useState(false);
  const [scored, setScored] = useState(false);
  const [sonicOnly, setSonicOnly] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  const rafRef = useRef<number | null>(null);
  const startRef = useRef(0);
  const startMsRef = useRef(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const sourcesRef = useRef<AudioScheduledSourceNode[]>([]);
  const sonicTimerRef = useRef<number | null>(null);

  const stopSources = useCallback(() => {
    for (const source of sourcesRef.current) {
      try {
        source.stop();
      } catch {
        // Source may already have finished.
      }
    }
    sourcesRef.current = [];
  }, []);

  const stopSonicTimer = useCallback(() => {
    if (sonicTimerRef.current !== null) {
      window.clearTimeout(sonicTimerRef.current);
      sonicTimerRef.current = null;
    }
    setSonicOnly(false);
  }, []);

  const stopAudio = useCallback(() => {
    stopSources();
    stopSonicTimer();
    setScored(false);
  }, [stopSonicTimer, stopSources]);

  const stopAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setPlaying(false);
  }, []);

  const scheduleSonic = useCallback(async (): Promise<boolean> => {
    const AudioCtor =
      window.AudioContext ??
      (window as WindowWithWebkitAudio).webkitAudioContext;

    if (!AudioCtor) {
      setAudioError("Web Audio is not available in this browser. Motion still plays silently.");
      return false;
    }

    try {
      if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
        audioCtxRef.current = new AudioCtor();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") await ctx.resume();

      stopSources();
      const base = ctx.currentTime + 0.06;
      const master = ctx.createGain();
      master.gain.value = 0.85;
      master.connect(ctx.destination);

      for (const note of demoSonicNotes) {
        const start = base + note.time;
        const end = start + note.duration;

        const osc = ctx.createOscillator();
        const shimmer = ctx.createOscillator();
        const gain = ctx.createGain();
        const shimmerGain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(note.frequency, start);
        shimmer.type = "triangle";
        shimmer.frequency.setValueAtTime(note.frequency * 2, start);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(note.gain, start + 0.045);
        gain.gain.exponentialRampToValueAtTime(0.0001, end);

        shimmerGain.gain.setValueAtTime(0.0001, start);
        shimmerGain.gain.exponentialRampToValueAtTime(note.gain * 0.2, start + 0.02);
        shimmerGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.6);

        osc.connect(gain);
        gain.connect(master);
        shimmer.connect(shimmerGain);
        shimmerGain.connect(master);

        osc.start(start);
        osc.stop(end + 0.06);
        shimmer.start(start);
        shimmer.stop(Math.min(end + 0.06, start + 0.68));

        sourcesRef.current.push(osc, shimmer);
      }

      setAudioError(null);
      return true;
    } catch {
      setAudioError("Your browser blocked audio. Tap again or check the site sound settings.");
      return false;
    }
  }, [stopSources]);

  const startPlayback = useCallback(
    (fromMs: number, withScore: boolean, soundOnly = false) => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      stopSources();
      stopSonicTimer();
      setScored(withScore && !soundOnly);

      if (withScore || soundOnly) {
        void scheduleSonic();
      }

      if (soundOnly) {
        setSonicOnly(true);
        sonicTimerRef.current = window.setTimeout(() => {
          setSonicOnly(false);
          sonicTimerRef.current = null;
        }, DURATION + 150);
        return;
      }

      const startAt = fromMs >= DURATION - 30 ? 0 : fromMs;
      setTimeMs(startAt);
      startMsRef.current = startAt;
      startRef.current = performance.now();
      setPlaying(true);

      const tick = (now: number) => {
        const next = startMsRef.current + (now - startRef.current);
        if (next >= DURATION) {
          setTimeMs(DURATION);
          setPlaying(false);
          setScored(false);
          rafRef.current = null;
          return;
        }
        setTimeMs(next);
        rafRef.current = requestAnimationFrame(tick);
      };

      rafRef.current = requestAnimationFrame(tick);
    },
    [scheduleSonic, stopSonicTimer, stopSources],
  );

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (sonicTimerRef.current !== null) window.clearTimeout(sonicTimerRef.current);
      for (const source of sourcesRef.current) {
        try {
          source.stop();
        } catch {
          // Already stopped.
        }
      }
      const ctx = audioCtxRef.current;
      if (ctx && ctx.state !== "closed") void ctx.close();
    };
  }, []);

  const handleTogglePlay = () => {
    if (playing) {
      stopAnimation();
      stopAudio();
      return;
    }
    startPlayback(timeMs, false);
  };

  const handleRestart = () => {
    stopAnimation();
    stopAudio();
    setTimeMs(0);
  };

  const handleScored = () => {
    stopAnimation();
    stopAudio();
    startPlayback(0, true);
  };

  const handleSonic = () => {
    stopAnimation();
    stopAudio();
    if (sonicOnly) return;
    startPlayback(0, false, true);
  };

  const handleScrub = (value: number) => {
    stopAnimation();
    stopAudio();
    setTimeMs(value);
  };

  const handleSeekBeat = (seekMs: number) => {
    stopAnimation();
    stopAudio();
    setTimeMs(seekMs);
  };

  const t = clamp(timeMs / DURATION);
  const eDot = easeOutCubic(clamp((t - 0.02) / 0.18));
  const eArms = easeOutCubic(clamp((t - 0.06) / 0.24));
  const eWord = easeOutCubic(clamp((t - 0.24) / 0.3));
  const eLine = easeOutCubic(clamp((t - 0.5) / 0.24));
  const eTag = easeOutCubic(clamp((t - 0.58) / 0.22));
  const sunScale = 0.7 + 0.3 * easeOutCubic(clamp(t / 0.45));
  const sunOpacity = 0.1 + 0.16 * easeOutCubic(clamp(t / 0.5));

  const currentBeatIndex = demoMotionBeats.reduce(
    (active, beat, index) => (t >= beat.at ? index : active),
    0,
  );
  const waveProgress = playing && scored ? t : null;
  const soundIsLive = sonicOnly || (playing && scored);

  return (
    <div className="motion-panel">
      <div className="panel-heading">
        <div>
          <p className="portal-kicker mono">Motion Studio × Sound Studio / shared timebase</p>
          <h2>Motion and sound, on one playhead.</h2>
        </div>
        <p>
          The reveal is assembled from separate Canvas layers and scored against a 4.8-second
          sonic motif. Scrub the timeline, jump to any beat, or play the reveal with sound.
        </p>
      </div>

      <div className="motion-workspace">
        <div className="motion-main">
          <div className="motion-stage" role="img" aria-label="Vela logo reveal preview stage">
            <span
              className="motion-stage-sun"
              style={{ transform: `scale(${sunScale})`, opacity: sunOpacity }}
              aria-hidden
            />
            <span className="motion-stage-noise" aria-hidden />
            <div className="motion-stage-top mono">
              <span>Vela / Logo reveal</span>
              <span>4.8s · 30 fps · 2.5D layers</span>
            </div>
            <span className="stage-corner stage-corner--tl" aria-hidden />
            <span className="stage-corner stage-corner--tr" aria-hidden />
            <span className="stage-corner stage-corner--bl" aria-hidden />
            <span className="stage-corner stage-corner--br" aria-hidden />

            <div className="stage-composition">
              <svg viewBox="0 0 120 120" className="stage-mark" width="124" height="124" aria-hidden>
                <g
                  fill="#F4EFE7"
                  style={{ opacity: eArms, transform: `translateY(${(1 - eArms) * 28}px)` }}
                >
                  <path d="M13 18 L37 18 L62 88 L62 104 L48 104 Z" />
                  <path d="M107 18 L83 18 L58 88 L58 104 L72 104 Z" />
                </g>
                <circle
                  cx="60"
                  cy="31"
                  r="7.5"
                  fill="#FF5C35"
                  style={{
                    opacity: eDot,
                    transform: `scale(${Math.max(0.01, eDot)})`,
                    transformOrigin: "60px 31px",
                  }}
                />
              </svg>

              <div
                className="stage-word"
                style={{
                  opacity: eWord,
                  transform: `translateY(${(1 - eWord) * 18}px)`,
                  letterSpacing: `${0.04 + (1 - eWord) * 0.26}em`,
                }}
              >
                vela
              </div>
              <div
                className="stage-line"
                style={{ transform: `scaleX(${Math.max(0.001, eLine)})`, opacity: eLine }}
                aria-hidden
              />
              <div
                className="stage-tag"
                style={{ opacity: eTag, transform: `translateY(${(1 - eTag) * 10}px)` }}
              >
                Botanicals for slow mornings
              </div>
            </div>

            <div className="motion-stage-bottom mono">
              <span>
                {formatTimecode(timeMs)} / {formatTimecode(DURATION)}
              </span>
              <span>
                {playing ? (scored ? "Playing · scored" : "Playing · silent") : "Paused"}
              </span>
            </div>
          </div>

          <span className="sr-only" role="status" aria-live="polite">
            {playing ? "Playing motion preview" : "Motion preview paused"} at{" "}
            {formatTimecode(timeMs)} seconds.
          </span>

          <div className="motion-controls">
            <div className="motion-controls-row">
              <button
                type="button"
                className="portal-btn portal-btn--ink portal-btn--sm"
                onClick={handleTogglePlay}
              >
                {playing ? <Pause size={15} aria-hidden /> : <Play size={15} aria-hidden />}
                {playing ? "Pause" : timeMs >= DURATION - 25 ? "Replay reveal" : "Play reveal"}
              </button>
              <button
                type="button"
                className="portal-icon-btn"
                onClick={handleRestart}
                aria-label="Restart preview from zero"
              >
                <RotateCcw size={16} aria-hidden />
              </button>
              <button
                type="button"
                className="portal-btn portal-btn--signal portal-btn--sm"
                onClick={handleScored}
              >
                <Volume2 size={15} aria-hidden />
                {playing && scored ? "Restart scored" : "Play scored"}
              </button>
              <span className="motion-timecode mono">
                {formatTimecode(timeMs)} <span>/ {formatTimecode(DURATION)}</span>
              </span>
            </div>

            <div className="motion-scrubber">
              <label htmlFor="motion-playhead" className="sr-only">
                Motion timeline playhead
              </label>
              <input
                id="motion-playhead"
                type="range"
                min={0}
                max={DURATION}
                step={10}
                value={Math.round(timeMs)}
                onChange={(event) => handleScrub(Number(event.target.value))}
                aria-valuetext={`${formatTimecode(timeMs)} of ${formatTimecode(DURATION)} seconds`}
                style={{ "--progress": `${(timeMs / DURATION) * 100}%` } as CSSProperties}
              />
              <div className="motion-ruler mono" aria-hidden>
                {demoMotionBeats.map((beat) => (
                  <span key={beat.timecode} style={{ left: `${beat.at * 100}%` }}>
                    {beat.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <aside className={cn("sound-card", soundIsLive && "is-live")}>
          <div className="sound-card-head">
            <span className="mono">Sound Studio preview</span>
            <span className="live-chip live-chip--light mono">
              <span className="dot" aria-hidden />
              Web Audio
            </span>
          </div>
          <h3>Vela Sonic ID</h3>
          <p className="sound-card-sub">3-note motif + octave shimmer · C4 · G4 · E5 · C5</p>

          <div className="sound-wave" aria-hidden>
            {WAVE_BARS.map((height, index) => {
              const played =
                waveProgress !== null && index / WAVE_BARS.length <= waveProgress;
              return (
                <span
                  key={index}
                  className={cn("sound-bar", played && "is-played")}
                  style={{ height: `${height}px`, animationDelay: `${-(index % 10) * 85}ms` }}
                />
              );
            })}
          </div>

          <div className="sound-notes mono" aria-hidden>
            {demoSonicNotes.map((note) => (
              <span key={note.label}>
                <i />
                {note.label} · {note.time.toFixed(2)}s
              </span>
            ))}
          </div>

          <div className="sound-actions">
            <button
              type="button"
              className="portal-btn portal-btn--light portal-btn--sm"
              onClick={handleSonic}
            >
              {sonicOnly ? <VolumeX size={15} aria-hidden /> : <Play size={15} aria-hidden />}
              {sonicOnly ? "Stop sound" : "Play sonic ID"}
            </button>
            <span className="sound-hint mono">4.8 s · shares Motion timebase</span>
          </div>

          {audioError ? (
            <p className="sound-error" role="alert">
              {audioError}
            </p>
          ) : null}

          <p className="sound-footnote">
            Synthesized live in your browser to demonstrate the shared timebase. The desktop
            Pre-Alpha Prototype edits recorded audio masters in Sound Studio; this browser preview
            is not an exported audio file.
          </p>
        </aside>
      </div>

      <div className="motion-details">
        <div className="motion-beats">
          <div className="motion-details-head">
            <span className="mono">Storyboard / 4 beats</span>
            <span className="mono">Select to seek</span>
          </div>
          <ol>
            {demoMotionBeats.map((beat, index) => {
              const active = index === currentBeatIndex;
              return (
                <li key={beat.timecode}>
                  <button
                    type="button"
                    className={cn("beat-btn", active && "is-active")}
                    onClick={() => handleSeekBeat(beat.seekMs)}
                    aria-current={active ? "step" : undefined}
                  >
                    <span className="beat-time mono">{beat.timecode}</span>
                    <span className="beat-text">
                      <strong>{beat.label}</strong>
                      <span>{beat.description}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="motion-notes-card">
          <span className="portal-kicker mono">What is live here</span>
          <h3>One timebase. Real layers. Real provenance.</h3>
          <ul className="check-list">
            <li>The mark resolves as separate vector layers, not a flattened image.</li>
            <li>Scored playback schedules the sonic motif against the motion timeline.</li>
            <li>Motion Studio and Sound Studio share the 4.8-second timebase.</li>
            <li>In this browser demo, both are recreated natively; nothing is pre-rendered video.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
