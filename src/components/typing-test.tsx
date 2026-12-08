"use client";

import { useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { rt } from "@/lib/retention-i18n";
import { skillCopy } from "@/lib/skill-tests";
import { smoothScrollTo } from "@/lib/smooth-scroll";
import {
  TYPING_DRILL_SECONDS, TYPING_INPUT_LIMIT, TYPING_SECONDS,
  sameTypingLetter, typingInsertions, typingLetters, typingScore, typingWords, type TypingAccuracy,
} from "@/lib/typing-test";
import { typingCopy } from "@/lib/typing-i18n";
import type { Locale } from "@/lib/types";
import { usePracticeClock } from "./practice-clock";
import { ResultPanel } from "./result-panel";

const emptyAccuracy: TypingAccuracy = { correct: 0, attempted: 0, mistakes: new Map() };

export function TypingTest({ locale, initialWords }: { locale: Locale; initialWords: string[] }) {
  const ui = typingCopy(locale);
  const shared = skillCopy[locale];
  const clock = usePracticeClock(TYPING_SECONDS);
  const stage = useRef<HTMLElement>(null);
  const composing = useRef(false);
  const latest = useRef("");
  const [words, setWords] = useState(initialWords);
  const [value, setValue] = useState("");
  const [composition, setComposition] = useState<string | null>(null);
  const [caret, setCaret] = useState(0);
  const [accuracy, setAccuracy] = useState(emptyAccuracy);
  const [duration, setDuration] = useState(TYPING_SECONDS);

  function commit(raw: string, selection: number) {
    const next = raw.slice(0, TYPING_INPUT_LIMIT).replace(/\s/g, " ");
    const previous = latest.current;
    setComposition(null);
    if (previous === next) return;
    if (!clock.acceptInput()) return;
    latest.current = next;
    setValue(next);
    setCaret(selection);
    setAccuracy(current => typingInsertions(previous, next, words, current, selection));
  }

  function replay(letters: readonly string[] = []) {
    const seconds = letters.length ? TYPING_DRILL_SECONDS : TYPING_SECONDS;
    latest.current = "";
    composing.current = false;
    setValue("");
    setComposition(null);
    setCaret(0);
    setAccuracy(emptyAccuracy);
    setWords(typingWords(locale, Math.random, letters));
    setDuration(seconds);
    clock.reset(seconds);
    stage.current?.focus({ preventScroll: true });
    if (stage.current) smoothScrollTo(stage.current);
  }

  const typed = value.split(" ");
  const active = Math.min(words.length - 1, value.slice(0, caret).split(" ").length - 1);
  const first = Math.floor(active / 12) * 12;
  const result = clock.phase === "finished" ? typingScore(value, words, duration, accuracy) : null;

  return (
    <>
      <section ref={stage} className="play-surface skill-stage" data-typing-test tabIndex={-1} aria-label={ui.input}>
        <div className="skill-clock-row">
          <span>{duration === TYPING_DRILL_SECONDS ? ui.drillStart : ui.waiting}</span>
          <span role="timer" aria-label={shared.seconds}>{clock.seconds} s</span>
        </div>
        <progress className="skill-clock" aria-label={shared.seconds} max={duration} value={clock.seconds} />
        <div className="typing-passage" aria-hidden="true">
          {words.slice(first, first + 12).map((word, offset) => {
            const index = first + offset;
            const entered = typingLetters(typed[index] ?? "");
            const expected = typingLetters(word);
            return (
              <span className={index === active ? "typing-word typing-current" : "typing-word"} key={index}>
                {expected.map((letter, i) => <span key={i} className={entered[i] === undefined ? undefined : sameTypingLetter(entered[i], letter) ? "typing-correct" : "typing-error"}>{letter}</span>)}
                {entered.length > expected.length && <span className="typing-error">×</span>}
              </span>
            );
          })}
        </div>
        <p className="sr-only" aria-live="polite" lang={locale}>{words[active]}</p>
        <label className="typing-label" htmlFor="typing-words">{ui.input}</label>
        <input
          id="typing-words"
          className="typing-input"
          aria-describedby="typing-guidance"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          inputMode="text"
          lang={locale}
          value={clock.phase === "finished" ? value : composition ?? value}
          readOnly={clock.phase === "finished"}
          maxLength={TYPING_INPUT_LIMIT}
          onPaste={event => event.preventDefault()}
          onDrop={event => event.preventDefault()}
          onSelect={event => setCaret(event.currentTarget.selectionStart ?? value.length)}
          onCompositionStart={() => { composing.current = true; }}
          onCompositionEnd={event => {
            composing.current = false;
            commit(event.currentTarget.value, event.currentTarget.selectionStart ?? event.currentTarget.value.length);
          }}
          onChange={event => {
            const next = event.currentTarget.value;
            if (composing.current) setComposition(next);
            else commit(next, event.currentTarget.selectionStart ?? next.length);
          }}
        />
        <p id="typing-guidance" className="skill-guidance">{ui.guidance}</p>
      </section>
      {result && (
        <ResultPanel title={ui.done} success={result.wpm > 0}>
          <p className="result-mode"><strong>{shared.local}</strong></p>
          <div className="replay-actions result-top-actions">
            <div className="result-play-actions">
              <button type="button" className="primary-button" onClick={() => replay()}><RotateCcw size={17} aria-hidden="true" />{rt(locale).playAgain}</button>
              {!!result.practiceLetters.length && <button type="button" className="secondary-button" onClick={() => replay(result.practiceLetters)}>{ui.drill}</button>}
            </div>
          </div>
          <div className="completion-metrics" data-result-metrics="typing">
            <span>{ui.wordsPerMinute} <strong>{result.wpm}</strong></span>
            <span>{ui.precision} <strong>{new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 }).format(result.accuracy / 100)}</strong></span>
          </div>
        </ResultPanel>
      )}
    </>
  );
}
