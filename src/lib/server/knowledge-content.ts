import { quizTopics, quizTopic, languages as l, type Localized } from "../knowledge-catalog";
import { footballDailyPlayersV1 } from "./football-daily-content";
import expandedContents from "./data/quiz-expansion.v1.json" with { type: "json" };
import mapCountries from "./data/europe-map.v1.json" with { type: "json" };
import { centralAmericanCountries, formerFrenchRegions } from "./data/central-america-former-regions.v1";
import { africaCapitals } from "./data/africa-capitals.v1";
import { ligue1Champions } from "./data/ligue-1-champions.v1";
import { premierLeagueClubs, southAmericanCapitals } from "./data/premier-league-south-america.v1";
import { europaLeagueWinners, worldCupTopScorers } from "./data/football-honours-2026.v1";
import { copaAmericaWinners, southAmericaFlags } from "./data/copa-america.v1";
import { bundesligaClubs, southeastAsianCapitals } from "./data/bundesliga-southeast-asia.v1";
import { asianCapitals, worldCapitals } from "./data/world-capitals.v1";
import { periodicTableElements } from "./data/periodic-table.v1";
import { europeFlags } from "./data/europe-flags.v1";
import { f1WorldChampions, frenchPrefectures } from "./data/f1-champions-french-prefectures.v1";
import { frenchDepartments } from "./data/french-departments.v1";
import { franceBorders, worldCupHostsByEdition } from "./data/france-borders-world-cup-hosts.v1";
import { editionAnswer, quizSelectionCopy } from "../quiz-edition";
import { seededRandom, shuffled } from "../random";
import type { ClubSpell, KnowledgeChallenge, QuizItem } from "../knowledge-types";
import { normalizeAnswer } from "../knowledge-types";
import type { Locale } from "../types";

type Answer = { prompt: Localized; answer: Localized; aliases?: string[] };
// Copa América already stores scoped answers. Scope other selected clues by their generated ID.
const scopeQuizAnswer = (topic: string, id: string, value: string) =>
  topic !== "copa-america-winners" && quizSelectionCopy(topic) ? editionAnswer(id, value) : value;
