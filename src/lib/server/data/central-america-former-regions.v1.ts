import { languages as l, type Localized } from "../../knowledge-catalog";
import expansion from "./quiz-expansion.v1.json" with { type: "json" };

const same = (name: string) => l(name, name, name, name);
const northAmericanCountries = new Map(expansion["countries-north-america"].map(row => [row.answer.en, row]));

function country(name: string, clue: string | Localized) {
  const row = northAmericanCountries.get(name);
  if (!row) throw new Error(`Unknown country in the Central America quiz: ${name}`);
  return { ...row, prompt: typeof clue === "string" ? same(clue) : clue };
}

// The seven sovereign states of the Central American isthmus.
export const centralAmericanCountries = [
  country("Belize", "Belmopan"),
  country("Guatemala", "Tikal"),
  country("El Salvador", "Joya de Cerén"),
  country("Honduras", "Copán"),
  country("Nicaragua", "Managua"),
  country("Costa Rica", l(
    "San José (national capital)", "San José (capitale nationale)",
    "San José (capital nacional)", "San José (nationale Hauptstadt)",
  )),
  country("Panama", l("Miraflores Locks", "Écluses de Miraflores", "Esclusas de Miraflores", "Miraflores-Schleusen")),
];

function region(seat: string, name: string, aliases: string[] = []) {
  return { prompt: same(seat), answer: same(name), aliases };
}

// Insee COG 2015 regional seats, with the late-2015 name Centre-Val de Loire.
export const formerFrenchRegions = [
  region("Strasbourg", "Alsace", ["Elsass", "Alsacia"]),
  region("Bordeaux", "Aquitaine", ["Aquitania", "Aquitanien"]),
  region("Clermont-Ferrand", "Auvergne", ["Auvernia"]),
  region("Caen", "Basse-Normandie", ["Lower Normandy", "Baja Normandía", "Niedernormandie"]),
  region("Dijon", "Bourgogne", ["Burgundy", "Borgoña", "Burgund"]),
  region("Rennes", "Bretagne", ["Brittany", "Bretaña"]),
  region("Orléans", "Centre-Val de Loire", ["Centre", "Centro-Valle del Loira"]),
  region("Châlons-en-Champagne", "Champagne-Ardenne"),
  region("Ajaccio", "Corse", ["Corsica", "Córcega", "Korsika"]),
  region("Besançon", "Franche-Comté", ["Franco Condado"]),
  region("Rouen", "Haute-Normandie", ["Upper Normandy", "Alta Normandía", "Obernormandie"]),
  region("Paris", "Île-de-France", ["Isla de Francia"]),
  region("Montpellier", "Languedoc-Roussillon", ["Languedoc-Rosellón"]),
  region("Limoges", "Limousin", ["Lemosín"]),
  region("Metz", "Lorraine", ["Lorena", "Lothringen"]),
  region("Toulouse", "Midi-Pyrénées", ["Midi-Pirineos", "Midi-Pyrenäen"]),
  region("Lille", "Nord-Pas-de-Calais", ["NPDC", "Norte-Paso de Calais"]),
  region("Nantes", "Pays de la Loire", ["Países del Loira"]),
  region("Amiens", "Picardie", ["Picardy", "Picardía"]),
  region("Poitiers", "Poitou-Charentes"),
  region("Marseille", "Provence-Alpes-Côte d’Azur", ["PACA", "Provenza-Alpes-Costa Azul"]),
  region("Lyon", "Rhône-Alpes", ["Ródano-Alpes", "Rhone-Alpen"]),
];
