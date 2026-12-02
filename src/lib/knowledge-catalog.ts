import type { Locale } from "./types";
import { expandedQuizTopics } from "./quiz-expansion";
import { europeMapTopic } from "./map-quiz-catalog";
export type Localized = Record<Locale, string>;
export const languages = (en: string, fr: string, es: string, de: string): Localized => ({ en, fr, es, de });
export type QuizTopic = { id: string; format?: "map"; slug: Localized; title: Localized; description: Localized; scope?: Localized; emoji: string; count: number; seconds: number; category: Localized };
const geography = languages("Geography", "Géographie", "Geografía", "Erdkunde"), science = languages("Science", "Sciences", "Ciencias", "Wissenschaft");
export const quizTopics: QuizTopic[] = [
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
      "Name the men’s Ballon d’Or winner for each year from 2000 to 2026. Guess a player once to reveal every edition they won. You have two minutes.",
      "Retrouve les vainqueurs du Ballon d’Or masculin année par année, de 2000 à 2026. Un nom valide toutes les éditions remportées par ce joueur. Tu as deux minutes.",
      "Encuentra al ganador del Balón de Oro masculino de cada año, de 2000 a 2026. Un nombre revela todas las ediciones ganadas por ese jugador. Tienes dos minutos.",
      "Finde die Sieger des Ballon d’Or der Männer von 2000 bis 2026 Jahr für Jahr. Ein Name deckt alle Siege des Spielers auf. Du hast zwei Minuten.",
    ),
    scope: languages(
      "The 26 awarded editions count towards your score. The 2020 row marks the year without an award.",
      "Les 26 éditions attribuées comptent dans le score. La ligne 2020 indique l’année où le prix n’a pas été décerné.",
      "Las 26 ediciones con ganador cuentan para tu puntuación. La fila de 2020 indica el año en que no se entregó el premio.",
      "Die 26 vergebenen Auszeichnungen zählen zur Punktzahl. Die Zeile für 2020 markiert das Jahr ohne Preisvergabe.",
    ),
    emoji: "⚽", count: 26, seconds: 120, category: languages("Football", "Football", "Fútbol", "Fußball"),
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
