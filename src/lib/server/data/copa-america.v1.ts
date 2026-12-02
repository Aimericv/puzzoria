import { languages as l } from "../../knowledge-catalog";
import { editionAnswer } from "../../quiz-edition";
import countries from "./quiz-expansion.v1.json" with { type: "json" };

const names = new Map(countries["countries-south-america"].map(row => [row.answer.en, row.answer]));
const codes = { Argentina: "ARG", Bolivia: "BOL", Brazil: "BRA", Chile: "CHI", Colombia: "COL", Paraguay: "PAR", Peru: "PER", Uruguay: "URU" };
const usa = l("United States", "États-Unis", "Estados Unidos", "USA");
const noHost = l("No single host", "Sans pays hôte unique", "Sin sede única", "Ohne festen Gastgeber");

// Edition year, host, and winner, frozen from the CONMEBOL archive through 2024.
// The two 1959 tournaments have distinct hosts and different champions.
const editions: [number, string, keyof typeof codes][] = [
  [1916, "Argentina", "Uruguay"],
  [1917, "Uruguay", "Uruguay"],
  [1919, "Brazil", "Brazil"],
  [1920, "Chile", "Uruguay"],
  [1921, "Argentina", "Argentina"],
  [1922, "Brazil", "Brazil"],
  [1923, "Uruguay", "Uruguay"],
  [1924, "Uruguay", "Uruguay"],
  [1925, "Argentina", "Argentina"],
  [1926, "Chile", "Uruguay"],
  [1927, "Peru", "Argentina"],
  [1929, "Argentina", "Argentina"],
  [1935, "Peru", "Uruguay"],
  [1937, "Argentina", "Argentina"],
  [1939, "Peru", "Peru"],
  [1941, "Chile", "Argentina"],
  [1942, "Uruguay", "Uruguay"],
  [1945, "Chile", "Argentina"],
  [1946, "Argentina", "Argentina"],
  [1947, "Ecuador", "Argentina"],
  [1949, "Brazil", "Brazil"],
  [1953, "Peru", "Paraguay"],
  [1955, "Chile", "Argentina"],
  [1956, "Uruguay", "Uruguay"],
  [1957, "Peru", "Argentina"],
  [1959, "Argentina", "Argentina"],
  [1959, "Ecuador", "Uruguay"],
  [1963, "Bolivia", "Bolivia"],
  [1967, "Uruguay", "Uruguay"],
  [1975, "", "Peru"],
  [1979, "", "Paraguay"],
  [1983, "", "Uruguay"],
  [1987, "Argentina", "Uruguay"],
  [1989, "Brazil", "Brazil"],
  [1991, "Chile", "Argentina"],
  [1993, "Ecuador", "Argentina"],
  [1995, "Uruguay", "Uruguay"],
  [1997, "Bolivia", "Brazil"],
  [1999, "Paraguay", "Brazil"],
  [2001, "Colombia", "Colombia"],
  [2004, "Peru", "Brazil"],
  [2007, "Venezuela", "Brazil"],
  [2011, "Argentina", "Uruguay"],
  [2015, "Chile", "Chile"],
  [2016, "USA", "Chile"],
  [2019, "Brazil", "Brazil"],
  [2021, "Brazil", "Argentina"],
  [2024, "USA", "Argentina"],
];

export const copaAmericaWinners = editions.map(([year, host, winner], index) => {
  const place = host === "USA" ? usa : host ? names.get(host) : noHost;
  const country = names.get(winner);
  if (!place || !country) throw Error(`Invalid Copa América edition: ${year}`);
  const encode = (name: string) => editionAnswer(String(index), name);
  return {
    prompt: l(`${year} · ${place.en}`, `${year} · ${place.fr}`, `${year} · ${place.es}`, `${year} · ${place.de}`),
    answer: l(encode(country.en), encode(country.fr), encode(country.es), encode(country.de)),
    aliases: [encode(codes[winner])],
  };
});

const flags = [
  ["01", "Uruguay"], ["02", "Colombia"], ["03", "Paraguay"], ["04", "Brazil"],
  ["05", "Ecuador"], ["06", "Suriname"], ["07", "Chile"], ["08", "Bolivia"],
  ["09", "Venezuela"], ["10", "Guyana"], ["11", "Peru"], ["12", "Argentina"],
] as const;

export const southAmericaFlags = flags.map(([image, country]) => {
  const row = countries["countries-south-america"].find(row => row.answer.en === country);
  if (!row) throw Error(`Missing South American flag: ${image}`);
  return { prompt: l(image, image, image, image), answer: row.answer };
});
