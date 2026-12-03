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

const flagCopy = {
  ready: languages(
    "Name the country for the selected flag. Tap another flag to change the question, or come back to it later.",
    "Trouve le pays du drapeau sélectionné. Choisis un autre drapeau pour changer de question ou passe au suivant pour y revenir plus tard.",
    "Escribe el país de la bandera seleccionada. Puedes elegir otra bandera o pasar a la siguiente y volver después.",
    "Nenne das Land zur ausgewählten Flagge. Wähle eine andere Flagge oder überspringe sie und kehre später zurück.",
  ),
  next: languages("Next flag", "Drapeau suivant", "Siguiente bandera", "Nächste Flagge"),
};

const departmentCopy = {
  ready: languages(
    "Type the department name for the selected code. Skip a code or choose another to come back to it later.",
    "Saisis le nom du département qui correspond au numéro sélectionné. Tu peux passer un numéro et y revenir plus tard.",
    "Escribe el nombre del departamento que corresponde al código seleccionado. Puedes saltar un código y volver después.",
    "Gib den zum ausgewählten Code passenden Namen des Départements ein. Du kannst einen Code überspringen und später zurückkehren.",
  ),
  next: languages("Next code", "Numéro suivant", "Siguiente código", "Nächster Code"),
};

const hostsCopy = {
  ready: languages(
    "Name the host country for the selected year or clue. Co-hosts have individual rows. Future editions show their confirmed status and role.",
    "Saisis le pays qui correspond à l’année ou à l’indice sélectionné. Chaque coorganisateur a sa ligne. Les éditions à venir précisent le rôle du pays.",
    "Escribe el país correspondiente al año o a la pista seleccionada. Cada coanfitrión tiene su fila. Las ediciones futuras indican la función del país.",
    "Nenne das Gastgeberland zum gewählten Jahr oder Hinweis. Mitgastgeber haben eigene Zeilen. Künftige Ausgaben zeigen die Rolle des Landes.",
  ),
  next: languages("Next clue", "Indice suivant", "Siguiente pista", "Nächster Hinweis"),
};

const prefectureCopy = {
  ready: languages(
    "Name the official administrative seat of the selected department. Choose another department or skip ahead whenever you want.",
    "Saisis le chef-lieu officiel du département sélectionné. Choisis un autre département ou passe au suivant quand tu veux.",
    "Escribe la capital administrativa oficial del departamento seleccionado. Puedes elegir otro departamento o pasar al siguiente.",
    "Gib den amtlichen Hauptort zum gewählten Département ein. Wähle ein anderes Département oder springe zum nächsten.",
  ),
  next: languages("Next department", "Département suivant", "Siguiente departamento", "Nächstes Département"),
};

export function quizSelectionCopy(topic?: string) {
  if (topic === "french-department-prefectures") return prefectureCopy;
  if (topic === "world-cup-hosts-by-edition") return hostsCopy;
  if (topic === "copa-america-winners") return editionCopy;
  if (topic === "flags-europe") return flagCopy;
  if (topic === "french-departments-by-number") return departmentCopy;
}

// Scope the existing text matcher to a row without changing its action or proof rules.
export const editionAnswer = (id: string, value: string) => `E${id.padStart(2, "0")}: ${value.trim()}`;
export const editionWinner = (answer: string) => answer.replace(/^E\d+: /, "");
