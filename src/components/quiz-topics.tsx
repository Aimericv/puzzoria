import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { quizTopic, quizTopicPath, type QuizTopic } from "@/lib/knowledge-catalog";
import { gamePath } from "@/lib/i18n";
import { kt } from "@/lib/knowledge-i18n";
import type { Locale } from "@/lib/types";
import { relatedQuizTopics, quizCategories, quizCategoryForTopic, quizCategoryPath, type QuizCategory } from "@/lib/quiz-themes";
import { QuizSearchList } from "./quiz-search-list";
import { QuizTopicCard, type QuizCardData } from "./quiz-topic-card";

// Keep the newest published releases first, independently of catalogue grouping.
const recentQuizIds = ["f1-world-champions", "french-department-prefectures", "countries-bordering-france", "world-cup-hosts-by-edition"];
const recentCopy = {
  en: { title: "New quizzes", catalogue: "See all quizzes" },
  fr: { title: "Nouveaux quiz", catalogue: "Voir tous les quiz" },
  es: { title: "Nuevos quizzes", catalogue: "Ver todos los quizzes" },
  de: { title: "Neue Quizspiele", catalogue: "Alle Quizspiele ansehen" },
};

const quizCatalogueCopy = {
  en: { title: "All quizzes", intro: "Choose a category to see its quizzes.", total: "{n} quizzes", one: "1 quiz" },
  fr: { title: "Tous les quiz", intro: "Choisis une catégorie pour voir ses quiz.", total: "{n} quiz", one: "1 quiz" },
  es: { title: "Todos los quizzes", intro: "Elige una categoría para ver sus quizzes.", total: "{n} quizzes", one: "1 quiz" },
  de: { title: "Alle Quizspiele", intro: "Wähle eine Kategorie, um ihre Quizspiele zu sehen.", total: "{n} Quizspiele", one: "1 Quiz" },
};

export function quizCardData(locale: Locale, topic: QuizTopic, theme = false): QuizCardData {
  return {
    id: topic.id, href: quizTopicPath(locale, topic), emoji: topic.emoji,
    title: topic.title[locale], description: topic.description[locale],
    details: `${topic.count} ${kt(locale).total.toLocaleLowerCase(locale)} · ${topic.seconds} s`,
    category: theme ? undefined : topic.category[locale],
  };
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
        {recentQuizIds.map(id => <QuizTopicCard key={id} quiz={quizCardData(locale, quizTopic(id)!)} />)}
      </div>
    </section>
  );
}

export function QuizCatalogue({ locale, category }: { locale: Locale; category?: QuizCategory }) {
  const m = quizCatalogueCopy[locale];
  if (category) return <>
    <Link className="quiz-catalogue-back" href={gamePath(locale, "quiz")}>← {m.title}</Link>
    <header className="quiz-catalogue-heading"><h1>{category.name[locale]}</h1></header>
    <QuizSearchList locale={locale} categoryId={category.id} groups={[{
      id: category.id,
      entries: category.topics.map(topic => quizCardData(locale, topic)),
    }]} />
  </>;

  return <>
    <header className="quiz-catalogue-heading"><h1>{m.title}</h1><p>{m.intro}</p></header>
    <nav className="quiz-category-grid" data-quiz-catalogue aria-label={m.title}>
      {quizCategories.map(item => <Link key={item.id} className="quiz-category-card" href={quizCategoryPath(locale, item)}>
        <span className="quiz-category-icon" aria-hidden="true">{item.icon}</span>
        <span><strong>{item.name[locale]}</strong><small>{item.topics.length === 1 ? m.one : m.total.replace("{n}", String(item.topics.length))}</small></span>
        <ChevronRight className="quiz-category-arrow" size={17} aria-hidden="true" />
      </Link>)}
    </nav>
  </>;
}

export function QuizTopics({locale,selected}:{locale:Locale;selected:string}) {
  const m=kt(locale);
  const shown=relatedQuizTopics(selected);
  const category=quizCategoryForTopic(selected);
  return <section className="quiz-topics" aria-label={m.topics}>
    <h2>{{en:"More quizzes to try",fr:"D’autres quiz à essayer",es:"Más quizzes para probar",de:"Weitere Quiz zum Ausprobieren"}[locale]}</h2>
    <div className="quiz-topic-grid">{shown.map(topic=><QuizTopicCard key={topic.id} quiz={quizCardData(locale, topic)} />)}</div>
    {category&&<Link className="quiz-all-link" href={quizCategoryPath(locale,category)}>{category.name[locale]} →</Link>}
    <Link className="quiz-all-link" href={gamePath(locale,"quiz")}>{quizCatalogueCopy[locale].title} →</Link>
  </section>;
}
