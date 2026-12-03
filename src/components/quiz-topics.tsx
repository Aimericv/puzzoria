import Link from "next/link";
import { quizTopic, quizTopics, quizTopicPath, type QuizTopic } from "@/lib/knowledge-catalog";
import { gamePath } from "@/lib/i18n";
import { kt } from "@/lib/knowledge-i18n";
import type { Locale } from "@/lib/types";
import { relatedQuizTopics, themeForTopic, quizThemePath } from "@/lib/quiz-themes";

// Keep the newest published releases first, independently of catalogue grouping.
const recentQuizIds = ["f1-world-champions", "french-department-prefectures", "countries-bordering-france", "world-cup-hosts-by-edition"];
const recentCopy = {
  en: { title: "New quizzes", catalogue: "See all quizzes" },
  fr: { title: "Nouveaux quiz", catalogue: "Voir tous les quiz" },
  es: { title: "Nuevos quizzes", catalogue: "Ver todos los quizzes" },
  de: { title: "Neue Quizspiele", catalogue: "Alle Quizspiele ansehen" },
};

function QuizTopicCard({ locale, topic }: { locale: Locale; topic: QuizTopic }) {
  return (
    <Link href={quizTopicPath(locale, topic)} className="quiz-topic-card">
      <span className="quiz-topic-emoji" aria-hidden="true">{topic.emoji}</span>
      <span>
        <small>{topic.category[locale]}</small>
        <strong>{topic.title[locale]}</strong>
        <span>{topic.count} {kt(locale).total.toLocaleLowerCase(locale)} · {topic.seconds} s</span>
      </span>
    </Link>
  );
}

export function RecentQuizTopics({ locale }: { locale: Locale }) {
  const copy = recentCopy[locale];
  return (
    <section className="home-recent-quizzes" aria-labelledby="home-recent-quizzes">
      <div className="collection-heading">
        <h2 id="home-recent-quizzes">{copy.title}</h2>
        <Link href={gamePath(locale, "quiz")}>{copy.catalogue} <span aria-hidden="true">→</span></Link>
      </div>
      <div className="quiz-topic-grid">
        {recentQuizIds.map(id => <QuizTopicCard key={id} locale={locale} topic={quizTopic(id)!} />)}
      </div>
    </section>
  );
}

export function QuizTopics({locale,selected}:{locale:Locale;selected?:string}) {
  const m=kt(locale);
  const current=quizTopics.find(t=>t.id===selected);
  const shown=current?relatedQuizTopics(current.id):quizTopics;
  const theme=current?themeForTopic(current.id):undefined;
  const categories=[...new Set(shown.map(t=>t.category[locale]))];
  return <section className="quiz-topics" aria-label={m.topics}>
    <h2>{current?({en:"More quizzes to try",fr:"D’autres quiz à essayer",es:"Más quizzes para probar",de:"Weitere Quiz zum Ausprobieren"}[locale]):m.topics}</h2>
    {categories.map(category=><div className="quiz-topic-group" key={category}>{!current&&<h3>{category}</h3>}<div className="quiz-topic-grid">{shown.filter(t=>t.category[locale]===category).map(topic=><QuizTopicCard key={topic.id} locale={locale} topic={topic} />)}</div></div>)}
    {theme&&<Link className="quiz-all-link" href={quizThemePath(locale,theme)}>{theme.title[locale]} →</Link>}
    {current&&<Link className="quiz-all-link" href={`/${locale}/quiz`}>{m.topics} →</Link>}
  </section>;
}
