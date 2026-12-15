"use client";

import { useRef, useState, type MouseEvent } from "react";
import { RotateCcw } from "lucide-react";
import { clickCopy, type ClickInput } from "@/lib/click-i18n";
import { rt } from "@/lib/retention-i18n";
import { skillCopy } from "@/lib/skill-tests";
import { smoothScrollTo } from "@/lib/smooth-scroll";
import type { Locale } from "@/lib/types";
import { usePracticeClock } from "./practice-clock";
import { ResultPanel } from "./result-panel";

function pointerInput(pointerType: string) {
  if (pointerType === "mouse" || pointerType === "touch" || pointerType === "pen") return pointerType;
}

export function ClickTest({ locale, duration }: { locale: Locale; duration: number }) {
  const ui = clickCopy[locale];
  const shared = skillCopy[locale];
  const clock = usePracticeClock(duration);
  const stage = useRef<HTMLElement>(null);
  const target = useRef<HTMLButtonElement>(null);
  const pending = useRef<ClickInput | undefined>(undefined);
  const touch = useRef<{ x: number; y: number; at: number } | null>(null);
  const mode = useRef<ClickInput | undefined>(undefined);
  const [device, setDevice] = useState<ClickInput>();
  const [total, setTotal] = useState(0);

  function activate(event: MouseEvent<HTMLButtonElement>) {
    // The pointer event identifies the device; only the native button activation counts.
    const native = event.nativeEvent;
    const pointer = "pointerType" in native && typeof native.pointerType === "string" ? pointerInput(native.pointerType) : undefined;
    // WebKit can label the click synthesized from a tap as a mouse event.
    const lastTouch = touch.current;
    const matchesTouch = lastTouch !== null && performance.now() - lastTouch.at < 500 &&
      Math.hypot(event.clientX - lastTouch.x, event.clientY - lastTouch.y) < 14;
    const source = matchesTouch ? "touch" : pointer ?? (event.detail === 0 ? "keyboard" : pending.current);
    touch.current = null;
    pending.current = undefined;
    if (!source || (mode.current && source !== mode.current) || !clock.acceptInput()) return;
    if (!mode.current) {
      mode.current = source;
      setDevice(source);
    }
    setTotal(count => count + 1);
  }

  function replay() {
    pending.current = undefined;
    touch.current = null;
    mode.current = undefined;
    setDevice(undefined);
    setTotal(0);
    clock.reset();
    requestAnimationFrame(() => target.current?.focus({ preventScroll: true }));
    if (stage.current) smoothScrollTo(stage.current);
  }

  return (
    <>
      <section ref={stage} className="play-surface skill-stage" data-click-test aria-label={ui.target}>
        <div className="skill-clock-row">
          <div className="click-clock-label">
            <span className={device ? "click-clock-placeholder" : undefined}>{ui.waiting}</span>
            {device && <span>{ui.inputMode} · {ui.input[device]}</span>}
          </div>
          <span role="timer" aria-label={shared.seconds}>{clock.seconds} s</span>
        </div>
        <progress className="skill-clock" aria-label={shared.seconds} max={duration} value={clock.seconds} />
        <button
          ref={target}
          type="button"
          className="click-target"
          aria-label={ui.target}
          aria-describedby="click-guidance"
          disabled={clock.phase === "finished"}
          onPointerDown={event => {
            pending.current = event.isPrimary && event.button === 0 ? pointerInput(event.pointerType) : undefined;
          }}
          onPointerCancel={() => { pending.current = undefined; }}
          onTouchEnd={event => {
            const point = event.changedTouches[0];
            if (point && event.touches.length === 0) {
              touch.current = { x: point.clientX, y: point.clientY, at: performance.now() };
            }
          }}
          onTouchCancel={() => { touch.current = null; }}
          onKeyDown={event => {
            if (event.repeat && (event.key === "Enter" || event.key === " ")) event.preventDefault();
          }}
          onClick={activate}
        >
          <strong aria-hidden="true" data-click-total>{total}</strong>
          <span>{ui.target}</span>
        </button>
        <p id="click-guidance" className="skill-guidance">{ui.guidance}</p>
      </section>
      {clock.phase === "finished" && device && (
        <ResultPanel title={ui.done} success={total > 0}>
          <p className="result-mode"><strong>{shared.local}</strong><span>{ui.input[device]}</span></p>
          <div className="replay-actions result-top-actions">
            <div className="result-play-actions">
              <button type="button" className="primary-button" onClick={replay}><RotateCcw size={17} aria-hidden="true" />{rt(locale).playAgain}</button>
            </div>
          </div>
          <div className="completion-metrics" data-result-metrics="click">
            <span>{ui.total} <strong>{total}</strong></span>
            <span>{ui.rate} <strong>{new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(total / duration)}</strong></span>
          </div>
        </ResultPanel>
      )}
    </>
  );
}
