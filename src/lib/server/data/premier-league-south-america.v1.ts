import { languages as l, type Localized } from "../../knowledge-catalog";
import expandedContents from "./quiz-expansion.v1.json" with { type: "json" };

const london = l("London", "Londres", "Londres", "London");
const greaterManchester = l("Greater Manchester", "Grand Manchester", "Gran Mánchester", "Greater Manchester");
const nottingham = l("West Bridgford (Nottingham area)", "West Bridgford (près de Nottingham)", "West Bridgford (cerca de Nottingham)", "West Bridgford (bei Nottingham)");

function stadiumClub(city: Localized | string, stadium: string, club: string, aliases: string[] = []) {
  const names = typeof city === "string" ? l(city, city, city, city) : city;
  const prompt = l(`${names.en} · ${stadium}`, `${names.fr} · ${stadium}`, `${names.es} · ${stadium}`, `${names.de} · ${stadium}`);
  return { prompt, answer: l(club, club, club, club), aliases };
}

// Frozen roster and home grounds of the 2026/27 season. See the Premier League references in quiz-editorial.ts.
export const premierLeagueClubs = [
  stadiumClub(london, "Emirates Stadium", "Arsenal", ["Arsenal FC", "Gunners"]),
  stadiumClub("Birmingham", "Villa Park", "Aston Villa", ["Aston Villa FC", "Villa"]),
  stadiumClub("Bournemouth", "Vitality Stadium", "AFC Bournemouth", ["Bournemouth"]),
  stadiumClub(london, "Gtech Community Stadium", "Brentford", ["Brentford FC"]),
  stadiumClub("Falmer (Brighton & Hove)", "American Express Stadium", "Brighton & Hove Albion", ["Brighton", "Brighton and Hove Albion", "Brighton Hove Albion", "Brighton & Hove", "BHAFC"]),
  stadiumClub(london, "Stamford Bridge", "Chelsea", ["Chelsea FC"]),
  stadiumClub("Coventry", "Coventry Building Society Arena", "Coventry City", ["Coventry", "Coventry City FC"]),
  stadiumClub(london, "Selhurst Park", "Crystal Palace", ["Crystal Palace FC"]),
  stadiumClub("Liverpool", "Hill Dickinson Stadium", "Everton", ["Everton FC", "Toffees"]),
  stadiumClub(london, "Craven Cottage", "Fulham", ["Fulham FC"]),
  stadiumClub("Kingston upon Hull", "MKM Stadium", "Hull City", ["Hull", "Hull City AFC"]),
  stadiumClub("Ipswich", "Portman Road", "Ipswich Town", ["Ipswich", "Ipswich Town FC"]),
  stadiumClub("Leeds", "Elland Road", "Leeds United", ["Leeds", "Leeds United FC", "LUFC"]),
  stadiumClub("Liverpool", "Anfield", "Liverpool FC", ["Liverpool", "LFC"]),
  stadiumClub(l("Manchester", "Manchester", "Mánchester", "Manchester"), "Etihad Stadium", "Manchester City", ["Man City", "Man C", "Manchester City FC", "MCFC"]),
  stadiumClub(greaterManchester, "Old Trafford", "Manchester United", ["Man United", "Man Utd", "Man U", "Manchester Utd", "Manchester United FC", "MUFC"]),
  stadiumClub("Newcastle upon Tyne", "St James’ Park", "Newcastle United", ["Newcastle", "Newcastle United FC", "NUFC"]),
  stadiumClub(nottingham, "City Ground", "Nottingham Forest", ["Nottingham", "Nott'm Forest", "Notts Forest", "Nottingham Forest FC", "NFFC"]),
  stadiumClub("Sunderland", "Stadium of Light", "Sunderland", ["Sunderland AFC", "SAFC"]),
  stadiumClub(london, "Tottenham Hotspur Stadium", "Tottenham Hotspur", ["Tottenham", "Spurs", "THFC"]),
];

const countryNames = new Map(expandedContents["countries-south-america"].map(({ answer }) => [answer.en, answer]));
const bolivia = l("Bolivia (constitutional capital)", "Bolivie (capitale constitutionnelle)", "Bolivia (capital constitucional)", "Bolivien (verfassungsmäßige Hauptstadt)");

function capital(country: string, city: Localized | string, aliases: string[] = []) {
  const prompt = country === "Bolivia" ? bolivia : countryNames.get(country);
  if (!prompt) throw new Error(`Unknown South American country: ${country}`);
  const answer = typeof city === "string" ? l(city, city, city, city) : city;
  return { prompt, answer, aliases };
}

// Frozen list of South America's 12 sovereign states. Bolivia uses its constitutional capital.
export const southAmericanCapitals = [
  capital("Argentina", "Buenos Aires"),
  capital("Bolivia", "Sucre"),
  capital("Brazil", l("Brasília", "Brasilia", "Brasilia", "Brasília"), ["Brasilia DF"]),
  capital("Chile", "Santiago", ["Santiago de Chile", "Santiago du Chili"]),
  capital("Colombia", "Bogotá", ["Bogotá D.C.", "Santafé de Bogotá", "Santa Fe de Bogotá"]),
  capital("Ecuador", "Quito", ["San Francisco de Quito"]),
  capital("Guyana", "Georgetown"),
  capital("Paraguay", l("Asunción", "Asuncion", "Asunción", "Asunción")),
  capital("Peru", "Lima"),
  capital("Suriname", "Paramaribo"),
  capital("Uruguay", "Montevideo"),
  capital("Venezuela", "Caracas"),
];
