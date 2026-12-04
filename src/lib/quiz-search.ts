export type QuizSearchEntry = { title: string; description: string };

const ignored = new Set([
  "a", "al", "am", "an", "and", "auf", "aux", "d", "de", "del", "der", "des", "die", "du", "el", "en", "et", "for", "fur", "in", "l", "la", "las", "le", "les", "los", "of", "que", "quiz", "quizzes", "sobre", "the", "und", "von", "y", "zu",
]);

function words(value: string) {
  return value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/œ/g, "oe").replace(/æ/g, "ae").replace(/ß/g, "ss")
    .match(/[\p{L}\p{N}]+/gu) ?? [];
}

export function quizSearchTerms(query: string) {
  return [...new Set(words(query.slice(0, 100)).filter(word => !ignored.has(word)))];
}

function oneEditAway(left: string, right: string) {
  const [shorter, longer] = left.length <= right.length ? [left, right] : [right, left];
  if (longer.length - shorter.length > 1) return false;
  let index = 0;
  while (index < shorter.length && shorter[index] === longer[index]) index++;
  if (shorter.length !== longer.length) return shorter.slice(index) === longer.slice(index + 1);
  return shorter.slice(index + 1) === longer.slice(index + 1) || (
    shorter[index] === longer[index + 1] && shorter[index + 1] === longer[index] &&
    shorter.slice(index + 2) === longer.slice(index + 2)
  );
}

function termScore(term: string, title: string[], description: string[]): number {
  if (title.includes(term)) return 8;
  if (title.some(word => word.startsWith(term))) return 6;
  if (term.length < 3) return 0;
  if (description.includes(term)) return 4;
  if (description.some(word => word.startsWith(term))) return 3;
  if (term.length >= 5 && /^\p{L}+$/u.test(term) && title.some(word =>
    oneEditAway(term, word) || oneEditAway(term, word.slice(0, term.length + 1)),
  )) return 2;
  return 0;
}

export function matchingQuizzes<T extends QuizSearchEntry>(entries: readonly T[], terms: string[]) {
  return entries.flatMap(entry => {
    const title = words(entry.title);
    const description = words(entry.description);
    const scores = terms.map(term => termScore(term, title, description));
    return scores.every(Boolean) ? [{ entry, score: scores.reduce((sum, score) => sum + score, 0) }] : [];
  }).sort((a, b) => b.score - a.score).map(match => match.entry);
}
