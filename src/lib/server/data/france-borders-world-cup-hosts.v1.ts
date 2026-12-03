import { languages as l, type Localized } from "../../knowledge-catalog";
import expansion from "./quiz-expansion.v1.json" with { type: "json" };

const countries = new Map(expansion["countries-world"].map(({ answer }) => [answer.en, answer]));
const same = (value: string) => l(value, value, value, value);

function countryName(name: string | Localized): Localized {
  if (typeof name !== "string") return name;
  const country = countries.get(name);
  if (!country) throw new Error(`Unknown quiz country: ${name}`);
  return country;
}

// Surface land borders, including rivers, and the international boundary on Saint Martin.
const neighbour = (country: string | Localized, prompt: Localized, aliases: string[] = []) => ({ prompt, answer: countryName(country), aliases });
export const franceBorders = [
  neighbour("Belgium", l("North · Flanders and Wallonia", "Nord · Flandre et Wallonie", "Norte · Flandes y Valonia", "Norden · Flandern und Wallonien")),
  neighbour("Luxembourg", l("North-east · grand duchy on the Moselle", "Nord-Est · grand-duché sur la Moselle", "Nordeste · gran ducado a orillas del Mosela", "Nordosten · Großherzogtum an der Mosel")),
  neighbour("Germany", l("East · Rhine, opposite Alsace", "Est · Rhin, en face de l’Alsace", "Este · Rin, frente a Alsacia", "Osten · Rhein, gegenüber dem Elsass")),
  neighbour("Switzerland", l("East · Jura and Geneva", "Est · Jura et Genève", "Este · Jura y Ginebra", "Osten · Jura und Genf")),
  neighbour("Italy", l("Alps · Mont Blanc tunnel", "Alpes · tunnel du Mont-Blanc", "Alpes · túnel del Mont Blanc", "Alpen · Mont-Blanc-Tunnel")),
  neighbour("Spain", l("Pyrenees · Catalonia and the Basque Country", "Pyrénées · Catalogne et Pays basque", "Pirineos · Cataluña y País Vasco", "Pyrenäen · Katalonien und Baskenland")),
  neighbour("Andorra", l("Pyrenees · small principality", "Pyrénées · petite principauté", "Pirineos · pequeño principado", "Pyrenäen · kleines Fürstentum")),
  neighbour("Monaco", l("Mediterranean · principality on the Riviera", "Méditerranée · principauté sur la Côte d’Azur", "Mediterráneo · principado en la Costa Azul", "Mittelmeer · Fürstentum an der Côte d’Azur")),
  neighbour("Brazil", l("South America · Oyapock River, east of French Guiana", "Amérique du Sud · fleuve Oyapock, à l’est de la Guyane", "Sudamérica · río Oyapock, al este de la Guayana Francesa", "Südamerika · Oyapock, östlich von Französisch-Guayana")),
  neighbour("Suriname", l("South America · Maroni River, west of French Guiana", "Amérique du Sud · fleuve Maroni, à l’ouest de la Guyane", "Sudamérica · río Maroni, al oeste de la Guayana Francesa", "Südamerika · Maroni, westlich von Französisch-Guayana"), ["Surinam"]),
  neighbour(
    l("Kingdom of the Netherlands", "Royaume des Pays-Bas", "Reino de los Países Bajos", "Königreich der Niederlande"),
    l("Caribbean · the southern part of Saint Martin island", "Caraïbes · la partie sud de l’île de Saint-Martin", "Caribe · la parte sur de la isla de San Martín", "Karibik · der Südteil der Insel Saint Martin"),
    [...Object.values(countryName("Netherlands")), "Sint Maarten", "Holland", "Hollande", "Holanda"],
  ),
];

const host = (year: number, name: string | Localized, clue?: Localized, aliases: string[] = []) => ({
  prompt: clue ? l(`${year} · ${clue.en}`, `${year} · ${clue.fr}`, `${year} · ${clue.es}`, `${year} · ${clue.de}`) : same(String(year)),
  answer: countryName(name), aliases,
});

