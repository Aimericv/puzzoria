import Link from "next/link";
import type { QuizSearchEntry } from "@/lib/quiz-search";

export type QuizCardData = QuizSearchEntry & {
  id: string;
  href: string;
  emoji: string;
  details: string;
  category?: string;
};

export function QuizTopicCard({ quiz }: { quiz: QuizCardData }) {
  return <Link href={quiz.href} className={quiz.category ? "quiz-topic-card" : "quiz-topic-card quiz-theme-card"}>
    <span className="quiz-topic-emoji" aria-hidden="true">{quiz.emoji}</span>
    <span>
      {quiz.category && <small>{quiz.category}</small>}
      <strong>{quiz.title}</strong>
      <span>{quiz.details}</span>
    </span>
  </Link>;
}
