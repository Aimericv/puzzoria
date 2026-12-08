"use client";

import { useEffect, useRef, useState } from "react";

type Phase = "ready" | "running" | "finished";

export function usePracticeClock(initialSeconds: number) {
  const deadline = useRef<number | null>(null);
  const ended = useRef(false);
  const duration = useRef(initialSeconds);
  const [phase, setPhase] = useState<Phase>("ready");
  const [seconds, setSeconds] = useState(initialSeconds);

  function acceptInput() {
    if (ended.current) return false;
    const now = performance.now();
    if (deadline.current === null) {
      deadline.current = now + duration.current * 1000;
      setPhase("running");
    }
    if (now < deadline.current) return true;
    ended.current = true;
    setSeconds(0);
    setPhase("finished");
    return false;
  }

  useEffect(() => {
    if (phase !== "running") return;
    function tick() {
      if (deadline.current === null || ended.current) return;
      const left = Math.max(0, Math.ceil((deadline.current - performance.now()) / 1000));
      setSeconds(left);
      if (left === 0) {
        ended.current = true;
        setPhase("finished");
      }
    }
    const timer = window.setInterval(tick, 100);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [phase]);

  function reset(nextSeconds = initialSeconds) {
    deadline.current = null;
    ended.current = false;
    duration.current = nextSeconds;
    setSeconds(nextSeconds);
    setPhase("ready");
  }

  return { phase, seconds, acceptInput, reset };
}
