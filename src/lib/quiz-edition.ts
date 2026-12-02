import { languages } from "./knowledge-catalog";

export const editionCopy = {
  ready: languages(
    "Guess the winner of the selected edition. Move to the next one or choose any year from the list.",
    "Devine le vainqueur de l’édition sélectionnée. Passe à la suivante ou choisis une année dans la liste.",
    "Adivina el campeón de la edición seleccionada. Pasa a la siguiente o elige un año de la lista.",
    "Errate den Sieger der gewählten Ausgabe. Gehe weiter oder wähle ein Jahr aus der Liste.",
  ),
  next: languages("Next edition", "Édition suivante", "Siguiente edición", "Nächste Ausgabe"),
};

// Scope the existing text matcher to a row without changing its action or proof rules.
export const editionAnswer = (id: string, value: string) => `E${id.padStart(2, "0")}: ${value.trim()}`;
export const editionWinner = (answer: string) => answer.replace(/^E\d+: /, "");
