import type { Locale } from "./types";

const copy = {
  en: {
    input: "Type the words", waiting: "The timer starts when you type your first character.", guidance: "Press Space to move to the next word, even if you made a mistake. Accents count. Uppercase and lowercase both work.",
    wordsPerMinute: "Words per minute", precision: "Accuracy", done: "Typing test complete", drill: "Practise missed letters", drillStart: "Letter practice · 15 seconds",
    speedMethod: "Count the correctly placed characters and the spaces after correctly typed words, divide by five, and convert to one minute. Letters in an unfinished word can count.",
    accuracyMethod: "Accuracy is the share of inserted characters that matched their position, excluding spaces. Correcting a mistake can improve your speed score and leaves the original attempt in your accuracy.",
  },
  fr: {
    input: "Tape les mots", waiting: "Le chrono démarre au premier caractère saisi.", guidance: "Appuie sur Espace pour passer au mot suivant, même si tu t’es trompé. Les accents comptent et les majuscules sont acceptées.",
    wordsPerMinute: "Mots par minute", precision: "Précision", done: "Test de frappe terminé", drill: "Travailler les lettres manquées", drillStart: "Entraînement ciblé · 15 secondes",
    speedMethod: "On compte les caractères à la bonne place et les espaces après les mots justes. On divise par cinq, puis on ramène le résultat à une minute. Les lettres justes d’un mot inachevé peuvent compter.",
    accuracyMethod: "La précision est la part des caractères saisis qui étaient à la bonne place, hors espaces. Une correction peut améliorer la vitesse mesurée. La première saisie reste comptée dans la précision.",
  },
  es: {
    input: "Escribe las palabras", waiting: "El cronómetro empieza al escribir el primer carácter.", guidance: "Pulsa Espacio para pasar a la siguiente palabra, aunque te hayas equivocado. Las tildes cuentan y puedes usar mayúsculas.",
    wordsPerMinute: "Palabras por minuto", precision: "Precisión", done: "Test de mecanografía terminado", drill: "Practicar las letras falladas", drillStart: "Práctica de letras · 15 segundos",
    speedMethod: "Cuenta los caracteres en la posición correcta y los espacios tras las palabras correctas, divide entre cinco y extrapola a un minuto. Las letras correctas de una palabra incompleta también pueden contar.",
    accuracyMethod: "La precisión es el porcentaje de caracteres insertados en la posición correcta, sin espacios. Corregir un error puede mejorar la velocidad medida. El intento original sigue contando en la precisión.",
  },
  de: {
    input: "Tippe die Wörter", waiting: "Die Zeit läuft ab dem ersten eingegebenen Zeichen.", guidance: "Drücke die Leertaste, um zum nächsten Wort zu springen, auch nach einem Fehler. Umlaute und Akzente zählen. Groß- und Kleinschreibung sind gleichwertig.",
    wordsPerMinute: "Wörter pro Minute", precision: "Genauigkeit", done: "Tipptest beendet", drill: "Schwierige Buchstaben üben", drillStart: "Buchstabenübung · 15 Sekunden",
    speedMethod: "Zähle Zeichen an der richtigen Position und Leerzeichen nach richtigen Wörtern. Teile durch fünf und rechne auf eine Minute hoch. Richtige Buchstaben in einem angefangenen Wort können mitzählen.",
    accuracyMethod: "Die Genauigkeit ist der Anteil der Eingaben an der richtigen Position ohne Leerzeichen. Eine Korrektur kann das Tempo verbessern. Der erste Versuch zählt weiterhin zur Genauigkeit.",
  },
};

export const typingCopy = (locale: Locale) => copy[locale];