const row = (prompt: Localized | string, answer: Localized | string, aliases: string[] = []): Answer => ({ prompt: typeof prompt === "string" ? l(prompt,prompt,prompt,prompt) : prompt, answer: typeof answer === "string" ? l(answer,answer,answer,answer) : answer, aliases });
const country = {
  france:l("France","France","Francia","Frankreich"), spain:l("Spain","Espagne","España","Spanien"), germany:l("Germany","Allemagne","Alemania","Deutschland"), italy:l("Italy","Italie","Italia","Italien"), portugal:l("Portugal","Portugal","Portugal","Portugal"), belgium:l("Belgium","Belgique","Bélgica","Belgien"), netherlands:l("Netherlands","Pays-Bas","Países Bajos","Niederlande"), switzerland:l("Switzerland","Suisse","Suiza","Schweiz"), austria:l("Austria","Autriche","Austria","Österreich"), poland:l("Poland","Pologne","Polonia","Polen"), greece:l("Greece","Grèce","Grecia","Griechenland"), sweden:l("Sweden","Suède","Suecia","Schweden"), norway:l("Norway","Norvège","Noruega","Norwegen"), denmark:l("Denmark","Danemark","Dinamarca","Dänemark"), finland:l("Finland","Finlande","Finlandia","Finnland"), ireland:l("Ireland","Irlande","Irlanda","Irland"), iceland:l("Iceland","Islande","Islandia","Island"), hungary:l("Hungary","Hongrie","Hungría","Ungarn"), czechia:l("Czechia","Tchéquie","Chequia","Tschechien"), romania:l("Romania","Roumanie","Rumanía","Rumänien"), brazil:l("Brazil","Brésil","Brasil","Brasilien"), argentina:l("Argentina","Argentine","Argentina","Argentinien"), england:l("England","Angleterre","Inglaterra","England"), uruguay:l("Uruguay","Uruguay","Uruguay","Uruguay"), japan:l("Japan","Japon","Japón","Japan"), canada:l("Canada","Canada","Canadá","Kanada"), usa:l("United States","États-Unis","Estados Unidos","Vereinigte Staaten"), mexico:l("Mexico","Mexique","México","Mexiko"), india:l("India","Inde","India","Indien"), china:l("China","Chine","China","China"), australia:l("Australia","Australie","Australia","Australien"), southafrica:l("South Africa","Afrique du Sud","Sudáfrica","Südafrika"), southkorea:l("South Korea","Corée du Sud","Corea del Sur","Südkorea"), egypt:l("Egypt","Égypte","Egipto","Ägypten"), peru:l("Peru","Pérou","Perú","Peru"), jordan:l("Jordan","Jordanie","Jordania","Jordanien"),
};
const contents: Record<string, Answer[]> = {
  ...expandedContents,
  "countries-central-america": centralAmericanCountries,
  "french-regions-before-2016": formerFrenchRegions,
  "f1-world-champions": f1WorldChampions,
  "french-department-prefectures": frenchPrefectures,
  "countries-bordering-france": franceBorders,
  "world-cup-hosts-by-edition": worldCupHostsByEdition,
  "flags-europe": europeFlags,
  "french-departments-by-number": frenchDepartments,
  "world-capitals": worldCapitals,
  "capitals-asia": asianCapitals,
  "periodic-table-elements": periodicTableElements,
  "bundesliga-clubs-2026-27": bundesligaClubs,
  "capitals-southeast-asia": southeastAsianCapitals,
  "copa-america-winners": copaAmericaWinners,
  "flags-south-america": southAmericaFlags,
  "world-cup-top-scorers": worldCupTopScorers,
  "europa-league-winners": europaLeagueWinners,
  "premier-league-clubs-2026-27": premierLeagueClubs,
  "capitals-south-america": southAmericanCapitals,
  "capitals-africa": africaCapitals,
  "ligue-1-champions": ligue1Champions,
  // Frozen v1 decks for the award years and final venues documented in quiz-editorial.ts.
  "ballon-dor-winners": [
    row("2000", "Luís Figo", ["Figo"]),
    row("2001", "Michael Owen", ["Owen"]),
    row("2002", "Ronaldo Nazário", ["Ronaldo", "R9", "Ronaldo Luís Nazário de Lima"]),
    row("2003", "Pavel Nedvěd", ["Nedvěd"]),
    row("2004", "Andriy Shevchenko", ["Shevchenko", "Andrei Shevchenko", "Andrij Schewtschenko", "Schewtschenko"]),
    row("2005", "Ronaldinho", ["Ronaldinho Gaúcho", "Ronaldo de Assis Moreira"]),
    row("2006", "Fabio Cannavaro", ["Cannavaro"]),
    row("2007", "Kaká", ["Ricardo Izecson dos Santos Leite"]),
    row("2008 · 2013 · 2014 · 2016 · 2017", "Cristiano Ronaldo", ["Cristiano", "CR7", "Cristiano Ronaldo dos Santos Aveiro"]),
    row("2009 · 2010 · 2011 · 2012 · 2015 · 2019 · 2021 · 2023", "Lionel Messi", ["Messi", "Leo Messi", "Lionel Andrés Messi"]),
    row("2018", "Luka Modrić", ["Modrić"]),
    row("2022", "Karim Benzema", ["Benzema"]),
    row("2024", "Rodri", ["Rodrigo Hernández", "Rodrigo Hernández Cascante"]),
    row("2025", "Ousmane Dembélé", ["Dembélé"]),
    row("2026", "Harry Kane", ["Kane"]),
  ],
  "euro-winners": [
    row("1960 · Paris", l("Soviet Union", "Union soviétique", "Unión Soviética", "Sowjetunion"), ["USSR", "URSS", "UdSSR", "CCCP", "СССР"]),
    row("1964 · Madrid", country.spain),
    row(l("1968 · Rome", "1968 · Rome", "1968 · Roma", "1968 · Rom"), country.italy),
    row(l("1972 · Brussels", "1972 · Bruxelles", "1972 · Bruselas", "1972 · Brüssel"), country.germany,
      ["West Germany", "Allemagne de l’Ouest", "Allemagne fédérale", "Alemania Occidental", "Westdeutschland", "RFA", "FRG", "BRD"]),
    row(l("1976 · Belgrade", "1976 · Belgrade", "1976 · Belgrado", "1976 · Belgrad"),
      l("Czechoslovakia", "Tchécoslovaquie", "Checoslovaquia", "Tschechoslowakei")),
    row("1984 · Paris", country.france),
    row(l("1988 · Munich", "1988 · Munich", "1988 · Múnich", "1988 · München"), country.netherlands, ["Holland", "Hollande", "Holanda"]),
    row(l("1992 · Gothenburg", "1992 · Göteborg", "1992 · Gotemburgo", "1992 · Göteborg"), country.denmark),
    row(l("2004 · Lisbon", "2004 · Lisbonne", "2004 · Lisboa", "2004 · Lissabon"), country.greece),
    row("2016 · Saint-Denis", country.portugal),
  ],
  // Frozen Ligue 1 clubs v1. See docs/LIGUE-1-QUIZ.fr.md for the sources.
  "ligue-1-clubs": [
    row("Zinédine Zidane · 1992–1996", "Girondins de Bordeaux", ["Bordeaux", "FC Girondins de Bordeaux"]),
    row("Thierry Henry · 1994–1999", "AS Monaco", ["Monaco", "AS Monaco FC"]),
    row("David Beckham · 2013", "Paris Saint-Germain", ["PSG", "Paris SG", "Paris Saint Germain"]),
    row("Kim Källström · 2004–2006", "Stade Rennais", ["Rennes", "Stade Rennais FC"]),
    row("Kim Källström · 2006–2012", "Olympique Lyonnais", ["Lyon", "OL"]),
    row("Mathieu Bodmer · 2003–2007", "Lille OSC", ["Lille", "LOSC"]),
    row("Mathieu Bodmer · 09/2013–01/2017", "OGC Nice", ["Nice"]),
    row(l("Mathieu Bodmer · loan in 2013", "Mathieu Bodmer · prêt en 2013", "Mathieu Bodmer · cesión en 2013", "Mathieu Bodmer · Leihe 2013"),
      "AS Saint-Étienne", ["Saint-Étienne", "St Etienne", "ASSE"]),
    row("Alou Diarra · 2011–2012", "Olympique de Marseille", ["Marseille", "OM"]),
    row("Alou Diarra · 2005–2006", "RC Lens", ["Lens", "Racing Club de Lens"]),
  ],
  "europe-capitals": [
    row(country.france,"Paris"),row(country.spain,l("Madrid","Madrid","Madrid","Madrid")),row(country.germany,l("Berlin","Berlin","Berlín","Berlin")),row(country.italy,l("Rome","Rome","Roma","Rom")),row(country.portugal,l("Lisbon","Lisbonne","Lisboa","Lissabon")),row(country.belgium,l("Brussels","Bruxelles","Bruselas","Brüssel")),row(country.netherlands,"Amsterdam"),row(country.switzerland,l("Bern","Berne","Berna","Bern")),row(country.austria,l("Vienna","Vienne","Viena","Wien")),row(country.poland,l("Warsaw","Varsovie","Varsovia","Warschau")),row(country.greece,l("Athens","Athènes","Atenas","Athen")),row(country.sweden,l("Stockholm","Stockholm","Estocolmo","Stockholm")),row(country.norway,"Oslo"),row(country.denmark,l("Copenhagen","Copenhague","Copenhague","Kopenhagen")),row(country.finland,"Helsinki"),row(country.ireland,l("Dublin","Dublin","Dublín","Dublin")),row(country.iceland,l("Reykjavík","Reykjavik","Reikiavik","Reykjavík"),["Reykjavik","Reykjavik"]),row(country.hungary,"Budapest"),row(country.czechia,l("Prague","Prague","Praga","Prag")),row(country.romania,l("Bucharest","Bucarest","Bucarest","Bukarest")),
  ],
  flags: [row("🇫🇷",country.france),row("🇯🇵",country.japan),row("🇧🇷",country.brazil),row("🇨🇦",country.canada),row("🇮🇹",country.italy),row("🇩🇪",country.germany),row("🇦🇷",country.argentina),row("🇺🇸",country.usa,["USA","US","United States of America","États-Unis d’Amérique","EEUU","Vereinigte Staaten von Amerika"]),row("🇲🇽",country.mexico),row("🇮🇳",country.india),row("🇨🇳",country.china),row("🇦🇺",country.australia),row("🇿🇦",country.southafrica),row("🇰🇷",country.southkorea,["Republic of Korea","République de Corée","República de Corea","Republik Korea"]),row("🇨🇭",country.switzerland)],
  planets: [
    row("1",l("Mercury","Mercure","Mercurio","Merkur")),row("2",l("Venus","Vénus","Venus","Venus")),row("3",l("Earth","Terre","Tierra","Erde")),row("4",l("Mars","Mars","Marte","Mars")),row("5",l("Jupiter","Jupiter","Júpiter","Jupiter")),row("6",l("Saturn","Saturne","Saturno","Saturn")),row("7",l("Uranus","Uranus","Urano","Uranus")),row("8",l("Neptune","Neptune","Neptuno","Neptun")),
  ],
  elements: [
    row("H",l("Hydrogen","Hydrogène","Hidrógeno","Wasserstoff")),row("He",l("Helium","Hélium","Helio","Helium")),row("Li",l("Lithium","Lithium","Litio","Lithium")),row("C",l("Carbon","Carbone","Carbono","Kohlenstoff")),row("N",l("Nitrogen","Azote","Nitrógeno","Stickstoff")),row("O",l("Oxygen","Oxygène","Oxígeno","Sauerstoff")),row("F",l("Fluorine","Fluor","Flúor","Fluor")),row("Ne",l("Neon","Néon","Neón","Neon")),row("Na",l("Sodium","Sodium","Sodio","Natrium")),row("Mg",l("Magnesium","Magnésium","Magnesio","Magnesium")),row("Al",l("Aluminium","Aluminium","Aluminio","Aluminium"),["Aluminum"]),row("Si",l("Silicon","Silicium","Silicio","Silizium")),row("P",l("Phosphorus","Phosphore","Fósforo","Phosphor")),row("S",l("Sulfur","Soufre","Azufre","Schwefel"),["Sulphur"]),row("Cl",l("Chlorine","Chlore","Cloro","Chlor")),row("K",l("Potassium","Potassium","Potasio","Kalium")),row("Ca",l("Calcium","Calcium","Calcio","Kalzium"),["Calcium"]),row("Fe",l("Iron","Fer","Hierro","Eisen")),row("Cu",l("Copper","Cuivre","Cobre","Kupfer")),row("Zn",l("Zinc","Zinc","Zinc","Zink")),
  ],
  "world-cup": [row("1",country.brazil),row("2",country.germany,["West Germany","Allemagne de l’Ouest","RFA","Alemania Occidental","RFA","Westdeutschland","BRD"]),row("3",country.italy),row("4",country.argentina),row("5",country.france),row("6",country.uruguay),row("7",country.england),row("8",country.spain)],
  landmarks: [
    row(l("Eiffel Tower","Tour Eiffel","Torre Eiffel","Eiffelturm"),country.france),row(l("Colosseum","Colisée","Coliseo","Kolosseum"),country.italy),row("Machu Picchu",country.peru),row("Taj Mahal",country.india),row(l("Pyramids of Giza","Pyramides de Gizeh","Pirámides de Guiza","Pyramiden von Gizeh"),country.egypt),row(l("Statue of Liberty","Statue de la Liberté","Estatua de la Libertad","Freiheitsstatue"),country.usa,["USA","US","United States of America","EEUU"]),row(l("Acropolis of Athens","Acropole d’Athènes","Acrópolis de Atenas","Akropolis von Athen"),country.greece),row(l("Petra","Pétra","Petra","Petra"),country.jordan),row("Chichén Itzá",country.mexico),row(l("Great Wall","Grande Muraille","Gran Muralla","Chinesische Mauer"),country.china),row(l("Sydney Opera House","Opéra de Sydney","Ópera de Sídney","Opernhaus Sydney"),country.australia),row(l("Christ the Redeemer, Rio","Christ Rédempteur, Rio","Cristo Redentor, Río","Christusstatue, Rio"),country.brazil),
  ],
  authors: [
    row(l("Don Quixote","Don Quichotte","Don Quijote de la Mancha","Don Quijote"),"Miguel de Cervantes",["Cervantes","Miguel de Cervantes Saavedra"]),row(l("The Little Prince","Le Petit Prince","El principito","Der kleine Prinz"),"Antoine de Saint-Exupéry",["Saint-Exupéry","Saint Exupery","de Saint-Exupéry"]),row(l("The Hobbit","Le Hobbit","El hobbit","Der Hobbit"),"J. R. R. Tolkien",["Tolkien","John Ronald Reuel Tolkien"]),row("Frankenstein","Mary Shelley",["Shelley","Mary Wollstonecraft Shelley"]),row(l("Pride and Prejudice","Orgueil et Préjugés","Orgullo y prejuicio","Stolz und Vorurteil"),"Jane Austen",["Austen"]),row("1984","George Orwell",["Orwell","Eric Arthur Blair"]),row(l("The Adventures of Sherlock Holmes","Les Aventures de Sherlock Holmes","Las aventuras de Sherlock Holmes","Die Abenteuer des Sherlock Holmes"),"Arthur Conan Doyle",["Conan Doyle","Doyle","Sir Arthur Conan Doyle"]),row(l("Les Misérables","Les Misérables","Los miserables","Die Elenden"),"Victor Hugo",["Hugo"]),row(l("The Divine Comedy","La Divine Comédie","La divina comedia","Die Göttliche Komödie"),"Dante Alighieri",["Dante","Alighieri"]),row(l("The Odyssey","L’Odyssée","La Odisea","Odyssee"),l("Homer","Homère","Homero","Homer")),row(l("Journey to the Centre of the Earth","Voyage au centre de la Terre","Viaje al centro de la Tierra","Reise zum Mittelpunkt der Erde"),"Jules Verne",["Verne"]),row("Harry Potter","J. K. Rowling",["Rowling","Joanne Rowling","Joanne Kathleen Rowling"]),
  ],
  "greek-gods": [
    row(l("Thunder and the sky","Tonnerre et ciel","Trueno y cielo","Donner und Himmel"),"Zeus"),row(l("Queen of the gods, marriage","Reine des dieux, mariage","Reina de los dioses, matrimonio","Götterkönigin, Ehe"),l("Hera","Héra","Hera","Hera")),row(l("Sea and earthquakes","Mer et séismes","Mar y terremotos","Meer und Erdbeben"),l("Poseidon","Poséidon","Poseidón","Poseidon")),row(l("Ruler of the underworld","Souverain des Enfers","Soberano del inframundo","Herrscher der Unterwelt"),l("Hades","Hadès","Hades","Hades")),row(l("Wisdom and strategy","Sagesse et stratégie","Sabiduría y estrategia","Weisheit und Strategie"),l("Athena","Athéna","Atenea","Athene"),["Athena"]),row(l("Love and beauty","Amour et beauté","Amor y belleza","Liebe und Schönheit"),l("Aphrodite","Aphrodite","Afrodita","Aphrodite")),row(l("Music, prophecy, archery","Musique, divination, tir à l’arc","Música, profecía, tiro con arco","Musik, Weissagung, Bogenschießen"),l("Apollo","Apollon","Apolo","Apollon"),["Apoll"]),row(l("Hunting and the wild, Apollo’s twin","Chasse et nature sauvage, jumelle d’Apollon","Caza y naturaleza, gemela de Apolo","Jagd und Wildnis, Apollons Zwillingsschwester"),l("Artemis","Artémis","Artemisa","Artemis")),row(l("War, son of Zeus and Hera","Guerre, fils de Zeus et Héra","Guerra, hijo de Zeus y Hera","Krieg, Sohn von Zeus und Hera"),l("Ares","Arès","Ares","Ares")),row(l("Messenger of the gods","Messager des dieux","Mensajero de los dioses","Götterbote"),l("Hermes","Hermès","Hermes","Hermes")),row(l("Forge and metalworking","Forge et métallurgie","Forja y metalurgia","Schmiede und Metallkunst"),l("Hephaestus","Héphaïstos","Hefesto","Hephaistos"),["Hephaistos","Hephaestos"]),row(l("Wine and theatre","Vin et théâtre","Vino y teatro","Wein und Theater"),l("Dionysus","Dionysos","Dioniso","Dionysos")),
  ],
};

