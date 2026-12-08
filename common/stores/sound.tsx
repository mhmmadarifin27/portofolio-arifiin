"use client";

import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useSyncExternalStore,
} from "react";

const BGM_SRC = "/audio/bgm.mp3";
const BGM_START_SECONDS = 20;
const BGM_LOOP_END_SECONDS = 70;
const BGM_VOLUME = 0.65;
const BGM_STORAGE_KEY = "bgm-playing";

interface SoundContextValue {
  isBgmPlaying: boolean;
  toggleBgm: () => void;
  playClick: () => void;
}

const SoundContext = createContext<SoundContextValue>({
  isBgmPlaying: true,
  toggleBgm: () => {},
  playClick: () => {},
});

const bgmListeners = new Set<() => void>();

// Module-level singleton Audio instance so locale switches never interrupt playback
let sharedBgmAudio: HTMLAudioElement | null = null;
let sharedAudioInitialized = false;

function getSharedBgmAudio(): HTMLAudioElement | null {
  if (typeof window === "undefined") return null;
  if (!sharedBgmAudio) {
    const audio = new Audio(BGM_SRC);
    audio.volume = BGM_VOLUME;
    audio.preload = "none";

    audio.addEventListener("timeupdate", () => {
      if (audio.currentTime >= BGM_LOOP_END_SECONDS) {
        audio.currentTime = BGM_START_SECONDS;
        if (readBgmPlaying()) {
          audio.play().catch(() => {});
        }
      }
    });

    audio.addEventListener("ended", () => {
      audio.currentTime = BGM_START_SECONDS;
      if (readBgmPlaying()) {
        audio.play().catch(() => {});
      }
    });

    sharedBgmAudio = audio;
  }
  return sharedBgmAudio;
}

function readBgmPlaying(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const saved = window.sessionStorage.getItem(BGM_STORAGE_KEY);
    return saved === null ? true : saved === "true";
  } catch {
    return true;
  }
}

function subscribeBgm(callback: () => void) {
  bgmListeners.add(callback);
  return () => {
    bgmListeners.delete(callback);
  };
}

function getServerBgm(): boolean {
  return true;
}

export function useSound() {
  return useContext(SoundContext);
}

export default function SoundProvider({ children }: { children: ReactNode }) {
  const isBgmPlaying = useSyncExternalStore(
    subscribeBgm,
    readBgmPlaying,
    getServerBgm,
  );
  const audioCtxRef = useRef<AudioContext | null>(null);

  const getAudioContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
    }
    if (audioCtxRef.current?.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const playClick = useCallback(() => {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(680, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.045);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.055);
  }, [getAudioContext]);

  // Sync singleton Audio with isBgmPlaying without resetting on locale remount
  useEffect(() => {
    const audio = getSharedBgmAudio();
    if (!audio) return;

    audio.volume = BGM_VOLUME;

    let unlockCleanup: (() => void) | undefined;

    if (isBgmPlaying) {
      if (!sharedAudioInitialized && audio.currentTime < BGM_START_SECONDS) {
        audio.currentTime = BGM_START_SECONDS;
        sharedAudioInitialized = true;
      }
      if (audio.paused) {
        audio.play().catch(() => {
          // Browser blocked autoplay before first gesture: start on first interaction
          const resumeOnGesture = () => {
            if (readBgmPlaying() && audio.paused) {
              audio.play().catch(() => {});
            }
            window.removeEventListener("pointerdown", resumeOnGesture);
            window.removeEventListener("keydown", resumeOnGesture);
          };
          window.addEventListener("pointerdown", resumeOnGesture, {
            passive: true,
          });
          window.addEventListener("keydown", resumeOnGesture, {
            passive: true,
          });
          unlockCleanup = () => {
            window.removeEventListener("pointerdown", resumeOnGesture);
            window.removeEventListener("keydown", resumeOnGesture);
          };
        });
      }
    } else if (!audio.paused) {
      audio.pause();
    }

    return () => {
      unlockCleanup?.();
    };
  }, [isBgmPlaying]);

  const toggleBgm = useCallback(() => {
    const next = !readBgmPlaying();
    try {
      window.sessionStorage.setItem(BGM_STORAGE_KEY, String(next));
    } catch {
      // ignore storage errors
    }
    bgmListeners.forEach((listener) => listener());
  }, []);

  // Always-on subtle UI click feedback
  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const isInteractive = Boolean(
        target.closest(
          "button, a, [role='button'], input[type='submit'], input[type='checkbox'], select",
        ),
      );
      if (isInteractive) {
        playClick();
      }
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [playClick]);

  return (
    <SoundContext.Provider value={{ isBgmPlaying, toggleBgm, playClick }}>
      {children}
    </SoundContext.Provider>
  );
}