const upcoming = (label: Localized) => l(`Upcoming · ${label.en}`, `À venir · ${label.fr}`, `Próximo · ${label.es}`, `Geplant · ${label.de}`);
const centenary = (clue: Localized) => upcoming(l(`Centenary match · ${clue.en}`, `Match du centenaire · ${clue.fr}`, `Partido del centenario · ${clue.es}`, `Jubiläumsspiel · ${clue.de}`));
const mainHost = (clue: Localized) => upcoming(l(`Main host · ${clue.en}`, `Hôte principal · ${clue.fr}`, `Anfitrión principal · ${clue.es}`, `Hauptgastgeber · ${clue.de}`));

// FIFA finals already played, followed by officially confirmed future venues (December 2026).
export const worldCupHostsByEdition = [
  host(1930, "Uruguay"),
  host(1934, "Italy"),
  host(1938, "France"),
  host(1950, "Brazil"),
  host(1954, "Switzerland"),
  host(1958, "Sweden"),
  host(1962, "Chile"),
  host(1966, l("England", "Angleterre", "Inglaterra", "England")),
  host(1970, "Mexico"),
  host(1974, l("West Germany", "Allemagne de l’Ouest", "Alemania Occidental", "Westdeutschland"), undefined,
    [...Object.values(countryName("Germany")), "FRG", "RFA", "BRD", "Federal Republic of Germany", "Allemagne fédérale", "República Federal de Alemania", "Bundesrepublik Deutschland"]),
  host(1978, "Argentina"),
  host(1982, "Spain"),
  host(1986, "Mexico"),
  host(1990, "Italy"),
  host(1994, "United States", undefined, ["USA", "US", "EEUU", "United States of America"]),
  host(1998, "France"),
  host(2002, "South Korea", l("Seoul · opening match", "Séoul · match d’ouverture", "Seúl · partido inaugural", "Seoul · Eröffnungsspiel"), ["Korea Republic", "Republic of Korea", "República de Corea", "République de Corée", "Republik Korea"]),
  host(2002, "Japan", l("Yokohama · final", "Yokohama · finale", "Yokohama · final", "Yokohama · Finale")),
  host(2006, "Germany"),
  host(2010, "South Africa"),
  host(2014, "Brazil"),
  host(2018, "Russia", undefined, ["Russian Federation", "Fédération de Russie", "Federación de Rusia", "Russische Föderation"]),
  host(2022, "Qatar", undefined, ["Katar", "Catar"]),
  host(2026, "Canada", same("Toronto")),
  host(2026, "Mexico", same("Guadalajara")),
  host(2026, "United States", same("Los Angeles"), ["USA", "US", "EEUU", "United States of America"]),
  host(2030, "Morocco", mainHost(l("north of Africa", "nord de l’Afrique", "norte de África", "Nordafrika"))),
  host(2030, "Portugal", mainHost(l("capital: Lisbon", "capitale : Lisbonne", "capital: Lisboa", "Hauptstadt: Lissabon"))),
  host(2030, "Spain", mainHost(l("capital: Madrid", "capitale : Madrid", "capital: Madrid", "Hauptstadt: Madrid"))),
  host(2030, "Uruguay", centenary(l("1930 champion", "vainqueur en 1930", "campeón de 1930", "Weltmeister 1930"))),
  host(2030, "Argentina", centenary(l("1930 runner-up", "finaliste en 1930", "subcampeón de 1930", "Finalist 1930"))),
  host(2030, "Paraguay", centenary(l("home of CONMEBOL", "siège de la CONMEBOL", "sede de la CONMEBOL", "Sitz der CONMEBOL"))),
  host(2034, "Saudi Arabia", upcoming(l("confirmed host", "hôte confirmé", "anfitrión confirmado", "bestätigter Gastgeber"))),
];
