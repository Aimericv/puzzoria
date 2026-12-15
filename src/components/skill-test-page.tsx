import Link from "next/link";
import { ChevronLeft, Keyboard } from "lucide-react";
import { t } from "@/lib/i18n";
import { seededRandom } from "@/lib/random";
import { rt } from "@/lib/retention-i18n";
import { pageMetadata } from "@/lib/seo";
import { skillCopy, skillTestPath, skillTestPaths, skillTests, type SkillTest } from "@/lib/skill-tests";
import { typingCopy } from "@/lib/typing-i18n";
import { typingWords } from "@/lib/typing-test";
import type { Locale } from "@/lib/types";
import { TypingTest } from "./typing-test";

export function skillTestMetadata(locale: Locale, test: SkillTest) {
  const base = pageMetadata(locale, `${test.title[locale]} | Puzzoria`, test.description[locale]);
  const paths = skillTestPaths(test);
  return {
    ...base,
    alternates: { canonical: paths[locale], languages: { ...paths, "x-default": paths.en } },
    openGraph: { ...base.openGraph, url: paths[locale] },
  };
}

export function SkillTestLinks({ locale }: { locale: Locale }) {
  return (
    <section className="home-recent-quizzes" aria-labelledby="skill-tests-title">
      <div className="collection-heading"><h2 id="skill-tests-title">{skillCopy[locale].catalogue}</h2></div>
      <div className="quiz-topic-grid">
        {skillTests.map(test => (
          <Link className="quiz-topic-card" key={test.id} href={skillTestPath(locale, test)}>
            <span className="quiz-topic-emoji"><Keyboard aria-hidden="true" size={23} /></span>
            <span><strong>{test.title[locale]}</strong><span>{test.seconds} s</span></span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function SkillTestPage({ locale, test }: { locale: Locale; test: SkillTest }) {
  const copy = typingCopy(locale);
  return (
    <div className="skill-test-page">
      <Link href={`/${locale}`} className="back-link"><ChevronLeft size={17} aria-hidden="true" />{t(locale).back}</Link>
      <header className="game-heading">
        <span className="game-heading-icon"><Keyboard aria-hidden="true" /></span>
        <div>
          <span className="eyebrow">{rt(locale).practice}</span>
          <h1>{test.title[locale]}</h1>
          <p>{test.description[locale]}</p>
        </div>
      </header>
      <TypingTest locale={locale} initialWords={typingWords(locale, seededRandom(crypto.randomUUID()))} />
      <section className="rules-panel skill-method">
        <h2>{skillCopy[locale].method}</h2>
        <p>{copy.speedMethod}</p>
        <p>{copy.accuracyMethod}</p>
      </section>
    </div>
  );
}
