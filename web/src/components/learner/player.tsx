"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { Maximize, Minimize, Pause, Play, RotateCcw, RotateCw, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatClock } from "@/lib/learner/progress";
import { Waveform } from "./art";

const speeds = [1, 1.25, 1.5, 2, 0.75];

/**
 * Simulated media playback: a real clock drives position, seeking, speed and volume
 * (the course media itself isn't bundled with this demo). Calls onEnded once when playback finishes.
 */
function usePlayback(durationSec: number, startAt: number, onEnded?: () => void) {
  const [position, setPosition] = useState(startAt);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const ended = useRef(false);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setPosition((p) => {
        const next = p + 0.25 * speed;
        if (next >= durationSec) {
          setPlaying(false);
          if (!ended.current) {
            ended.current = true;
            onEnded?.();
          }
          return durationSec;
        }
        return next;
      });
    }, 250);
    return () => clearInterval(timer);
  }, [playing, speed, durationSec, onEnded]);

  return {
    position,
    playing,
    speed,
    toggle: () => {
      if (position >= durationSec) setPosition(0);
      setPlaying((p) => !p);
    },
    seek: (s: number) => setPosition(Math.max(0, Math.min(durationSec, s))),
    cycleSpeed: () => setSpeed((s) => speeds[(speeds.indexOf(s) + 1) % speeds.length]),
  };
}

function useFullscreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [full, setFull] = useState(false);
  useEffect(() => {
    const onChange = () => setFull(document.fullscreenElement === ref.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);
  return {
    ref,
    full,
    toggle: () => {
      if (document.fullscreenElement) void document.exitFullscreen();
      else void ref.current?.requestFullscreen?.();
    },
  };
}

function SeekBar({ position, duration, onSeek, className, thumb = true }: { position: number; duration: number; onSeek: (s: number) => void; className?: string; thumb?: boolean }) {
  const pct = duration ? (position / duration) * 100 : 0;
  const fromEvent = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onSeek(((e.clientX - rect.left) / rect.width) * duration);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") onSeek(position + 5);
    if (e.key === "ArrowLeft") onSeek(position - 5);
  };
  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label="Seek"
      aria-valuemin={0}
      aria-valuemax={Math.round(duration)}
      aria-valuenow={Math.round(position)}
      aria-valuetext={formatClock(Math.round(position))}
      onClick={fromEvent}
      onKeyDown={onKey}
      className={cn("group relative h-4 cursor-pointer", className)}
    >
      <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-white/25" />
      <div className="absolute left-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-[#1a5cff]" style={{ width: `${pct}%` }} />
      {thumb && <div className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3b82f6] ring-2 ring-white" style={{ left: `${pct}%` }} />}
    </div>
  );
}

export function VideoPlayer({ art, durationSec, startAt = 0, onEnded, label }: { art: ReactNode; durationSec: number; startAt?: number; onEnded?: () => void; label: string }) {
  const p = usePlayback(durationSec, startAt, onEnded);
  const fs = useFullscreen();
  const [muted, setMuted] = useState(false);
  return (
    <div ref={fs.ref} className={cn("relative overflow-hidden rounded-xl bg-[#0b1733]", fs.full ? "flex items-center" : "")} aria-label={label}>
      <button type="button" onClick={p.toggle} className="relative block w-full text-left" aria-label={p.playing ? "Pause" : "Play"}>
        {art}
        {!p.playing && p.position === 0 && (
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/80 bg-black/30">
            <Play className="ml-1 h-8 w-8 fill-white text-white" />
          </span>
        )}
      </button>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-8">
        <SeekBar position={p.position} duration={durationSec} onSeek={p.seek} />
        <div className="mt-1.5 flex items-center gap-4 text-white">
          <button type="button" onClick={p.toggle} aria-label={p.playing ? "Pause" : "Play"} className="hover:text-[#93c5fd]">
            {p.playing ? <Pause className="h-6 w-6 fill-white" /> : <Play className="h-6 w-6 fill-white" />}
          </button>
          <span className="text-sm tabular-nums">
            {formatClock(Math.floor(p.position))} / {formatClock(durationSec)}
          </span>
          <span className="ml-auto flex items-center gap-4">
            <button type="button" onClick={() => setMuted((m) => !m)} aria-label={muted ? "Unmute" : "Mute"} className="hover:text-[#93c5fd]">
              {muted ? <VolumeX className="h-6 w-6" /> : <Volume2 className="h-6 w-6" />}
            </button>
            <button type="button" onClick={p.cycleSpeed} aria-label={`Playback speed ${p.speed}x`} className="min-w-[36px] text-base font-medium hover:text-[#93c5fd]">
              {p.speed}x
            </button>
            <button type="button" onClick={fs.toggle} aria-label={fs.full ? "Exit full screen" : "Full screen"} className="hover:text-[#93c5fd]">
              {fs.full ? <Minimize className="h-6 w-6" /> : <Maximize className="h-6 w-6" />}
            </button>
          </span>
        </div>
      </div>
    </div>
  );
}