export type FootballEntry = { id: string; name: string; aliases: string[]; clubs: ClubSpell[]; sources: string[] };
const spells = (...values: [string, string, boolean?][]): ClubSpell[] => values.map(([club, years, loan]) => ({ club, years, ...(loan ? { loan } : {}) }));
// Retired players keep this editorial deck stable. Youth/reserve teams are deliberately omitted.
export const footballPlayers: FootballEntry[] = [
  { id:"zidane", name:"Zinédine Zidane", aliases:["Zidane","Zinedine Zidane","Zizou"], clubs:spells(["AS Cannes","1989–1992"],["Girondins de Bordeaux","1992–1996"],["Juventus","1996–2001"],["Real Madrid","2001–2006"]), sources:["https://www.fff.fr/equipe-nationale/joueur/9772-zidane-zinedine/fiche.html"] },
  { id:"henry", name:"Thierry Henry", aliases:["Henry"], clubs:spells(["AS Monaco","1994–1999"],["Juventus","1999"],["Arsenal","1999–2007"],["FC Barcelona","2007–2010"],["New York Red Bulls","2010–2011"],["Arsenal","2012",true],["New York Red Bulls","2012–2014"]), sources:["https://players.fcbarcelona.com/en/player/386-henry-thierry-daniel-henry"] },
  { id:"figo", name:"Luís Figo", aliases:["Figo","Luis Filipe Madeira Caeiro Figo"], clubs:spells(["Sporting CP","1989–1995"],["FC Barcelona","1995–2000"],["Real Madrid","2000–2005"],["Inter Milan","2005–2009"]), sources:["https://www.uefa.com/news/0254-0e79d01a0655-22713ebe4871-1000--luis-figo/"] },
  { id:"kaka", name:"Kaká", aliases:["Ricardo Kaka","Ricardo Izecson dos Santos Leite"], clubs:spells(["São Paulo","2001–2003"],["AC Milan","2003–2009"],["Real Madrid","2009–2013"],["AC Milan","2013–2014"],["São Paulo","2014",true],["Orlando City","2015–2017"]), sources:["https://www.acmilan.com/en/hall-of-fame/inductees/ricardo-kaka"] },
  { id:"robben", name:"Arjen Robben", aliases:["Robben"], clubs:spells(["FC Groningen","2000–2002"],["PSV Eindhoven","2002–2004"],["Chelsea","2004–2007"],["Real Madrid","2007–2009"],["Bayern München","2009–2019"],["FC Groningen","2020–2021"]), sources:["https://eredivisie.nl/nieuws/arjen-robben-zet-punt-achter-imposante-carriere/"] },
  { id:"gerrard", name:"Steven Gerrard", aliases:["Gerrard","Stevie G"], clubs:spells(["Liverpool","1998–2015"],["LA Galaxy","2015–2016"]), sources:["https://www.liverpoolfc.com/news/announcements/244281-i-fulfilled-my-childhood-dream-stevie-s-statement-in-full"] },
  { id:"beckham", name:"David Beckham", aliases:["Beckham","Becks"], clubs:spells(["Manchester United","1992–1995"],["Preston North End","1995",true],["Manchester United","1995–2003"],["Real Madrid","2003–2007"],["LA Galaxy","2007–2008"],["AC Milan","2009",true],["LA Galaxy","2009"],["AC Milan","2010",true],["LA Galaxy","2010–2012"],["Paris Saint-Germain","2013"]), sources:["https://www.lagalaxy.com/players/david-beckham/","https://www.lagalaxy.com/news/former-la-galaxy-midfielder-david-beckham-joins-paris-st-germain"] },
  { id:"ronaldinho", name:"Ronaldinho", aliases:["Ronaldinho Gaúcho","Ronaldo de Assis Moreira"], clubs:spells(["Grêmio","1998–2001"],["Paris Saint-Germain","2001–2003"],["FC Barcelona","2003–2008"],["AC Milan","2008–2011"],["Flamengo","2011–2012"],["Atlético Mineiro","2012–2014"],["Querétaro","2014–2015"],["Fluminense","2015"]), sources:["https://players.fcbarcelona.com/en/player/763-ronaldinho-ronaldo-assis-moreira"] },
  { id:"iniesta", name:"Andrés Iniesta", aliases:["Iniesta","Andres Iniesta Lujan"], clubs:spells(["FC Barcelona","2002–2018"],["Vissel Kobe","2018–2023"],["Emirates Club","2023–2024"]), sources:["https://www.fcbarcelona.com/en/football/barca-legends/players/4231989/iniesta"] },
  { id:"xavi", name:"Xavi Hernández", aliases:["Xavi","Xavier Hernández","Xavier Hernandez Creus"], clubs:spells(["FC Barcelona","1998–2015"],["Al Sadd","2015–2019"]), sources:["https://www.fcbarcelona.com/en/football/barca-legends/players/4231987/xavi"] },
  { id:"thuram", name:"Lilian Thuram", aliases:["Thuram","Ruddy Lilian Thuram Ulien"], clubs:spells(["AS Monaco","1991–1996"],["Parma","1996–2001"],["Juventus","2001–2006"],["FC Barcelona","2006–2008"]), sources:["https://players.fcbarcelona.com/en/player/874-thuram-ruddy-lilian-thuram-ulien"] },
  { id:"villa", name:"David Villa", aliases:["Villa","David Villa Sánchez","El Guaje"], clubs:spells(["Sporting de Gijón","2000–2003"],["Real Zaragoza","2003–2005"],["Valencia","2005–2010"],["FC Barcelona","2010–2013"],["Atlético de Madrid","2013–2014"],["Melbourne City","2014",true],["New York City FC","2015–2018"],["Vissel Kobe","2019"]), sources:["https://www.fcbarcelona.com/en/news/925417/villa-to-join-iniesta-at-vissel-kobe"] },
  { id:"ronaldo", name:"Ronaldo Nazário", aliases:["Ronaldo","Ronaldo Luís Nazário de Lima","Ronaldo Nazario de Lima","R9","O Fenômeno"], clubs:spells(["Cruzeiro","1993–1994"],["PSV Eindhoven","1994–1996"],["FC Barcelona","1996–1997"],["Inter Milan","1997–2002"],["Real Madrid","2002–2007"],["AC Milan","2007–2008"],["Corinthians","2009–2011"]), sources:["https://www.realmadrid.com/en-US/the-club/history/football-legends/ronaldo-luis-nazario-de-lima"] },
  { id:"raul", name:"Raúl González", aliases:["Raúl","Raul Gonzalez Blanco"], clubs:spells(["Real Madrid","1994–2010"],["Schalke 04","2010–2012"],["Al Sadd","2012–2014"],["New York Cosmos","2015"]), sources:["https://www.nasl.com/news/2015/10/15/spanish-legend-ral-to-retire-at-end-of-nasl-season"] },
  { id:"schweinsteiger", name:"Bastian Schweinsteiger", aliases:["Schweinsteiger","Schweini"], clubs:spells(["Bayern München","2002–2015"],["Manchester United","2015–2017"],["Chicago Fire","2017–2019"]), sources:["https://www.chicagofirefc.com/news/chicago-fire-defender-bastian-schweinsteiger-retires-professional-soccer"] },
  { id:"bergkamp", name:"Dennis Bergkamp", aliases:["Bergkamp","Dennis Nicolaas Maria Bergkamp"], clubs:spells(["Ajax","1986–1993"],["Inter Milan","1993–1995"],["Arsenal","1995–2006"]), sources:["https://www.arsenal.com/news/arsenal-to-unveil-dennis-bergkamp-statue-adnBC9T8DE92","https://www.uefa.com/uefaeuropaleague/news/0234-0e95ca6fa5f4-72ff2863d1e8-1000--bergkamp-recalls-his-european-glories-with-ajax-and-inter/"] },
  { id:"van-persie", name:"Robin van Persie", aliases:["Van Persie","Persie","RVP"], clubs:spells(["Feyenoord","2001–2004"],["Arsenal","2004–2012"],["Manchester United","2012–2015"],["Fenerbahçe","2015–2018"],["Feyenoord","2018–2019"]), sources:["https://eredivisie.com/news/ex-man-utd-and-arsenal-forward-van-persie-retires-after-final-feyenoord-game/"] },
  { id:"klose", name:"Miroslav Klose", aliases:["Klose","Miroslav Josef Klose"], clubs:spells(["FC 08 Homburg","1998–1999"],["1. FC Kaiserslautern","2000–2004"],["Werder Bremen","2004–2007"],["Bayern München","2007–2011"],["Lazio","2011–2016"]), sources:["https://www.fussballmuseum.de/en/museum/hall-of-fame/members/the-lord/miroslav-klose","https://www.bundesliga.com/en/bundesliga/news/miroslav-klose-germany-fifa-world-cup-legend-bayern-munich-lazio-werder-bremen-17848"] },
  { id:"rooney", name:"Wayne Rooney", aliases:["Rooney","Wayne Mark Rooney"], clubs:spells(["Everton","2002–2004"],["Manchester United","2004–2017"],["Everton","2017–2018"],["D.C. United","2018–2019"],["Derby County","2020–2021"]), sources:["https://www.mlssoccer.com/news/ex-dc-united-star-wayne-rooney-ends-playing-career-becomes-derby-county-manager"] },
  { id:"lampard", name:"Frank Lampard", aliases:["Lampard","Frank James Lampard"], clubs:spells(["Swansea City","1995–1996",true],["West Ham United","1996–2001"],["Chelsea","2001–2014"],["Manchester City","2014–2015"],["New York City FC","2015–2016"]), sources:["https://www.newyorkcityfc.com/news/frank-lampard-retires-soccer","https://www.dcfc.co.uk/news/2018/06/introducing-frank-lampard","https://www.swanseacity.com/news/day-lampard-makes-swans-debut"] },
];

