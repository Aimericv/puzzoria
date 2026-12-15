export const clickCopy = {
  en: {
    target: "Click or tap here", waiting: "The timer starts with your first click or tap.",
    guidance: "Keep going for 10 seconds. Your first activation selects the input type for this round. You can also use Enter or Space.",
    total: "Total clicks", rate: "Clicks per second", done: "Click test complete", inputMode: "Input type",
    input: { mouse: "Mouse", touch: "Touch", pen: "Stylus", keyboard: "Keyboard" },
    method: "Every activation counts from the first click or tap until the 10 seconds are up. Clicks per second are your total divided by 10. Each round uses one input type.",
  },
  fr: {
    target: "Clique ou touche ici", waiting: "Le chrono démarre au premier clic ou toucher.",
    guidance: "Enchaîne les clics pendant 10 secondes. Le premier geste fixe le type d’entrée de la manche. Tu peux aussi utiliser Entrée ou Espace.",
    total: "Total de clics", rate: "Clics par seconde", done: "Test de clics terminé", inputMode: "Type d’entrée",
    input: { mouse: "Souris", touch: "Tactile", pen: "Stylet", keyboard: "Clavier" },
    method: "Chaque activation compte, du premier clic ou toucher jusqu’à la fin des 10 secondes. Pour obtenir les clics par seconde, on divise le total par 10. Chaque manche utilise un seul type d’entrée.",
  },
  es: {
    target: "Haz clic o toca aquí", waiting: "El cronómetro empieza con el primer clic o toque.",
    guidance: "Sigue pulsando durante 10 segundos. El primer gesto fija el tipo de entrada de la partida. También puedes usar Intro o Espacio.",
    total: "Clics totales", rate: "Clics por segundo", done: "Test de clics terminado", inputMode: "Tipo de entrada",
    input: { mouse: "Ratón", touch: "Táctil", pen: "Lápiz", keyboard: "Teclado" },
    method: "Cada pulsación cuenta desde el primer clic o toque hasta que pasan 10 segundos. Los clics por segundo son el total dividido entre 10. Cada partida usa un solo tipo de entrada.",
  },
  de: {
    target: "Hier klicken oder tippen", waiting: "Die Zeit läuft ab dem ersten Klick oder Antippen.",
    guidance: "Klicke oder tippe 10 Sekunden lang weiter. Die erste Aktion legt die Eingabeart fest. Du kannst auch die Eingabe- oder Leertaste nutzen.",
    total: "Klicks insgesamt", rate: "Klicks pro Sekunde", done: "Klicktest beendet", inputMode: "Eingabeart",
    input: { mouse: "Maus", touch: "Touchscreen", pen: "Eingabestift", keyboard: "Tastatur" },
    method: "Jede Aktion zählt ab dem ersten Klick oder Antippen bis zum Ende der 10 Sekunden. Klicks pro Sekunde sind die Gesamtzahl geteilt durch 10. Jede Runde nutzt eine Eingabeart.",
  },
};

export type ClickInput = keyof typeof clickCopy.en.input;
