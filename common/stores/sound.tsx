"use client";

import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

interface SoundContextValue {
  isSoundOn: boolean;
  toggleSound: () => void;
  playClick: () => void;
}

const SoundContext = createContext<SoundContextValue>({
  isSoundOn: true,
  toggleSound: () => {},
  playClick: () => {},
});

export function useSound() {
  return useContext(SoundContext);
}

export default function SoundProvider({ children }: { children: ReactNode }) {
  const [isSoundOn, setIsSoundOn] = useState(true);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const isSoundOnRef = useRef(true);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("sound-enabled");
      if (stored === "false") {
        setIsSoundOn(false);
        isSoundOnRef.current = false;
      }
    } catch {
      // ignore storage errors
    }
  }, []);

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

    // Crisp subtle tactile UI pop/click synthesized with Web Audio API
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

  const toggleSound = useCallback(() => {
    setIsSoundOn((prev) => {
      const next = !prev;
      isSoundOnRef.current = next;
      try {
        window.localStorage.setItem("sound-enabled", String(next));
      } catch {
        // ignore storage errors
      }
      if (next) {
        playClick();
      }
      return next;
    });
  }, [playClick]);

  // Global listener for interactive clicks (buttons, links, tabs)
  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      if (!isSoundOnRef.current) return;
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
    <SoundContext.Provider value={{ isSoundOn, toggleSound, playClick }}>
      {children}
    </SoundContext.Provider>
  );
}