export function generateKnowledge(game: "quiz" | "football", locale: Locale, date: string, seed: string, category = "all", previous?: KnowledgeChallenge): KnowledgeChallenge {
  const random = seededRandom(`knowledge-v1:${game}:${seed}`), base = { id:`practice:${game}:${seed}:${locale}`, date, locale, mode:"practice" as const };
  if (game === "football") {
    const deck=footballPlayers.filter(p=>previous?.kind !== "football" || p.name !== previous.answer);
    const p = deck[Math.floor(random() * deck.length)];
    return { ...base, kind:game, answer:p.name, aliases:p.aliases, clubs:p.clubs, sources:p.sources, attempts:6, cohortKey:"football:retired-v1" };
  }
  const topic = category === "all" ? shuffled(quizTopics.filter(t=>previous?.kind !== "quiz" || t.id !== previous.topic), random)[0] : quizTopic(category);
  if (!topic) throw new Error("invalid");
  if (topic.format === "map") {
    const items = shuffled(mapCountries, random).map((r, i) => ({ id: String(i), prompt: r.name[locale], answer: r.region, aliases: [r.region] }));
    return { ...base, kind: game, topic: topic.id, title: topic.title[locale], seconds: topic.seconds, items, format: "map", mapId: "europe-v1", cohortKey: `quiz:${topic.id}:v1:${locale}` };
  }
  const rows = contents[topic.id];
  const deck = topic.id === "flags-south-america" || topic.id === "flags-europe" ? shuffled(rows, random) : rows;
  const items: QuizItem[] = deck.map((row, index) => {
    const id = String(index);
    const aliases = [...Object.values(row.answer), ...(row.aliases ?? [])];
    return {
      id, prompt: row.prompt[locale],
      answer: scopeQuizAnswer(topic.id, id, row.answer[locale]),
      aliases: aliases.map(alias => scopeQuizAnswer(topic.id, id, alias)),
    };
  });
  return { ...base, kind:game, topic:topic.id, title:topic.title[locale], seconds:topic.seconds, items, cohortKey:`quiz:${topic.id}:v1:${locale}` };
}

