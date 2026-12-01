import { languages as l } from "../../knowledge-catalog";

function champion(firstSeason: string, titles: number, club: string, aliases: string[]) {
  return {
    prompt: l(
      `${firstSeason} · ${titles} ${titles === 1 ? "title" : "titles"}`,
      `${firstSeason} · ${titles} titre${titles === 1 ? "" : "s"}`,
      `${firstSeason} · ${titles} título${titles === 1 ? "" : "s"}`,
      `${firstSeason} · ${titles} Titel`,
    ),
    answer: l(club, club, club, club),
    aliases,
  };
}

// Frozen v1: LFP's 87 awarded seasons from 1932/33 to 2025/26, grouped by champion.
export const ligue1Champions = [
  champion("1932/33", 1, "Olympique Lillois", []),
  champion("1933/34", 2, "FC Sète 34", ["Sète", "FC Sète", "Sète 34"]),
  champion("1934/35", 2, "FC Sochaux-Montbéliard", ["Sochaux", "FC Sochaux", "Sochaux Montbéliard", "FCSM"]),
  champion("1935/36", 1, "Racing Club de Paris", ["Racing Paris", "Racing Club de France", "RC Paris", "RCF Paris"]),
  champion("1936/37", 9, "Olympique de Marseille", ["Marseille", "OM"]),
  champion("1945/46", 4, "Lille OSC", ["Lille", "LOSC", "Lille Olympique Sporting Club"]),
  champion("1946/47", 1, "CO Roubaix-Tourcoing", ["CO Roubaix Tourcoing", "Roubaix-Tourcoing", "CORT"]),
  champion("1948/49", 6, "Stade de Reims", ["Reims"]),
  champion("1949/50", 6, "Girondins de Bordeaux", ["Bordeaux", "FC Girondins de Bordeaux", "Girondins", "FCGB"]),
  champion("1950/51", 4, "OGC Nice", ["Nice"]),
  champion("1956/57", 10, "AS Saint-Étienne", ["Saint-Étienne", "St Étienne", "AS St Étienne", "ASSE"]),
  champion("1960/61", 8, "AS Monaco", ["Monaco", "AS Monaco FC"]),
  champion("1964/65", 8, "FC Nantes", ["Nantes", "FC Nantes Atlantique", "Nantes Atlantique", "FCN"]),
  champion("1978/79", 1, "RC Strasbourg Alsace", ["Strasbourg", "RC Strasbourg", "Racing Club de Strasbourg", "RCSA"]),
  champion("1985/86", 14, "Paris Saint-Germain", ["PSG", "Paris SG"]),
  champion("1995/96", 1, "AJ Auxerre", ["Auxerre", "AJA"]),
  champion("1997/98", 1, "RC Lens", ["Lens", "Racing Club de Lens", "RCL"]),
  champion("2001/02", 7, "Olympique Lyonnais", ["Lyon", "OL"]),
  champion("2011/12", 1, "Montpellier Hérault SC", ["Montpellier", "Montpellier HSC", "MHSC"]),
];
