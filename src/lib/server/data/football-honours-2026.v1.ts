import { languages as l } from "../../knowledge-catalog";

const club = (year: number, titles: number, name: string, aliases: string[] = []) => {
  const prompt = `${year} · ${titles}`;
  return { prompt: l(prompt, prompt, prompt, prompt), answer: l(name, name, name, name), aliases };
};

// Frozen edition cutoff: the final played in 2026.
export const europaLeagueWinners = [
  club(1972, 3, "Tottenham Hotspur", ["Tottenham", "Spurs"]),
  club(1973, 3, "Liverpool FC", ["Liverpool", "LFC"]),
  club(1974, 2, "Feyenoord", ["Feyenoord Rotterdam"]),
  club(1975, 2, "Borussia Mönchengladbach", ["Mönchengladbach", "Moenchengladbach", "Gladbach", "Borussia Moenchengladbach"]),
  club(1977, 3, "Juventus", ["Juve", "Juventus FC", "Juventus Turin"]),
  club(1978, 1, "PSV Eindhoven", ["PSV", "Eindhoven"]),
  club(1980, 2, "Eintracht Frankfurt", ["Eintracht", "Frankfurt", "Eintracht Francfort"]),
  club(1981, 1, "Ipswich Town", ["Ipswich"]),
  club(1982, 2, "IFK Göteborg", ["IFK Gothenburg", "Göteborg", "Gothenburg", "IFK Gotemburgo"]),
  club(1983, 1, "RSC Anderlecht", ["Anderlecht", "RSCA"]),
  club(1985, 2, "Real Madrid", ["Real Madrid CF", "Real"]),
  club(1988, 1, "Bayer Leverkusen", ["Bayer 04", "Bayer 04 Leverkusen", "Leverkusen"]),
  club(1989, 1, "SSC Napoli", ["Napoli", "Naples", "Nápoles", "Neapel"]),
  club(1991, 3, "Inter Milan", ["Inter", "Internazionale", "Inter Milano", "Inter de Milán", "FC Internazionale Milano"]),
  club(1992, 1, "Ajax", ["AFC Ajax", "Ajax Amsterdam", "Ajax Ámsterdam"]),
  club(1995, 2, "Parma", ["Parme", "Parma Calcio", "Parma Calcio 1913", "Parma AC", "FC Parma"]),
  club(1996, 1, "Bayern München", ["Bayern", "Bayern Munich", "FC Bayern", "FC Bayern München", "Bayern Muenchen"]),
  club(1997, 1, "Schalke 04", ["Schalke", "FC Schalke 04"]),
  club(2000, 1, "Galatasaray", ["Galatasaray SK", "Galatasaray Istanbul"]),
  club(2003, 2, "FC Porto", ["Porto", "Oporto"]),
  club(2004, 1, "Valencia CF", ["Valencia", "Valence", "FC Valence"]),
  club(2005, 1, "CSKA Moskva", ["CSKA", "CSKA Moscow", "CSKA Moscou", "CSKA Moscú", "CSKA Moskau"]),
  club(2006, 7, "Sevilla FC", ["Sevilla", "Séville", "FC Séville", "Seville", "Sevilla Fútbol Club"]),
  club(2008, 1, "Zenit Saint Petersburg", ["Zenit", "Zenit Saint-Pétersbourg", "Zenit St Petersburg", "Zenit Sankt Petersburg", "Zenit San Petersburgo"]),
  club(2009, 1, "Shakhtar Donetsk", ["Shakhtar", "Chakhtar Donetsk", "Chakhtior Donetsk", "Schachtar Donezk"]),
  club(2010, 3, "Atlético de Madrid", ["Atlético Madrid", "Atleti"]),
  club(2013, 2, "Chelsea FC", ["Chelsea"]),
  club(2017, 1, "Manchester United", ["Man United", "Man Utd", "Manchester Utd", "Man U"]),
  club(2021, 1, "Villarreal CF", ["Villarreal"]),
  club(2024, 1, "Atalanta", ["Atalanta BC", "Atalanta Bergamo", "Atalanta Bergame"]),
  club(2026, 1, "Aston Villa", ["Aston Villa FC", "Villa", "AVFC"]),
];

const teams = {
  france: l("France", "France", "Francia", "Frankreich"),
  argentina: l("Argentina", "Argentine", "Argentina", "Argentinien"),
  germany: l("Germany", "Allemagne", "Alemania", "Deutschland"),
  westGermany: l("West Germany", "RFA", "Alemania Federal", "BR Deutschland"),
  brazil: l("Brazil", "Brésil", "Brasil", "Brasilien"),
  england: l("England", "Angleterre", "Inglaterra", "England"),
  portugal: l("Portugal", "Portugal", "Portugal", "Portugal"),
  hungary: l("Hungary", "Hongrie", "Hungría", "Ungarn"),
  peru: l("Peru", "Pérou", "Perú", "Peru"),
  poland: l("Poland", "Pologne", "Polonia", "Polen"),
};

const scorer = (team: keyof typeof teams, goals: number, firstGoalEdition: number, name: string, aliases: string[] = []) => {
  const { en, fr, es, de } = teams[team];
  return {
    prompt: l(`${en} · ${goals} · ${firstGoalEdition}`, `${fr} · ${goals} · ${firstGoalEdition}`,
      `${es} · ${goals} · ${firstGoalEdition}`, `${de} · ${goals} · ${firstGoalEdition}`),
    answer: l(name, name, name, name),
    aliases,
  };
};

// Frozen at the end of the men's 2026 final tournament. Team is the one at the first goal.
export const worldCupTopScorers = [
  scorer("france", 22, 2018, "Kylian Mbappé", ["Mbappé"]),
  scorer("argentina", 21, 2006, "Lionel Messi", ["Messi", "Leo Messi"]),
  scorer("germany", 16, 2002, "Miroslav Klose", ["Klose"]),
  scorer("brazil", 15, 1998, "Ronaldo Nazário", ["Ronaldo", "R9", "Ronaldo Luís Nazário de Lima"]),
  scorer("england", 14, 2018, "Harry Kane", ["Kane"]),
  scorer("westGermany", 14, 1970, "Gerd Müller", ["Gerd Mueller", "Gerhard Müller"]),
  scorer("france", 13, 1958, "Just Fontaine", ["Fontaine"]),
  scorer("brazil", 12, 1958, "Pelé", ["Edson Arantes do Nascimento"]),
  scorer("portugal", 11, 2006, "Cristiano Ronaldo", ["Cristiano", "CR7", "Cristiano Ronaldo dos Santos Aveiro"]),
  scorer("westGermany", 11, 1990, "Jürgen Klinsmann", ["Klinsmann", "Juergen Klinsmann"]),
  scorer("hungary", 11, 1954, "Sándor Kocsis", ["Kocsis", "Kocsis Sándor"]),
  scorer("argentina", 10, 1994, "Gabriel Batistuta", ["Batistuta", "Batigol"]),
  scorer("peru", 10, 1970, "Teófilo Cubillas", ["Cubillas"]),
  scorer("england", 10, 1986, "Gary Lineker", ["Lineker"]),
  scorer("poland", 10, 1974, "Grzegorz Lato", ["Lato"]),
  scorer("germany", 10, 2010, "Thomas Müller", ["Thomas Mueller"]),
  scorer("westGermany", 10, 1954, "Helmut Rahn", ["Rahn"]),
];
