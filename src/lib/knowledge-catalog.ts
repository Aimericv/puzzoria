import type { Locale } from "./types";
import { expandedQuizTopics } from "./quiz-expansion";
import { europeMapTopic } from "./map-quiz-catalog";
export type Localized = Record<Locale, string>;
export const languages = (en: string, fr: string, es: string, de: string): Localized => ({ en, fr, es, de });
export type QuizTopic = { id: string; format?: "map"; slug: Localized; title: Localized; description: Localized; scope?: Localized; emoji: string; count: number; seconds: number; category: Localized };
const geography = languages("Geography", "Géographie", "Geografía", "Erdkunde"), science = languages("Science", "Sciences", "Ciencias", "Wissenschaft");
export const quizTopics: QuizTopic[] = [
  {
    id: "bundesliga-clubs-2026-27",
    slug: languages("bundesliga-clubs-2026-27-quiz", "quiz-clubs-bundesliga-2026-2027", "quiz-clubes-bundesliga-2026-2027", "bundesliga-vereine-2026-27-quiz"),
    title: languages("Bundesliga 2026/27 quiz: all 18 clubs", "Quiz Bundesliga 2026–2027 : les 18 clubs", "Quiz Bundesliga 2026-2027: los 18 clubes", "Bundesliga-Quiz 2026/27: Alle 18 Vereine"),
    description: languages(
      "Name the 18 Bundesliga clubs of 2026/27 from the town and home stadium. You have three minutes, with common club names and abbreviations accepted.",
      "Retrouve les 18 clubs de Bundesliga 2026–2027 grâce à leur ville et leur stade. Trois minutes pour jouer, avec les noms courts et sigles courants acceptés.",
      "Identifica los 18 clubes de la Bundesliga 2026-2027 por su ciudad y estadio. Tienes tres minutos y se aceptan nombres cortos y siglas habituales.",
      "Errate die 18 Bundesliga-Vereine 2026/27 anhand von Ort und Heimstadion. Du hast drei Minuten. Gängige Kurznamen und Vereinsabkürzungen zählen.",
    ),
    scope: languages(
      "The 18 clubs in Germany’s first division for 2026/27. The location is the town where the season’s home ground is based.",
      "Les 18 clubs de première division allemande en 2026–2027. La ville indiquée est celle du stade où le club joue à domicile cette saison.",
      "Los 18 clubes de la primera división alemana en 2026-2027. La localidad de la pista corresponde al estadio donde juegan en casa esa temporada.",
      "Die 18 Vereine der höchsten deutschen Spielklasse 2026/27. Der Ortsname bezeichnet den Standort des Heimstadions dieser Saison.",
    ),
    emoji: "🏟️", count: 18, seconds: 180, category: languages("Football", "Football", "Fútbol", "Fußball"),
  },
  {
    id: "capitals-southeast-asia",
    slug: languages("southeast-asian-capitals-quiz", "quiz-capitales-asie-du-sud-est", "quiz-capitales-sudeste-asiatico", "hauptstaedte-suedostasiens-quiz"),
    title: languages("Southeast Asian capitals quiz: all 11 countries", "Quiz des 11 capitales d’Asie du Sud-Est", "Quiz de las 11 capitales del Sudeste Asiático", "Hauptstädte Südostasiens: Quiz zu allen 11 Ländern"),
    description: languages(
      "Find all 11 capitals of Southeast Asia in 90 seconds, from Myanmar to Timor-Leste. Type the cities in any order and review your misses.",
      "Retrouve les 11 capitales d’Asie du Sud-Est en 90 secondes, du Myanmar au Timor oriental. Réponds dans l’ordre que tu veux, puis révise les villes manquées.",
      "Encuentra las 11 capitales del Sudeste Asiático en 90 segundos, de Myanmar a Timor Oriental. Responde en cualquier orden y revisa tus fallos.",
      "Finde in 90 Sekunden alle elf Hauptstädte Südostasiens, von Myanmar bis Osttimor. Antworte in beliebiger Reihenfolge und prüfe fehlende Städte.",
    ),
    scope: languages(
      "The national capitals of all 11 UN member states in the M49 Southeast Asian region. Indonesia follows the December 2026 reference date.",
      "Les capitales nationales des 11 États membres de l’ONU d’Asie du Sud-Est selon la classification M49. Pour l’Indonésie, la date de référence est décembre 2026.",
      "Las capitales nacionales de los 11 Estados miembros de la ONU del Sudeste Asiático según M49. Para Indonesia se usa diciembre de 2026 como referencia.",
      "Die nationalen Hauptstädte aller elf UN-Mitgliedstaaten der M49-Region Südostasien. Für Indonesien gilt der Stand von Dezember 2026.",
    ),
    emoji: "🌏", count: 11, seconds: 90, category: geography,
  },
  {
    id: "copa-america-winners",
    slug: languages("copa-america-winners-by-year-quiz", "quiz-vainqueurs-copa-america", "quiz-campeones-copa-america", "copa-america-sieger-quiz"),
    title: languages("Copa América winners by year: 48-edition quiz", "Quiz Copa América : les 48 vainqueurs par édition", "Quiz Copa América: campeones de las 48 ediciones", "Copa América: Sieger aller 48 Ausgaben im Quiz"),
    description: languages(
      "Name the champion of each men’s Copa América from 1916 to 2024. The year and host are your clues. The two tournaments held in 1959 each get their own question.",
      "Retrouve le champion de chaque Copa América masculine de 1916 à 2024. Aide-toi de l’année et du pays hôte. Les deux tournois de 1959 ont chacun leur ligne.",
      "Adivina el campeón de cada Copa América masculina entre 1916 y 2024. Usa el año y la sede como pistas. En 1959 se disputaron dos torneos distintos.",
      "Errate den Sieger jeder Copa América der Männer von 1916 bis 2024 anhand von Jahr und Gastgeber. Die beiden Turniere von 1959 sind getrennte Fragen.",
    ),
    scope: languages(
      "All 48 men’s editions counted by CONMEBOL, including the South American Championship before 1975. Each edition counts for one point.",
      "Les 48 éditions masculines reconnues par la CONMEBOL, dont le Championnat sud-américain avant 1975. Chaque édition vaut un point.",
      "Las 48 ediciones masculinas reconocidas por la CONMEBOL, incluido el Campeonato Sudamericano anterior a 1975. Cada edición vale un punto.",
      "Alle 48 von der CONMEBOL anerkannten Ausgaben der Männer, einschließlich der Südamerikameisterschaft vor 1975. Jede Ausgabe zählt einen Punkt.",
    ),
    emoji: "🏆", count: 48, seconds: 480, category: languages("Football", "Football", "Fútbol", "Fußball"),
  },
  {
    id: "flags-south-america",
    slug: languages("south-american-flags-quiz", "quiz-drapeaux-amerique-du-sud", "quiz-banderas-america-del-sur", "flaggen-suedamerikas-quiz"),
    title: languages("South American flags quiz: all 12 countries", "Quiz des 12 drapeaux d’Amérique du Sud", "Quiz de las 12 banderas de América del Sur", "Flaggen Südamerikas: Quiz zu allen 12 Ländern"),
    description: languages(
      "Identify the flags of all 12 South American countries in 90 seconds. Then compare similar designs and learn which details set them apart.",
      "Reconnais les drapeaux des 12 pays d’Amérique du Sud en 90 secondes. La correction explique les détails qui distinguent les drapeaux proches.",
      "Identifica las banderas de los 12 países de América del Sur en 90 segundos. Al terminar, compara las parecidas y aprende a distinguirlas.",
      "Erkenne die Flaggen aller 12 Länder Südamerikas in 90 Sekunden. Die Auflösung erklärt, woran du ähnliche Flaggen unterscheiden kannst.",
    ),
    scope: languages(
      "One flag for each of the 12 sovereign states in South America. The flags change order each time you play.",
      "Un drapeau par État souverain d’Amérique du Sud. Les drapeaux changent d’ordre à chaque partie.",
      "Una bandera por cada Estado soberano de América del Sur. El orden de las banderas cambia en cada partida.",
      "Eine Flagge pro souveränem Staat in Südamerika. In jeder Runde erscheinen die Flaggen in neuer Reihenfolge.",
    ),
    emoji: "🚩", count: 12, seconds: 90, category: geography,
  },
  {
    id: "world-cup-top-scorers",
    slug: languages("world-cup-top-scorers-quiz", "quiz-meilleurs-buteurs-coupe-du-monde", "quiz-maximos-goleadores-mundial", "wm-rekordtorschuetzen-quiz"),
    title: languages("World Cup top scorers quiz: 17 players", "Quiz Coupe du monde : les 17 meilleurs buteurs", "Quiz del Mundial: los 17 máximos goleadores", "WM-Quiz: Die 17 besten Torschützen"),
    description: languages(
      "Name the 17 players who scored 10 or more goals in the men's FIFA World Cup through 2026. Use their national team, goal tally and first scoring edition.",
      "Retrouve les 17 joueurs à 10 buts ou plus en Coupe du monde masculine jusqu’en 2026. Indices : sélection, total et année du premier but.",
      "Adivina los 17 jugadores con 10 o más goles en el Mundial masculino hasta 2026. Pistas: selección, goles y edición de su primer gol.",
      "Errate die 17 Spieler mit mindestens zehn Toren bei der Männer-WM bis 2026. Hinweise: Nationalteam, Torzahl und Jahr des ersten WM-Tors.",
    ),
    scope: languages(
      "Men’s World Cup final tournaments from 1930 to 2026. The clue gives the national team at the player’s first World Cup goal, their career total at the finals and the year of that first goal.",
      "Phases finales de la Coupe du monde masculine de 1930 à 2026. Chaque indice donne la sélection au premier but, le total en phase finale et l’année du premier but.",
      "Fases finales del Mundial masculino de 1930 a 2026. Cada pista indica la selección en el primer gol, el total de goles en fases finales y el año de ese primer gol.",
      "Endrunden der Männer-WM von 1930 bis 2026. Jeder Hinweis nennt das Nationalteam beim ersten Tor, die Gesamtzahl der Endrundentore und das Jahr des ersten WM-Tors.",
    ),
    emoji: "⚽", count: 17, seconds: 180, category: languages("Football", "Football", "Fútbol", "Fußball"),
  },
  {
    id: "europa-league-winners",
    slug: languages("europa-league-winners-quiz", "quiz-vainqueurs-europa-league", "quiz-campeones-europa-league", "europa-league-sieger-quiz"),
    title: languages("Europa League winners quiz: all 31 clubs", "Quiz Ligue Europa : les 31 clubs vainqueurs", "Quiz Europa League: los 31 clubes campeones", "Europa-League-Quiz: Alle 31 Siegervereine"),
    description: languages(
      "Name the 31 clubs that won the Europa League or the UEFA Cup through 2026. You have four minutes, with first title year and trophy count as clues.",
      "Retrouve les 31 clubs vainqueurs de la Ligue Europa ou de la Coupe UEFA jusqu’en 2026. Année du premier sacre et nombre de titres en indices.",
      "Encuentra los 31 clubes campeones de la Europa League o Copa de la UEFA hasta 2026. Ayúdate del año del primer título y del total de trofeos.",
      "Errate alle 31 Sieger des UEFA-Pokals und der Europa League bis 2026. Du hast vier Minuten. Erstes Titeljahr und Anzahl der Titel helfen dir.",
    ),
    scope: languages(
      "UEFA Cup and UEFA Europa League finals played from 1972 to 2026. Each club appears once, with the year of its first win and its total titles.",
      "Finales de la Coupe UEFA et de la Ligue Europa jouées de 1972 à 2026. Un club par ligne, avec l’année de son premier sacre et son nombre de titres.",
      "Finales de la Copa de la UEFA y la Europa League disputadas de 1972 a 2026. Un club por fila, con el año del primer título y el total de trofeos.",
      "Endspiele im UEFA-Pokal und in der Europa League von 1972 bis 2026. Jeder Verein steht einmal in der Liste, mit erstem Titeljahr und Anzahl der Titel.",
    ),
    emoji: "🏆", count: 31, seconds: 240, category: languages("Football", "Football", "Fútbol", "Fußball"),
  },
  {
    id: "premier-league-clubs-2026-27",
    slug: languages("premier-league-clubs-2026-27-quiz", "quiz-clubs-premier-league-2026-2027", "quiz-clubes-premier-league-2026-2027", "premier-league-vereine-2026-27-quiz"),
    title: languages("Premier League 2026/27 quiz: all 20 clubs", "Quiz Premier League 2026–2027 : les 20 clubs", "Quiz Premier League 2026-2027: los 20 clubes", "Premier League 2026/27: Quiz zu allen 20 Vereinen"),
    description: languages(
      "Can you name the 20 Premier League clubs of 2026/27 from their city and home stadium? Enter the clubs in any order in three minutes.",
      "Retrouve les 20 clubs de Premier League 2026–2027 grâce à leur ville et leur stade. Saisis les clubs dans l’ordre que tu veux en trois minutes.",
      "Encuentra los 20 clubes de la Premier League 2026-2027 a partir de su ciudad y estadio. Responde en cualquier orden en tres minutos.",
      "Errate die 20 Premier-League-Vereine der Saison 2026/27 anhand von Stadt und Heimstadion. Antworte in drei Minuten in beliebiger Reihenfolge.",
    ),
    scope: languages(
      "The 20 clubs in the 2026/27 English top flight. Each clue gives the location and the season’s designated home ground.",
      "Les 20 clubs de l’élite anglaise en 2026–2027. Chaque indice donne la ville ou l’agglomération et le stade principal de la saison.",
      "Los 20 clubes de la primera división inglesa en 2026-2027. Cada pista da la localidad o el área urbana y el estadio principal de esa temporada.",
      "Die 20 Vereine der höchsten englischen Liga 2026/27. Jeder Hinweis nennt den Ort oder Ballungsraum und das Heimstadion der Saison.",
    ),
    emoji: "🏟️", count: 20, seconds: 180, category: languages("Football", "Football", "Fútbol", "Fußball"),
  },
  {
    id: "capitals-south-america",
    slug: languages("south-american-capitals-quiz", "quiz-capitales-amerique-du-sud", "quiz-capitales-america-del-sur", "hauptstaedte-suedamerikas-quiz"),
    title: languages("South American capitals quiz: all 12 countries", "Quiz capitales d’Amérique du Sud : les 12 pays", "Quiz de capitales de América del Sur: los 12 países", "Hauptstädte Südamerikas: Quiz zu allen 12 Ländern"),
    description: languages(
      "Find the capitals of all 12 South American countries in 90 seconds. Type the cities in any order and review the missing capitals at the end.",
      "Retrouve les capitales des 12 pays d’Amérique du Sud en 90 secondes. Réponds dans l’ordre de ton choix et retrouve les villes manquées à la fin.",
      "Encuentra las capitales de los 12 países de América del Sur en 90 segundos. Responde en cualquier orden y repasa las ciudades que te falten.",
      "Finde in 90 Sekunden die Hauptstädte aller 12 Länder Südamerikas. Antworte in beliebiger Reihenfolge und prüfe fehlende Städte in der Auflösung.",
    ),
    scope: languages(
      "One capital for each sovereign state in South America. The Bolivian clue asks for the constitutional capital.",
      "Une capitale pour chacun des 12 États souverains d’Amérique du Sud. Pour la Bolivie, le quiz demande la capitale constitutionnelle.",
      "Una capital por cada Estado soberano de América del Sur. En el caso de Bolivia se pide la capital constitucional.",
      "Eine Hauptstadt pro souveränem Staat in Südamerika. Für Bolivien ist die verfassungsmäßige Hauptstadt gefragt.",
    ),
    emoji: "🌎", count: 12, seconds: 90, category: languages("Geography", "Géographie", "Geografía", "Erdkunde"),
  },
  {
    id: "capitals-africa",
    slug: languages("africa-capitals-quiz", "quiz-capitales-afrique", "quiz-capitales-africa", "hauptstaedte-afrikas-quiz"),
    title: languages("African capitals quiz: all 54 countries", "Quiz capitales d’Afrique : les 54 pays", "Quiz de capitales de África: los 54 países", "Hauptstädte Afrikas: Quiz zu allen 54 Ländern"),
    description: languages(
      "Can you name the 54 African capitals? Type answers in any order, use the first-letter clues and check the full answer list after six minutes.",
      "Connais-tu les capitales des 54 pays d’Afrique ? Réponds dans l’ordre que tu veux, aide-toi des initiales et découvre la correction après six minutes.",
      "¿Conoces las capitales de los 54 países de África? Responde en cualquier orden, usa las iniciales como pista y revisa las soluciones tras seis minutos.",
      "Kennst du die Hauptstädte der 54 Länder Afrikas? Antworte in beliebiger Reihenfolge, nutze die Anfangsbuchstaben und sieh nach sechs Minuten die Auflösung.",
    ),
    scope: languages(
      "One capital for each African UN member state. When a country has multiple seats of government, the clue names the role we’re asking for.",
      "Une capitale par État africain membre de l’ONU. Lorsqu’un pays a plusieurs sièges du pouvoir, l’indice précise la fonction de la capitale demandée.",
      "Una capital por cada Estado africano miembro de la ONU. Si un país tiene varias sedes de gobierno, la pista indica qué función se busca.",
      "Eine Hauptstadt pro afrikanischem UN-Mitgliedstaat. Bei mehreren Regierungssitzen nennt der Hinweis die gesuchte Funktion.",
    ),
    emoji: "🌍", count: 54, seconds: 360, category: languages("Geography", "Géographie", "Geografía", "Geografie"),
  },
  {
    id: "ligue-1-champions",
    slug: languages("ligue-1-champions-quiz", "quiz-champions-ligue-1", "quiz-campeones-ligue-1", "ligue-1-meister-quiz"),
    title: languages("Ligue 1 champions quiz: name all 19 clubs", "Quiz champions de Ligue 1 : les 19 clubs titrés", "Quiz de campeones de la Ligue 1: los 19 clubes", "Ligue-1-Meister-Quiz: Kennst du alle 19 Vereine?"),
    description: languages(
      "Name the 19 French football champions from 1932/33 to 2025/26. The season of their first title and their total titles are your clues. You have three minutes.",
      "Retrouve en trois minutes les 19 clubs champions de France de 1932/33 à 2025/26. Deux indices par club : la saison du premier sacre et le total de titres.",
      "Nombra los 19 campeones del fútbol francés de 1932/33 a 2025/26. Tienes tres minutos y dos pistas por club: su primer título y el total de campeonatos.",
      "Nenne in drei Minuten alle 19 französischen Fußballmeister von 1932/33 bis 2025/26. Als Hinweise dienen die erste Meistersaison und die Anzahl der Titel.",
    ),
    scope: languages(
      "One answer per club that won France’s professional top flight through 2025/26, including the seasons before the Ligue 1 name.",
      "Une réponse par club sacré en première division professionnelle française jusqu’en 2025/26, y compris avant le nom Ligue 1.",
      "Una respuesta por cada campeón de la primera división profesional francesa hasta 2025/26, incluidas las temporadas anteriores al nombre Ligue 1.",
      "Eine Antwort pro Meister der höchsten französischen Profiliga bis 2025/26, auch aus der Zeit vor dem Namen Ligue 1.",
    ),
    emoji: "🏆", count: 19, seconds: 180, category: languages("Football", "Football", "Fútbol", "Fußball"),
  },
  { id: "europe-capitals", slug: languages("european-capitals", "capitales-europe", "capitales-europa", "hauptstaedte-europas"), title: languages("20 European capitals", "20 capitales d’Europe", "20 capitales de Europa", "20 Hauptstädte Europas"), description: languages("Name the capital of each of these twenty European countries.", "Retrouve la capitale de chacun de ces vingt pays européens.", "Encuentra la capital de cada uno de estos veinte países europeos.", "Nenne die Hauptstadt jedes dieser zwanzig europäischen Länder."), emoji: "🌍", count: 20, seconds: 120, category: geography },
  { id: "flags", slug: languages("world-flags", "drapeaux-du-monde", "banderas-del-mundo", "flaggen-der-welt"), title: languages("World flags", "Drapeaux du monde", "Banderas del mundo", "Flaggen der Welt"), description: languages("Recognise fifteen countries by their flag. Country names, not capitals!", "Reconnais quinze pays grâce à leur drapeau. On cherche le pays, pas la capitale !", "Reconoce quince países por su bandera. ¡El país, no la capital!", "Erkenne fünfzehn Länder an ihrer Flagge. Gesucht ist das Land, nicht die Hauptstadt!"), emoji: "🏳️", count: 15, seconds: 90, category: geography },
  { id: "planets", slug: languages("solar-system-planets", "planetes-systeme-solaire", "planetas-sistema-solar", "planeten-sonnensystem"), title: languages("The eight planets", "Les huit planètes", "Los ocho planetas", "Die acht Planeten"), description: languages("From the Sun outwards, fill in the eight planets of the Solar System. Pluto is a dwarf planet.", "Du Soleil vers l’extérieur, retrouve les huit planètes du Système solaire. Pluton est une planète naine.", "Desde el Sol hacia fuera, encuentra los ocho planetas. Plutón es un planeta enano.", "Finde die acht Planeten des Sonnensystems in der Reihenfolge ab der Sonne. Pluto ist ein Zwergplanet."), emoji: "🪐", count: 8, seconds: 60, category: science },
  { id: "elements", slug: languages("chemical-elements", "elements-chimiques", "elementos-quimicos", "chemische-elemente"), title: languages("20 chemical elements", "20 éléments chimiques", "20 elementos químicos", "20 chemische Elemente"), description: languages("Turn each chemical symbol into an element name, from H to Fe and beyond.", "Retrouve le nom de chaque élément à partir de son symbole, de H à Fe et au-delà.", "Encuentra el nombre de cada elemento a partir de su símbolo, de H a Fe y más.", "Finde zu jedem chemischen Symbol den Elementnamen, von H bis Fe und mehr."), emoji: "🧪", count: 20, seconds: 120, category: science },
  { id: "world-cup", slug: languages("world-cup-winners-1930-2022", "vainqueurs-coupe-du-monde-1930-2022", "campeones-mundial-1930-2022", "fussball-weltmeister-1930-2022"), title: languages("Men’s World Cup winners, 1930–2022", "Vainqueurs du Mondial masculin, 1930–2022", "Campeones del Mundial masculino, 1930–2022", "Fußball-Weltmeister der Männer, 1930–2022"), description: languages("Find the eight winning nations through the 2022 edition. West Germany and Germany count as one answer.", "Trouve les huit pays vainqueurs jusqu’à l’édition 2022 incluse. Allemagne de l’Ouest et Allemagne comptent comme une seule réponse.", "Encuentra los ocho países campeones hasta 2022 incluido. Alemania Occidental y Alemania cuentan como una respuesta.", "Finde die acht Siegernationen bis einschließlich 2022. Westdeutschland und Deutschland zählen als eine Antwort."), emoji: "🏆", count: 8, seconds: 60, category: languages("Football", "Football", "Fútbol", "Fußball") },
  { id: "landmarks", slug: languages("landmark-countries", "pays-monuments", "paises-monumentos", "sehenswuerdigkeiten-laender"), title: languages("Landmarks: name the country", "Monuments : trouve le pays", "Monumentos: encuentra el país", "Sehenswürdigkeiten: Welches Land?"), description: languages("Twelve landmarks, twelve countries: travel from the Eiffel Tower to Machu Picchu.", "Douze monuments, douze pays : voyage de la tour Eiffel au Machu Picchu.", "Doce monumentos, doce países: viaja de la Torre Eiffel a Machu Picchu.", "Zwölf Sehenswürdigkeiten, zwölf Länder: vom Eiffelturm bis Machu Picchu."), emoji: "🗿", count: 12, seconds: 90, category: geography },
  { id: "authors", slug: languages("famous-book-authors", "auteurs-livres-celebres", "autores-libros-famosos", "autoren-beruehmter-buecher"), title: languages("Who wrote these books?", "Qui a écrit ces livres ?", "¿Quién escribió estos libros?", "Wer schrieb diese Bücher?"), description: languages("Match twelve famous books to their authors. A surname is enough.", "Associe douze livres célèbres à leur auteur. Le nom de famille suffit.", "Relaciona doce libros famosos con sus autores. Basta el apellido.", "Ordne zwölf berühmten Büchern ihre Autoren zu. Der Nachname genügt."), emoji: "📚", count: 12, seconds: 120, category: languages("Literature", "Littérature", "Literatura", "Literatur") },
  { id: "greek-gods", slug: languages("greek-gods", "dieux-grecs", "dioses-griegos", "griechische-goetter"), title: languages("Greek gods and goddesses", "Dieux et déesses grecs", "Dioses y diosas griegos", "Griechische Götter und Göttinnen"), description: languages("Twelve clues from Greek mythology. Use Greek names rather than their Roman equivalents.", "Douze indices de mythologie grecque. Utilise les noms grecs, pas leurs équivalents romains.", "Doce pistas de mitología griega. Usa los nombres griegos, no los romanos.", "Zwölf Hinweise zur griechischen Mythologie. Gesucht sind die griechischen, nicht die römischen Namen."), emoji: "⚡", count: 12, seconds: 90, category: languages("Mythology", "Mythologie", "Mitología", "Mythologie") },
  { id: "ligue-1-clubs", slug: languages("ligue-1-quiz", "quiz-ligue-1", "quiz-ligue-1", "ligue-1-quiz"), title: languages("Ligue 1 quiz: players and clubs", "Quiz Ligue 1 : joueurs et clubs", "Quiz Ligue 1: jugadores y clubes", "Ligue-1-Quiz: Spieler und Vereine"), description: languages("Find ten French top-flight clubs from a player and his years there. Historical spells, not the current league table. Ten clubs in 120 seconds.", "Retrouve dix clubs de Ligue 1 grâce à un joueur et ses années au club. Des passages historiques, pas le classement actuel. Dix clubs en 120 secondes.", "Encuentra diez clubes de la primera división francesa por un jugador y sus años allí. Etapas históricas, no la clasificación actual. Diez clubes en 120 segundos.", "Finde zehn französische Erstligavereine anhand eines Spielers und seiner Jahre dort. Historische Stationen, keine aktuelle Tabelle. Zehn Vereine in 120 Sekunden."), scope: languages("Name the club, not the player. Each club appears once. Historical French first-division spells, including Monaco; this is not the current season’s membership.", "Donne le club, pas le joueur. Chaque club apparaît une fois. Passages historiques en première division française, Monaco compris ; ce n’est pas la liste de la saison actuelle.", "Escribe el club, no el jugador. Cada club aparece una vez. Etapas históricas en primera división francesa, incluido Mónaco; no es la lista de la temporada actual.", "Gesucht ist der Verein, nicht der Spieler. Jeder Verein kommt einmal vor. Historische Stationen in Frankreichs erster Liga, einschließlich Monaco; keine Liste der aktuellen Saison."), emoji: "⚽", count: 10, seconds: 120, category: languages("Football", "Football", "Fútbol", "Fußball") },
  {
    id: "ballon-dor-winners",
    slug: languages("ballon-dor-winners-quiz", "quiz-vainqueurs-ballon-d-or", "quiz-ganadores-balon-de-oro", "ballon-dor-sieger-quiz"),
    title: languages("Ballon d’Or winners quiz (2000–2026)", "Quiz des vainqueurs du Ballon d’Or (2000–2026)", "Quiz de ganadores del Balón de Oro (2000–2026)", "Ballon-d’Or-Sieger (2000–2026): das Quiz"),
    description: languages(
      "Name the 15 men who won the Ballon d’Or between 2000 and 2026. Use their winning years as clues and see how many you can recall in two minutes.",
      "Retrouve les 15 lauréats du Ballon d’Or masculin entre 2000 et 2026. Leurs années de victoire te servent d’indices. Tu as deux minutes.",
      "Recuerda a los 15 ganadores del Balón de Oro masculino entre 2000 y 2026. Los años en que ganaron son tus pistas. Tienes dos minutos.",
      "Finde die 15 Gewinner des Ballon d’Or der Männer von 2000 bis 2026. Ihre Siegerjahre dienen als Hinweise. Du hast zwei Minuten.",
    ),
    scope: languages(
      "One answer per winner, covering the men’s awards from 2000 through 2026. No prize was awarded in 2020.",
      "Un nom par lauréat du trophée masculin, de 2000 à 2026 inclus. Le prix n’a pas été décerné en 2020.",
      "Un nombre por ganador del premio masculino de 2000 a 2026, ambos incluidos. En 2020 no se entregó el premio.",
      "Eine Antwort pro Gewinner des Männerpreises von 2000 bis einschließlich 2026. 2020 wurde der Preis nicht vergeben.",
    ),
    emoji: "⚽", count: 15, seconds: 120, category: languages("Football", "Football", "Fútbol", "Fußball"),
  },
  {
    id: "euro-winners",
    slug: languages("euro-winners-quiz", "quiz-vainqueurs-euro-football", "quiz-campeones-eurocopa", "fussball-europameister-quiz"),
    title: languages("UEFA Euro winners quiz (1960–2024)", "Quiz des vainqueurs de l’Euro de football (1960–2024)", "Quiz de campeones de la Eurocopa (1960–2024)", "Fußball-Europameister (1960–2024): das Quiz"),
    description: languages(
      "Find the ten teams that won the men’s European Championship from 1960 to 2024. The year and city of each team’s first title are your clues.",
      "Retrouve les dix sélections qui ont remporté l’Euro masculin de 1960 à 2024. L’année et la ville de leur premier titre servent d’indices.",
      "Encuentra a las diez selecciones campeonas de la Eurocopa masculina entre 1960 y 2024. La ciudad y el año de su primer título son tus pistas.",
      "Finde die zehn Siegerteams der Männer-EM von 1960 bis 2024. Jahr und Stadt des ersten Titelgewinns dienen als Hinweise.",
    ),
    scope: languages(
      "Name the teams as they competed, including the Soviet Union and Czechoslovakia. West Germany and Germany share one answer.",
      "Les sélections historiques gardent leur nom, dont l’URSS et la Tchécoslovaquie. L’Allemagne de l’Ouest et l’Allemagne comptent pour une réponse.",
      "Se conservan los nombres históricos de las selecciones, como la URSS y Checoslovaquia. Alemania Occidental y Alemania cuentan como una respuesta.",
      "Historische Teams wie die Sowjetunion und die Tschechoslowakei behalten ihre Namen. Westdeutschland und Deutschland zählen als eine Antwort.",
    ),
    emoji: "🏆", count: 10, seconds: 90, category: languages("Football", "Football", "Fútbol", "Fußball"),
  },
  ...expandedQuizTopics,
  europeMapTopic,
];
export const quizTopic = (id: string) => quizTopics.find(t => t.id === id);
export const validQuizTopic = (id: unknown): id is string => typeof id === "string" && (id === "all" || !!quizTopic(id));
export const quizTopicPath = (locale: Locale, topic: QuizTopic) => `/${locale}/quiz/${topic.slug[locale]}`;
