import { describe, expect, it } from "vitest";
import { typingInsertions, typingLetters, typingScore, typingWords, type TypingAccuracy } from "../src/lib/typing-test";
import { seededRandom } from "../src/lib/random";
import { locales } from "../src/lib/types";

const empty: TypingAccuracy = { correct: 0, attempted: 0, mistakes: new Map() };

describe("local typing scores", () => {
  it("counts normalized accents, case and both apostrophes with a five-character word", () => {
    const words = ["école", "aujourd’hui"];
    const typed = "E\u0301COLE aujourd'hui ";
    const accuracy = typingInsertions("", typed, words, empty);
    expect(typingLetters(typed)[0]).toBe("É");
    expect(typingScore(typed, words, 30, accuracy)).toEqual({ wpm: 7, accuracy: 100, practiceLetters: [] });
  });

  it("keeps an original error in accuracy after an in-place correction", () => {
    const words = ["école", "clé"];
    let accuracy = typingInsertions("", "ecole cl", words, empty);
    accuracy = typingInsertions("ecole cl", "école cl", words, accuracy);
    expect(typingScore("école cl", words, 30, accuracy)).toEqual({ wpm: 3, accuracy: 87.5, practiceLetters: ["é"] });
    expect(typingWords("fr", seededRandom("drill"), ["é"]).slice(0, 3).every(word => word.includes("é"))).toBe(true);
  });

  it("assigns an insertion between repeated letters to the caret position", () => {
    const result = typingInsertions("aa", "aaa", ["baa"], empty, 1);
    expect(result).toEqual({ correct: 0, attempted: 1, mistakes: new Map([["b", 1]]) });
  });

  it("handles skipped words, a failed round and backspaces", () => {
    const words = ["école", "clé"];
    const attempted = typingInsertions("", "x clé", words, empty);
    expect(typingScore("x clé", words, 30, attempted)).toEqual({ wpm: 1, accuracy: 75, practiceLetters: ["é"] });
    expect(typingInsertions("x clé", "", words, attempted)).toEqual(attempted);
    expect(typingScore("", words, 30, empty)).toEqual({ wpm: 0, accuracy: 0, practiceLetters: [] });
  });

  it.each(locales)("provides a large seeded passage without repeats within its first set in %s", locale => {
    const first = typingWords(locale, seededRandom("same"));
    expect(first).toHaveLength(new Set(first).size * 3);
    expect(new Set(first.slice(0, 50)).size).toBe(50);
    expect(first).toEqual(typingWords(locale, seededRandom("same")));
  });
});