export function validateKnowledgeContent() {
  if(new Set(quizTopics.map(t=>t.id)).size!==quizTopics.length||Object.keys(contents).some(id=>!quizTopic(id)))throw new Error("Invalid quiz catalogue");
  for(const locale of ["en","fr","es","de"] as const)if(new Set(quizTopics.map(t=>t.slug[locale])).size!==quizTopics.length||quizTopics.some(t=>!/^[-a-z0-9]+$/.test(t.slug[locale])||!t.title[locale]||!t.description[locale]||t.scope&&!t.scope[locale]))throw new Error("Invalid translated quiz metadata");
  for (const topic of quizTopics) {
    if (topic.format === "map") {
      if (mapCountries.length !== topic.count || new Set(mapCountries.map(r=>r.region)).size !== topic.count || mapCountries.some(r=>!["en","fr","es","de"].every(l=>!!r.name[l as Locale]))) throw Error("Invalid map content");
      continue;
    }
    const rows = contents[topic.id];
    if (!rows || rows.length !== topic.count) throw new Error(`Invalid quiz size: ${topic.id}`);
    for (const locale of ["en","fr","es","de"] as const) {
      if (!topic.title[locale] || !topic.description[locale] || rows.some(r => !r.answer[locale] || !r.prompt[locale])) throw new Error(`Missing quiz translation: ${topic.id}/${locale}`);
    }
    const seen=new Map<string,number>();
    rows.forEach((r,index)=>{
      for (const alias of [...Object.values(r.answer),...(r.aliases??[])]) {
        const key=normalizeAnswer(scopeQuizAnswer(topic.id, String(index), alias)), prior=seen.get(key);
        if (!normalizeAnswer(alias) || prior!==undefined && prior!==index) throw new Error(`Ambiguous quiz answer: ${topic.id}`);
        seen.set(key,index);
      }
    });
  }
  for(const deck of [footballPlayers,footballDailyPlayersV1]) {
    if (new Set(deck.map(p=>p.id)).size !== deck.length || deck.some(p=>!p.name || !p.aliases.length || p.clubs.length<2 || !p.sources.length || p.sources.some(s=>!s.startsWith("https://")) || p.clubs.some(c=>!c.club || !/^\d{4}(?:–\d{4})?$/.test(c.years)))) throw new Error("Invalid football deck");
  }
  if(footballDailyPlayersV1.some(p=>footballPlayers.some(q=>q.id===p.id)))throw new Error("Daily football must use its own harder selection");
}
