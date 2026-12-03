import { languages } from "../../knowledge-catalog";
import europe from "./europe-map.v1.json" with { type: "json" };

// Frozen v1: the same 44 states as the M49 Europe map, with opaque image names.
const ids: readonly (readonly [string, string, string[]?])[] = [
  ["RO", "01"],
  ["MK", "02", ["Republic of North Macedonia", "Macédoine du Nord", "Macedonia del Norte", "Nordmazedonien"]],
  ["IS", "03"],
  ["FI", "04"],
  ["SK", "05"],
  ["EE", "06"],
  ["GR", "07"],
  ["RS", "08"],
  ["LV", "09"],
  ["ES", "10"],
  ["SI", "11"],
  ["IE", "12"],
  ["FR", "13"],
  ["SM", "14"],
  ["GB", "15", ["UK", "Great Britain", "Royaume Uni", "Grande-Bretagne", "Gran Bretaña", "Großbritannien", "Vereinigtes Königreich"]],
  ["DE", "16"],
  ["ME", "17"],
  ["PT", "18"],
  ["CZ", "19", ["Czech Republic", "République tchèque", "República Checa", "Tschechische Republik"]],
  ["MT", "20"],
  ["VA", "21", ["Vatican", "The Vatican", "Cité du Vatican", "Ciudad del Vaticano", "Vatikan"]],
  ["NL", "22", ["The Netherlands", "Holland", "Hollande", "Holanda"]],
  ["LT", "23"],
  ["PL", "24"],
  ["LU", "25"],
  ["RU", "26", ["Russian Federation", "Fédération de Russie", "Federación Rusa", "Russische Föderation"]],
  ["BG", "27"],
  ["MC", "28"],
  ["HU", "29"],
  ["BE", "30"],
  ["DK", "31"],
  ["LI", "32"],
  ["MD", "33", ["Republic of Moldova", "Moldavie", "República de Moldavia", "Republik Moldau"]],
  ["SE", "34"],
  ["AT", "35"],
  ["BA", "36", ["Bosnia", "Bosnie", "Bosnia and Herzegovina", "Bosnie-Herzégovine", "Bosnia y Herzegovina", "Bosnien und Herzegowina"]],
  ["UA", "37"],
  ["NO", "38"],
  ["IT", "39"],
  ["CH", "40"],
  ["AL", "41"],
  ["AD", "42"],
  ["HR", "43"],
  ["BY", "44", ["Belorussia", "Weißrussland", "Weissrussland", "Biélorussie", "Bielorrusia"]],
];

const countries = new Map(europe.map(({ iso, name }) => [iso, name]));
export const europeFlags = ids.map(([iso, image, aliases]) => {
  const answer = countries.get(iso);
  if (!answer) throw new Error(`Unknown European flag: ${iso}`);
  return { prompt: languages(image, image, image, image), answer, aliases };
});