export function AudioPlayer({ art, durationSec, startAt = 0, onEnded, label }: { art: ReactNode; durationSec: number; startAt?: number; onEnded?: () => void; label: string }) {
  const p = usePlayback(durationSec, startAt, onEnded);
  const fs = useFullscreen();
  const [volume, setVolume] = useState(70);
  const [muted, setMuted] = useState(false);
  return (
    <div ref={fs.ref} className="relative overflow-hidden rounded-xl bg-[#0b1733] p-5 sm:p-8" aria-label={label}>
      {art}
      <Waveform progress={p.position / durationSec} className="pointer-events-none -mt-6 ml-auto hidden h-14 w-[62%] md:block" />
      <SeekBar position={p.position} duration={durationSec} onSeek={p.seek} thumb={false} className="mt-4" />
      <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3 text-white">
        <button type="button" onClick={() => p.seek(p.position - 10)} aria-label="Back 10 seconds" className="relative hover:text-[#93c5fd]">
          <RotateCcw className="h-9 w-9" strokeWidth={1.6} />
          <span className="absolute inset-0 flex items-center justify-center pt-0.5 text-[10px] font-bold">10</span>
        </button>
        <button type="button" onClick={p.toggle} aria-label={p.playing ? "Pause" : "Play"} className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1a5cff] shadow-lg hover:bg-[#2f6bff]">
          {p.playing ? <Pause className="h-7 w-7 fill-white" /> : <Play className="ml-1 h-7 w-7 fill-white" />}
        </button>
        <button type="button" onClick={() => p.seek(p.position + 10)} aria-label="Forward 10 seconds" className="relative hover:text-[#93c5fd]">
          <RotateCw className="h-9 w-9" strokeWidth={1.6} />
          <span className="absolute inset-0 flex items-center justify-center pt-0.5 text-[10px] font-bold">10</span>
        </button>
        <span className="text-lg tabular-nums sm:ml-auto">
          {formatClock(Math.floor(p.position))} / {formatClock(durationSec)}
        </span>
        <button type="button" onClick={p.cycleSpeed} aria-label={`Playback speed ${p.speed}x`} className="min-w-[36px] text-lg font-medium hover:text-[#93c5fd]">
          {p.speed}x
        </button>
        <span className="flex items-center gap-3">
          <button type="button" onClick={() => setMuted((m) => !m)} aria-label={muted ? "Unmute" : "Mute"} className="hover:text-[#93c5fd]">
            {muted || volume === 0 ? <VolumeX className="h-6 w-6" /> : <Volume2 className="h-6 w-6" />}
          </button>
          <input
            type="range"
            min={0}
            max={100}
            value={muted ? 0 : volume}
            onChange={(e) => {
              setVolume(Number(e.target.value));
              setMuted(false);
            }}
            aria-label="Volume"
            className="h-1.5 w-28 cursor-pointer accent-[#3b82f6]"
          />
        </span>
        <button type="button" onClick={fs.toggle} aria-label={fs.full ? "Exit full screen" : "Full screen"} className="hover:text-[#93c5fd]">
          {fs.full ? <Minimize className="h-6 w-6" /> : <Maximize className="h-6 w-6" />}
        </button>
      </div>
    </div>
  );
}
