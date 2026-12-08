import type { Locale } from "./types";
import { locales } from "./types";

type Localized = Record<Locale, string>;

export type SkillTest = {
  id: "typing";
  slug: Localized;
  title: Localized;
  description: Localized;
  seconds: number;
};

export const skillTests: readonly SkillTest[] = [{
  id: "typing",
  slug: { en: "typing-speed-test", fr: "test-vitesse-frappe", es: "test-velocidad-mecanografia", de: "tippgeschwindigkeit-test" },
  title: { en: "Typing speed test", fr: "Test de vitesse de frappe", es: "Test de velocidad de mecanografía", de: "Tippgeschwindigkeitstest" },
  description: {
    en: "Type common English words for 30 seconds. Measure your typing speed in words per minute and see how accurate you were.",
    fr: "Tape des mots français courants en 30 secondes. Mesure ta vitesse de frappe en mots par minute et découvre ta précision.",
    es: "Escribe palabras comunes en español durante 30 segundos. Mide tu velocidad en palabras por minuto y comprueba tu precisión.",
    de: "Tippe 30 Sekunden lang geläufige deutsche Wörter. Miss deine Tippgeschwindigkeit in Wörtern pro Minute und deine Genauigkeit.",
  },
  seconds: 30,
}];

export const skillTestPath = (locale: Locale, test: SkillTest) => `/${locale}/${test.slug[locale]}`;

export function skillTestPaths(test: SkillTest) {
  return Object.fromEntries(locales.map(locale => [locale, skillTestPath(locale, test)])) as Record<Locale, string>;
}

export function resolveSkillTest(locale: Locale, segments: readonly string[]) {
  return segments.length === 1 ? skillTests.find(test => test.slug[locale] === segments[0]) : undefined;
}

export const skillCopy = {
  en: { catalogue: "Skill tests", seconds: "Seconds left", local: "Practice result", method: "How the score is calculated" },
  fr: { catalogue: "Tests d’adresse", seconds: "Secondes restantes", local: "Résultat d’entraînement", method: "Comment le score est calculé" },
  es: { catalogue: "Pruebas de habilidad", seconds: "Segundos restantes", local: "Resultado de práctica", method: "Cómo se calcula el resultado" },
  de: { catalogue: "Geschicklichkeitstests", seconds: "Verbleibende Sekunden", local: "Übungsergebnis", method: "So wird das Ergebnis berechnet" },
};
