"use client";

import { Fragment, useId, useRef, useState, useSyncExternalStore } from "react";
import { Search, X } from "lucide-react";
import { matchingQuizzes, quizSearchTerms } from "@/lib/quiz-search";
import type { Locale } from "@/lib/types";
import { QuizTopicCard, type QuizCardData } from "./quiz-topic-card";

type QuizSearchGroup = { id: string; heading?: string; entries: QuizCardData[] };

const copy = {
  en: { search: "Search quizzes", clear: "Clear search", one: "1 quiz found", many: "{n} quizzes found", empty: "No quiz found. Try a different keyword." },
  fr: { search: "Rechercher un quiz", clear: "Effacer la recherche", one: "1 quiz trouvé", many: "{n} quiz trouvés", empty: "Aucun quiz trouvé. Essaie un autre mot-clé." },
  es: { search: "Buscar un quiz", clear: "Borrar la búsqueda", one: "1 quiz encontrado", many: "{n} quizzes encontrados", empty: "No se encontró ningún quiz. Prueba otra palabra." },
  de: { search: "Quiz suchen", clear: "Suche löschen", one: "1 Quiz gefunden", many: "{n} Quizspiele gefunden", empty: "Kein Quiz gefunden. Versuche ein anderes Stichwort." },
};

const subscribeToHydration = () => () => {};

export function QuizSearchList({ locale, groups, navigationLabel, categoryId }: {
  locale: Locale;
  groups: QuizSearchGroup[];
  navigationLabel?: string;
  categoryId: string;
}) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const ready = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const entries = groups.flatMap(group => group.entries);
  const searchable = entries.length > 10;
  const terms = searchable ? quizSearchTerms(query) : [];
  const active = terms.length > 0;
  const matches = active ? matchingQuizzes(entries, terms) : [];
  const m = copy[locale];
  const status = matches.length > 1 ? m.many.replace("{n}", String(matches.length)) : matches.length === 1 ? m.one : m.empty;

  return <>
    {searchable && <div className="quiz-search" role="search" aria-label={m.search}>
      <div className="quiz-search-field">
        <Search size={18} aria-hidden="true" />
        <input ref={input} type="search" aria-label={m.search} placeholder={m.search} autoComplete="off" maxLength={100} disabled={!ready}
          aria-controls={id} value={query} onChange={event => setQuery(event.target.value)} />
        {query && <button type="button" aria-label={m.clear} onClick={() => { setQuery(""); input.current?.focus(); }}><X size={18} aria-hidden="true" /></button>}
      </div>
      <p className="quiz-search-status" role="status">{active ? status : null}</p>
    </div>}
    <div id={id} data-quiz-category={categoryId}>
      {active ? <div className="quiz-topic-grid">{matches.map(entry => <QuizTopicCard key={entry.id} quiz={entry} />)}</div> : <>
        {navigationLabel && <nav className="quiz-theme-sections" aria-label={navigationLabel}>
          {groups.map(group => <a key={group.id} href={`#${group.id}`}>{group.heading}</a>)}
        </nav>}
        {groups.map(group => {
          const cards = <div className="quiz-topic-grid">{group.entries.map(entry => <QuizTopicCard key={entry.id} quiz={entry} />)}</div>;
          return group.heading ? <section className="quiz-theme-group" id={group.id} key={group.id}>
            <h2>{group.heading}</h2>{cards}
          </section> : <Fragment key={group.id}>{cards}</Fragment>;
        })}
      </>}
    </div>
  </>;
}
