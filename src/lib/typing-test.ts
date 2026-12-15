import { shuffled } from "./random";
import type { Locale } from "./types";

export const TYPING_SECONDS = 30;
export const TYPING_DRILL_SECONDS = 15;
export const TYPING_INPUT_LIMIT = 1400;

const vocabulary: Record<Locale, string> = {
  en: "the of and to in you that it for on with as at this but from they we her she or will one all would there their what so about out if go when know time take into people year your good some could them see other than then now look only come its over think also back after use two how work first well way even new want these give day most find here thing tell many those very still next house world place friend water little right again where night under great school family hand play write light every word",
  fr: "le la les un une des de dans et à en que qui pour se au par ce sur avec comme il elle nous vous ils elles mais ou donc si plus entre sans aussi autre même peut tout très bien être avoir faire dire aller voir venir ça déjà après avant où quand parce depuis toujours jamais encore là voilà chose jour école été forêt côté père mère frère sœur cœur garçon fille maison café soirée repas matin livre écrire fête idée lumière fenêtre bientôt près loin clé vélo marché place grand petit beau temps année dimanche hiver aujourd’hui",
  es: "el la los las un una unos de del al en y que con por para como pero sin sobre entre más sí aquí allí dónde cuándo cómo esto esa ellos ellas nosotros usted antes después siempre nunca todavía también año día noche mañana tarde casa niño niña agua libro escuela calle ciudad árbol papel mano canción familia amigo trabajo juego verano invierno hoy ayer ahora cerca lejos rápido bien verdad pequeño grande palabra café jardín país música corazón estación español ejemplo bueno volver hacer estar tener poner salir abrir pasar nuevo tiempo número teléfono luz feliz",
  de: "der die das ein eine und oder zu in von den dem mit auf bei für aus über unter sehr hier dort auch noch schon nur nicht mehr nach vor dann wenn weil dass wir ihr sie du ich er es immer heute gestern morgen jetzt wieder weiter zusammen ohne bitte danke Zeit Jahr Tag Nacht Straße Schule Stadt Haus Freund Familie Wasser Licht Buch Spiel Arbeit Garten Frühstück Sonne Sommer Herbst Winter Frühling Gebäude Küche Tür größer schön grün früh spät draußen gehen sehen hören können möchte machen lesen schreiben laufen stehen bleiben schnell klein groß Änderung Übung",
};

const wordsByLocale = Object.fromEntries(Object.entries(vocabulary).map(([locale, words]) =>
  [locale, [...new Set(words.split(" "))]],
)) as Record<Locale, string[]>;

const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });

export function typingLetters(value: string) {
  return Array.from(segmenter.segment(value.normalize("NFC")), part => part.segment);
}

const equivalent = (value: string) => value.normalize("NFC").toLowerCase().replaceAll("’", "'");
export const sameTypingText = (a: string, b?: string) => b !== undefined && equivalent(a) === equivalent(b);

export function typingWords(locale: Locale, random: () => number, practice: readonly string[] = []) {
  const pool = wordsByLocale[locale];
  const focus = new Set(practice.map(letter => letter.toLowerCase()));
  const targeted = focus.size ? pool.filter(word => typingLetters(word).some(letter => focus.has(letter.toLowerCase()))) : [];
  const first = shuffled(targeted.length ? targeted : pool, random);
  const passage = [...first, ...shuffled(pool, random), ...shuffled(pool, random)];
  return passage;
}

export type TypingAccuracy = { correct: number; attempted: number; mistakes: ReadonlyMap<string, number> };

export function typingInsertions(previous: string, next: string, words: readonly string[], accuracy: TypingAccuracy, selection = next.length): TypingAccuracy {
  const before = typingLetters(previous);
  const after = typingLetters(next);
  const caret = typingLetters(next.slice(0, selection)).length;
  let end = after.length;
  let previousEnd = before.length;
  // Preserve the suffix after the caret first, including next to repeated characters.
  while (end > caret && previousEnd > 0 && after[end - 1] === before[previousEnd - 1]) {
    end--;
    previousEnd--;
  }
  let start = 0;
  while (start < previousEnd && start < end && before[start] === after[start]) start++;
  while (end > start && previousEnd > start && after[end - 1] === before[previousEnd - 1]) {
    end--;
    previousEnd--;
  }

  const prefix = after.slice(0, start).join("").split(" ");
  let wordIndex = prefix.length - 1;
  let letterIndex = typingLetters(prefix[wordIndex]).length;
  let expected = typingLetters(words[wordIndex] ?? "");
  let { correct, attempted } = accuracy;
  const mistakes = new Map(accuracy.mistakes);
  for (const letter of after.slice(start, end)) {
    if (letter === " ") {
      wordIndex++;
      letterIndex = 0;
      expected = typingLetters(words[wordIndex] ?? "");
      continue;
    }
    const target = expected[letterIndex++];
    attempted++;
    if (sameTypingText(letter, target)) correct++;
    else if (target) mistakes.set(target, (mistakes.get(target) ?? 0) + 1);
  }
  return { correct, attempted, mistakes };
}

export function typingScore(value: string, words: readonly string[], seconds: number, accuracy: TypingAccuracy) {
  const entered = value.normalize("NFC").split(" ");
  let credited = 0;
  for (const [index, word] of entered.entries()) {
    const target = words[index];
    if (!target) break;
    const letters = typingLetters(word);
    const expected = typingLetters(target);
    credited += letters.filter((letter, i) => sameTypingText(letter, expected[i])).length;
    if (index + 1 < entered.length && sameTypingText(word, target)) credited++;
  }
  return {
    wpm: Math.round(credited / 5 * 60 / seconds),
    accuracy: accuracy.attempted ? Math.round(1000 * accuracy.correct / accuracy.attempted) / 10 : 0,
    practiceLetters: [...accuracy.mistakes].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([letter]) => letter),
  };
}
