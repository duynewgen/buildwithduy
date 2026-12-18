"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Maximize, Minimize, Settings } from "lucide-react";

type Mode = "up" | "down";

/** count up stops here (999:59) so the cards never overflow */
const MAX_SECONDS = 999 * 60 + 59;
const DEFAULT_DURATION = 10 * 60;

/** speed slider: 0–100, log scale around a real second at 50 (0.05s to 20s) */
const SPEED_DEFAULT = 50;
function msPerSecond(slider: number) {
  return 1000 * 20 ** ((slider - 50) / 50);
}

const pad = (n: number) => String(n).padStart(2, "0");

export function OtherTimer() {
  const [mode, setMode] = useState<Mode>("up");
  const [duration, setDuration] = useState(DEFAULT_DURATION);
  // where count up starts from
  const [upStart, setUpStart] = useState(0);
  const [value, setValue] = useState(0);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(SPEED_DEFAULT);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);

  const ms = msPerSecond(speed);
  const msRef = useRef(ms);
  const modeRef = useRef(mode);
  useEffect(() => {
    msRef.current = ms;
    modeRef.current = mode;
  }, [ms, mode]);

  // virtual time: real ms divided by how long one "second" lasts
  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let last = performance.now();
    let frac = 0;

    const tick = (now: number) => {
      frac += (now - last) / msRef.current;
      last = now;
      const steps = Math.floor(frac);
      if (steps > 0) {
        frac -= steps;
        setValue((v) => {
          if (modeRef.current === "down") {
            const next = Math.max(0, v - steps);
            if (next === 0) setRunning(false);
            return next;
          }
          const next = Math.min(MAX_SECONDS, v + steps);
          if (next === MAX_SECONDS) setRunning(false);
          return next;
        });
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);

  const startValue = mode === "down" ? duration : upStart;

  const toggle = useCallback(() => {
    if (running) {
      setRunning(false);
      return;
    }
    // a finished countdown starts over from the top
    if (mode === "down" && value === 0) setValue(duration);
    if (mode === "up" && value === MAX_SECONDS) setValue(upStart);
    setRunning(true);
  }, [running, mode, value, duration, upStart]);

  const reset = useCallback(() => {
    setRunning(false);
    setValue(startValue);
  }, [startValue]);

  function switchMode(next: Mode) {
    setMode(next);
    setRunning(false);
    setValue(next === "down" ? duration : upStart);
  }

  function changeStartTime(minutes: number, seconds: number) {
    const total = Math.min(
      MAX_SECONDS,
      Math.max(0, Math.floor(minutes) * 60 + Math.floor(seconds)),
    );
    if (mode === "down") setDuration(total);
    else setUpStart(total);
    if (!running) setValue(total);
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, button, select, textarea")) return;
      if (event.key === " ") {
        event.preventDefault();
        toggle();
      } else if (event.key === "r" || event.key === "R") {
        reset();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle, reset]);

  // iphone safari can't take a page full screen, so the option only shows where it works
  useEffect(() => {
    const sync = () => setFullscreen(Boolean(document.fullscreenElement));
    const frame = requestAnimationFrame(() =>
      setCanFullscreen(Boolean(document.fullscreenEnabled)),
    );
    document.addEventListener("fullscreenchange", sync);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("fullscreenchange", sync);
    };
  }, []);

  function toggleFullscreen() {
    // some embedded browsers refuse full screen; the button then does nothing
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  }

  // the settings menu closes on an outside click or escape
  useEffect(() => {
    if (!settingsOpen) return;
    const onDown = (event: PointerEvent) => {
      if (!settingsRef.current?.contains(event.target as Node)) {
        setSettingsOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSettingsOpen(false);
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [settingsOpen]);

  // from 1 hour on the clock reads h:mm:ss, with a third card for the hours
  const hours = Math.floor(value / 3600);
  const minutes =
    hours > 0 ? Math.floor((value % 3600) / 60) : Math.floor(value / 60);
  const seconds = value % 60;
  // a flip has to finish before the next one starts
  const flipMs = Math.min(600, ms * 0.85);

  const pill =
    "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border px-4 py-1.5 text-sm transition";
  const quietPill = `${pill} border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-600 hover:text-zinc-100`;

  return (
    <div className="flex h-full w-full flex-col bg-black font-sans text-white">
      <div className="flex min-h-0 flex-1 items-center justify-center px-4 pt-8">
        <div
          className={`flex gap-[0.07em] leading-none font-semibold tabular-nums ${
            hours > 0 ? "text-[min(16vw,32vh)]" : "text-[min(24vw,36vh)]"
          }`}
          aria-live="off"
          role="timer"
          aria-label={`${hours > 0 ? `${hours} ${hours === 1 ? "hour" : "hours"} ` : ""}${minutes} minutes ${seconds} seconds`}
        >
          {hours > 0 ? (
            <FlipCard value={String(hours)} flipMs={flipMs} />
          ) : null}
          <FlipCard value={pad(minutes)} flipMs={flipMs} />
          <FlipCard value={pad(seconds)} flipMs={flipMs} />
        </div>
      </div>

      <div className="flex items-center justify-center gap-3 px-4 pt-6 pb-8">
        <button
          type="button"
          onClick={toggle}
          className={`${pill} min-w-20 border-zinc-100 bg-zinc-100 text-black hover:bg-white`}
        >
          {running ? "Pause" : "Start"}
        </button>
        <button type="button" onClick={reset} className={quietPill}>
          Reset
        </button>

        <div ref={settingsRef} className="relative">
          <button
            type="button"
            onClick={() => setSettingsOpen((open) => !open)}
            aria-expanded={settingsOpen}
            aria-controls="timer-settings"
            className={`${quietPill} ${settingsOpen ? "border-zinc-600 text-zinc-100" : ""}`}
          >
            <Settings aria-hidden className="h-3.5 w-3.5" strokeWidth={2} />
            Settings
          </button>

          {/* opens upward, anchored to the right edge of the settings pill */}
          <div
            id="timer-settings"
            role="dialog"
            aria-label="Timer settings"
            className={`absolute right-0 bottom-full mb-2 w-[min(18rem,calc(100vw-2rem))] origin-bottom-right rounded-2xl border border-zinc-800 bg-zinc-950 p-4 text-sm text-zinc-400 shadow-2xl shadow-black transition duration-200 ease-out ${
              settingsOpen
                ? "visible scale-100 opacity-100"
                : "invisible scale-95 opacity-0"
            }`}
          >
            <p className="mb-2 text-xs text-zinc-500">Mode</p>
            <div className="flex rounded-full border border-zinc-800 bg-black p-0.5">
              {(
                [
                  ["up", "Count up"],
                  ["down", "Count down"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => switchMode(id)}
                  className={`flex-1 cursor-pointer rounded-full px-3 py-1 transition ${
                    mode === id
                      ? "bg-zinc-100 text-black"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <p className="mt-4 mb-2 text-xs text-zinc-500">
              {mode === "down" ? "Count down from" : "Start counting from"}
            </p>
            <div className="flex items-center gap-1 rounded-full border border-zinc-800 bg-black px-4 py-1.5">
              <label className="sr-only" htmlFor="timer-minutes">
                Minutes
              </label>
              <input
                id="timer-minutes"
                type="number"
                min={0}
                max={999}
                value={Math.floor(startValue / 60)}
                onChange={(event) =>
                  changeStartTime(
                    Number(event.target.value) || 0,
                    startValue % 60,
                  )
                }
                className="w-12 bg-transparent text-right text-zinc-100 tabular-nums outline-none"
              />
              <span>:</span>
              <label className="sr-only" htmlFor="timer-seconds">
                Seconds
              </label>
              <input
                id="timer-seconds"
                type="number"
                min={0}
                max={59}
                value={pad(startValue % 60)}
                onChange={(event) =>
                  changeStartTime(
                    Math.floor(startValue / 60),
                    Math.min(59, Number(event.target.value) || 0),
                  )
                }
                className="w-9 bg-transparent text-zinc-100 tabular-nums outline-none"
              />
              <span className="ml-auto text-xs text-zinc-500">min : sec</span>
            </div>

            <div className="mt-4 mb-2 flex items-baseline justify-between text-xs text-zinc-500">
              <label htmlFor="timer-speed">1 second lasts</label>
              <span className="flex items-baseline gap-2">
                {speed !== SPEED_DEFAULT ? (
                  <button
                    type="button"
                    onClick={() => setSpeed(SPEED_DEFAULT)}
                    className="cursor-pointer underline-offset-2 hover:text-zinc-100 hover:underline"
                  >
                    Real time
                  </button>
                ) : null}
                <span className="text-sm text-zinc-100 tabular-nums">
                  {(ms / 1000).toFixed(2)}s
                </span>
              </span>
            </div>
            <input
              id="timer-speed"
              type="range"
              min={0}
              max={100}
              step={1}
              value={speed}
              onChange={(event) => setSpeed(Number(event.target.value))}
              className="w-full cursor-pointer accent-zinc-100"
            />
            <div className="mt-1 flex justify-between text-xs text-zinc-600">
              <span>Faster</span>
              <span>Slower</span>
            </div>

            {canFullscreen ? (
              <button
                type="button"
                onClick={toggleFullscreen}
                className={`${quietPill} mt-4 w-full border-zinc-800 bg-black`}
              >
                {fullscreen ? (
                  <Minimize aria-hidden className="h-3.5 w-3.5" strokeWidth={2} />
                ) : (
                  <Maximize aria-hidden className="h-3.5 w-3.5" strokeWidth={2} />
                )}
                {fullscreen ? "Exit full screen" : "Full screen"}
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * One flip card. The old top half folds down, then the new bottom half
 * lands. The static top shows the new value and the static bottom the old
 * one, so each flap uncovers the right half.
 */
function FlipCard({ value, flipMs }: { value: string; flipMs: number }) {
  const [shown, setShown] = useState(value);
  const [prev, setPrev] = useState(value);
  const [flips, setFlips] = useState(0);

  if (value !== shown) {
    setPrev(shown);
    setShown(value);
    setFlips((n) => n + 1);
  }

  const half = flipMs / 2;

  return (
    <div className="relative h-[1.46em] min-w-[1.7em] rounded-[0.05em] bg-[#111] px-[0.1em] [perspective:6em]">
      {/* width follows the digits; the halves below are absolutely placed */}
      <span className="invisible flex h-full items-center justify-center">
        {value}
      </span>

      <Half side="top" text={shown} />
      <Half side="bottom" text={prev} />

      {flips > 0 ? (
        <>
          <Half
            key={`top-${flips}`}
            side="top"
            text={prev}
            style={{
              transformOrigin: "bottom",
              animation: `timer-flap-top ${half}ms ease-in both`,
            }}
          />
          <Half
            key={`bottom-${flips}`}
            side="bottom"
            text={shown}
            style={{
              transformOrigin: "top",
              animation: `timer-flap-bottom ${half}ms ease-out ${half}ms both`,
            }}
          />
        </>
      ) : null}

      <div className="absolute inset-x-0 top-1/2 z-10 h-[0.012em] min-h-px -translate-y-1/2 bg-black" />
    </div>
  );
}

function Half({
  side,
  text,
  style,
}: {
  side: "top" | "bottom";
  text: string;
  style?: React.CSSProperties;
}) {
  const top = side === "top";
  return (
    <div
      aria-hidden
      style={style}
      className={`absolute inset-x-0 h-1/2 overflow-hidden bg-[#111] [backface-visibility:hidden] ${
        top
          ? "top-0 rounded-t-[0.05em] text-[#d9d9d9]"
          : "bottom-0 rounded-b-[0.05em] text-white"
      }`}
    >
      <span
        className={`absolute inset-x-0 flex h-[200%] items-center justify-center ${
          top ? "top-0" : "bottom-0"
        }`}
      >
        {text}
      </span>
    </div>
  );
}
