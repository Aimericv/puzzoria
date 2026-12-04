import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { QuizSearchList } from "../src/components/quiz-search-list";
import { matchingQuizzes, quizSearchTerms } from "../src/lib/quiz-search";

const entries = [
  { title: "Capitales d’Europe", description: "Retrouve les capitales du continent." },
  { title: "Quiz des 44 drapeaux d’Europe", description: "Reconnais chaque pays grâce à son drapeau." },
  { title: "Quiz des drapeaux d’Afrique", description: "Retrouve le pays et compare avec les drapeaux d’Europe." },
  { title: "Les 101 chefs-lieux des départements", description: "Retrouve chaque chef-lieu." },
  { title: "Quiz du Mondial 2026", description: "Retrouve les hôtes du tournoi." },
];

describe("quiz category search", () => {
  const search = (query: string) => matchingQuizzes(entries, quizSearchTerms(query));

  it("matches all keywords across accents, punctuation and small typos", () => {
    expect(search("drapeaux de l’EURPE")).toEqual([entries[1]]);
    expect(search("drapeaux EUORPE")).toEqual([entries[1]]);
    expect(search("départem")).toEqual([entries[3]]);
    expect(search("drapeaux 44")).toEqual([entries[1]]);
  });

  it("keeps exact titles ahead of matches in descriptions and avoids unrelated results", () => {
    expect(search("drapeaux europe")).toEqual([entries[1], entries[2]]);
    expect(search("drapeaux eurpx")).toEqual([]);
    expect(search("mondial 2025")).toEqual([]);
    expect(search("zzzzzz")).toEqual([]);
  });

  it("shows the search input only above ten quizzes, with initial cards rendered in HTML", () => {
    const render = (count: number) => renderToStaticMarkup(createElement(QuizSearchList, {
      locale: "fr", categoryId: "test", groups: [{ id: "test", entries: Array.from({ length: count }, (_, i) => ({
        id: String(i), title: `Quiz ${i}`, description: "Description", href: `/fr/quizzes/${i}`, emoji: "🌍", details: "5 quiz",
      })) }],
    }));
    expect(render(10)).not.toContain('type="search"');
    const html = render(11);
    expect(html).toContain('type="search"');
    expect(html.match(/<a\b[^>]*\shref=/g)).toHaveLength(11);
  });
});
