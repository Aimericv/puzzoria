"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { RotateCcw } from "lucide-react";
import { rt } from "@/lib/retention-i18n";
import { skillCopy } from "@/lib/skill-tests";
import {
  TYPING_DRILL_SECONDS, TYPING_INPUT_LIMIT, TYPING_SECONDS,
  sameTypingText, typingInsertions, typingLetters, typingScore, typingWords, type TypingAccuracy,
} from "@/lib/typing-test";
import { typingCopy } from "@/lib/typing-i18n";
import type { Locale } from "@/lib/types";
import { usePracticeClock } from "./practice-clock";
import { ResultPanel } from "./result-panel";

const visibleWords = 12;
const emptyAccuracy: TypingAccuracy = { correct: 0, attempted: 0, mistakes: new Map() };

export function TypingTest({ locale, initialWords }: { locale: Locale; initialWords: string[] }) {
  const ui = typingCopy(locale);
  const shared = skillCopy[locale];
  const clock = usePracticeClock(TYPING_SECONDS);
  const input = useRef<HTMLInputElement>(null);
  const composing = useRef(false);
  const latest = useRef("");
  const [words, setWords] = useState(initialWords);
  const [value, setValue] = useState("");
  const [composition, setComposition] = useState<string | null>(null);
  const [accuracy, setAccuracy] = useState(emptyAccuracy);
  const [duration, setDuration] = useState(TYPING_SECONDS);

  function commit(raw: string, selection: number) {
    const previous = latest.current;
    const start = previous.lastIndexOf(" ") + 1;
    const word = raw.replace(/\s/g, "").slice(0, Math.max(0, TYPING_INPUT_LIMIT - start - 1));
    const submit = word !== "" && /\s/.test(raw);
    const next = previous.slice(0, start) + word + (submit ? " " : "");
    setComposition(null);
    if (previous === next || !clock.acceptInput()) return;
    latest.current = next;
    setValue(next);
    const nextSelection = submit ? next.length : start + selection;
    setAccuracy(current => typingInsertions(previous, next, words, current, nextSelection));
  }

  function replay(letters: readonly string[] = []) {
    const seconds = letters.length ? TYPING_DRILL_SECONDS : TYPING_SECONDS;
    latest.current = "";
    composing.current = false;
    // Make the field editable before requesting focus within the same tap or click.
    flushSync(() => {
      setValue("");
      setComposition(null);
      setAccuracy(emptyAccuracy);
      setWords(typingWords(locale, Math.random, letters));
      setDuration(seconds);
      clock.reset(seconds);
    });
    input.current?.focus();
  }

  const typed = value.split(" ");
  const submittedCount = typed.length - 1;
  const draft = typed[submittedCount];
  const active = Math.min(words.length - 1, submittedCount);
  // Keep the last submitted word visible when advancing to the next group.
  const first = Math.max(0, Math.floor((active - 1) / (visibleWords - 1)) * (visibleWords - 1));
  const result = clock.phase === "finished" ? typingScore(value, words, duration, accuracy) : null;

  return (
    <>
      <section className="play-surface skill-stage" data-typing-test aria-label={ui.input}>
        <div className="skill-clock-row">
          <span>{duration === TYPING_DRILL_SECONDS ? ui.drillStart : ui.waiting}</span>
          <span role="timer" aria-label={shared.seconds}>{clock.seconds} s</span>
        </div>
        <progress className="skill-clock" aria-label={shared.seconds} max={duration} value={clock.seconds} />
        <div className="typing-passage" aria-hidden="true">
          {words.slice(first, first + visibleWords).map((word, offset) => {
            const index = first + offset;
            if (index < submittedCount) {
              const status = sameTypingText(typed[index], word) ? "typing-correct" : "typing-error";
              return <span className={`typing-word typing-submitted ${status}`} key={index}>{word}</span>;
            }
            const entered = index === active ? typingLetters(draft) : [];
            const expected = typingLetters(word);
            return (
              <span className={index === active ? "typing-word typing-current" : "typing-word"} key={index}>
                {expected.map((letter, i) => <span key={i} className={entered[i] === undefined ? undefined : sameTypingText(entered[i], letter) ? "typing-correct" : "typing-error"}>{letter}</span>)}
                {entered.length > expected.length && <span className="typing-error">×</span>}
              </span>
            );
          })}
        </div>
        <p className="sr-only" aria-live="polite" lang={locale}>{words[active]}</p>
        <label className="typing-label" htmlFor="typing-words">{ui.input}</label>
        <input
          ref={input}
          id="typing-words"
          className="typing-input"
          aria-describedby="typing-guidance"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          inputMode="text"
          lang={locale}
          value={clock.phase === "finished" ? draft : composition ?? draft}
          readOnly={clock.phase === "finished"}
          maxLength={TYPING_INPUT_LIMIT}
          onPaste={event => event.preventDefault()}
          onDrop={event => event.preventDefault()}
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
