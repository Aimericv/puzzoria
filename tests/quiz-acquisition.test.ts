import {afterEach,beforeEach,expect,it,vi} from "vitest";
import {createHash,randomUUID} from "node:crypto";
import {readFileSync, readdirSync} from "node:fs";
import {renderToStaticMarkup} from "react-dom/server";
import {NextRequest} from "next/server";
import {expandedQuizTopics} from "../src/lib/quiz-expansion";
import {quizTopicPath,quizTopics} from "../src/lib/knowledge-catalog";
import {editionAnswer, editionWinner} from "../src/lib/quiz-edition";
import {generateKnowledge,validateKnowledgeContent} from "../src/lib/server/knowledge-content";
import {publicChallenge,validateChallenge} from "../src/lib/challenges";
import type {QuizChallenge} from "../src/lib/knowledge-types";
import {replayKnowledge} from "../src/lib/knowledge-play";
import {locales} from "../src/lib/types";
import {localizedPath} from "../src/lib/locale-path";
import {measurementPage} from "../src/lib/measurement";
import {QuizCatalogue} from "../src/components/quiz-topics";
import {quizCategories, quizCategoryPath} from "../src/lib/quiz-themes";
import {database,closeDatabase} from "../src/lib/server/database";
import {createRun,beginRun,ownedRun,submitRun,getRun} from "../src/lib/server/play";
import {quizAnalytics} from "../src/lib/server/quiz-analytics";
import {collectMeasurement,recordMeasuredRun,MEASUREMENT_COOKIE} from "../src/lib/server/measurement";
import {digest,json} from "../src/lib/server/http";
import data from "../src/lib/server/data/quiz-expansion.v1.json" with { type: "json" };
import {quizAcquisitionReport} from "../src/lib/quiz-acquisition";
const date="2026-11-03",now=new Date(date+"T12:00:00Z");
const who=(id="one")=>({user:null,guestId:id,owner:`g:${id}`});
beforeEach(()=>{closeDatabase();vi.stubEnv("DAILYGRID_DB_PATH",":memory:");vi.stubEnv("ANALYTICS_ADMIN_USERNAMES","admin");vi.useFakeTimers({toFake:["Date"]});vi.setSystemTime(now);});
afterEach(()=>{closeDatabase();vi.useRealTimers();vi.unstubAllEnvs();});
it("keeps all 77 F1 title seasons and all 101 official French chief towns playable", () => {
 for (const locale of locales) {
  const drivers = generateKnowledge("quiz", locale, date, "seed", "f1-world-champions") as QuizChallenge;
  const seats = generateKnowledge("quiz", locale, date, "seed", "french-department-prefectures") as QuizChallenge;
  const codes = generateKnowledge("quiz", locale, date, "seed", "french-departments-by-number") as QuizChallenge;
  const guess = (value:string) => ({kind:"answer" as const, value});
  const years = drivers.items.flatMap(({prompt}) => prompt.match(/\b\d{4}\b/g) ?? []).map(Number).sort((a,b)=>a-b);
  expect(years).toEqual(Array.from({length:77}, (_,i)=>1950+i));
  expect(drivers.items).toHaveLength(36);
  expect(drivers.items.at(-1)).toMatchObject({answer:"Kimi Antonelli",prompt:expect.stringContaining("2026")});
  expect(replayKnowledge(drivers, ["Hill","Rosberg","Kimi","Sergio Perez"].map(guess)).found).toHaveLength(0);
  expect(replayKnowledge(drivers, ["G Hill","Damon Hill","P Hill","N Rosberg","Keke Rosberg","Antonelli","Hakkinen","Nino Farina"].map(guess)).found).toHaveLength(8);
  expect(seats.items).toHaveLength(101);
  expect(seats.items.map(i => i.prompt.split(" · ")[0])).toEqual(codes.items.map(i=>i.prompt));
  const seat = (code:string, city:string) => guess(editionAnswer(seats.items.find(i => i.prompt.startsWith(`${code} · `))!.id,city));
  expect(replayKnowledge(seats, [seat("95","Cergy"),seat("971","Pointe a Pitre"),seat("2A","Bastia"),guess("Cayenne")]).found).toHaveLength(0);
  const clues = [["95","Pontoise"],["2A","Ajaccio"],["2B","Bastia"],["971","Basse Terre"],["972","Fort de France"],["973","Cayenne"],["974","Saint Denis"],["976","Mamoudzou"]];
  expect(replayKnowledge(seats, clues.map(([code,city])=>seat(code,city))).found).toHaveLength(8);
  for(const quiz of [drivers,seats]) {
   expect(replayKnowledge(quiz, quiz.items.map(({answer}) => guess(answer)))).toMatchObject({success:true,score:1000});
   expect(JSON.stringify(publicChallenge(quiz))).not.toMatch(/"(?:answer|aliases)"/);
  }
 }
});

it("separates all eleven surface neighbours of France and all completed or announced World Cup roles", () => {
 for (const locale of locales) {
  const borders = generateKnowledge("quiz", locale, date, "seed", "countries-bordering-france") as QuizChallenge;
  const hosts = generateKnowledge("quiz", locale, date, "seed", "world-cup-hosts-by-edition") as QuizChallenge;
  const guess = (value:string) => ({kind:"answer" as const, value});
  expect(borders.items).toHaveLength(11);
  expect(borders.items.filter(i => /Oyapock|Maroni/.test(i.prompt))).toHaveLength(2);
  expect(replayKnowledge(borders, ["Bresil", "Surinam", "Sint Maarten"].map(guess)).found).toHaveLength(3);
  expect(replayKnowledge(borders, ["Guyane", "Saint-Martin", "Royaume-Uni"].map(guess)).found).toHaveLength(0);
  expect(hosts.items).toHaveLength(33);
  const byYear = (year:string) => hosts.items.filter(i => i.prompt.startsWith(year));
  expect(new Set(hosts.items.slice(0,26).map(i => i.prompt.slice(0,4))).size).toBe(23);
  expect(hosts.items.slice(26).every(i => /Upcoming|À venir|Próximo|Geplant/.test(i.prompt))).toBe(true);
  expect(["2002","2026","2030","2034"].map(year => byYear(year).length)).toEqual([2,3,6,1]);
  expect(byYear("2030").filter(i => /Centenary match|Match du centenaire|Partido del centenario|Jubiläumsspiel/.test(i.prompt))).toHaveLength(3);
  const forYear = (year:string, value:string, index=0) => guess(editionAnswer(byYear(year)[index].id,value));
  expect(replayKnowledge(hosts, [forYear("2002","Japan"), forYear("2026","Mexique"), forYear("1974","DDR"), forYear("2006","West Germany"), forYear("1966","UK"), guess("Mexico")]).found).toHaveLength(0);
  expect(replayKnowledge(hosts, [forYear("2002","Korea Republic"),forYear("2002","Japan",1),forYear("1970","Mexico"),forYear("1986","Mexico"),forYear("2026","Mexico",1),forYear("1974","RFA"),forYear("2030","Uruguay",3),forYear("2034","Saudi Arabia")]).found).toHaveLength(8);
  for(const quiz of [borders,hosts]) {
   expect(replayKnowledge(quiz, quiz.items.map(({answer}) => guess(answer)))).toMatchObject({success:true,score:1000});
   expect(JSON.stringify(publicChallenge(quiz))).not.toMatch(/"(?:answer|aliases)"/);
  }
 }
});

it("matches 44 local European flags and all 101 official department codes to their selected clues", () => {
 const flagsDir = new URL("../public/flags/europe/", import.meta.url);
 const assets = readdirSync(flagsDir).filter(file => file.endsWith(".svg")).sort();
 expect(assets).toHaveLength(44);
 expect(new Set(assets.map(file => createHash("sha256").update(readFileSync(new URL(file, flagsDir))).digest("hex"))).size).toBe(44);
 const answer = (id: string, value: string) => ({ kind:"answer" as const, value:editionAnswer(id, value) });
 for (const locale of locales) {
  const flags = generateKnowledge("quiz", locale, date, "seed", "flags-europe") as QuizChallenge;
  const retry = generateKnowledge("quiz", locale, date, "another-seed", "flags-europe") as QuizChallenge;
  const departments = generateKnowledge("quiz", locale, date, "seed", "french-departments-by-number") as QuizChallenge;
  expect(flags.items.map(({prompt}) => `${prompt}.svg`).sort()).toEqual(assets);
  expect(flags.items.map(({prompt}) => prompt)).not.toEqual(retry.items.map(({prompt}) => prompt));
  const france = flags.items.find(item => item.prompt === "13")!;
  const poland = flags.items.find(item => item.prompt === "24")!;
  expect(replayKnowledge(flags, [answer(france.id, "Pologne"), answer(poland.id,"France"), {kind:"answer", value:"France"}]).found).toHaveLength(0);
  expect(replayKnowledge(flags, [answer(france.id,"Frankreich"), answer(poland.id,"Polonia")]).found).toHaveLength(2);
  const byCode = new Map(departments.items.map(item => [item.prompt, item]));
  const expectedCodes = [...Array.from({ length: 95 }, (_, i) => String(i+1).padStart(2,"0")).filter(code => code !== "20"), "2A", "2B", "971", "972", "973", "974", "976"];
  expect([...byCode.keys()].sort()).toEqual(expectedCodes.sort());
  expect(replayKnowledge(departments, [answer(byCode.get("2A")!.id, "Haute-Corse"), answer(byCode.get("976")!.id, "Mamoudzou")]).found).toHaveLength(0);
  for (const [code, name] of [["2A","Corse du Sud"],["2B","Haute Corse"],["69","Rhone"],["971","Guadeloupe"],["972","Martinica"],["973","French Guiana"],["974","Reunion"],["976","Mayotte"]]) {
   expect(replayKnowledge(departments, [answer(byCode.get(code)!.id, name)]).found).toHaveLength(1);
  }
  for (const quiz of [flags, departments]) {
   const perfect = replayKnowledge(quiz, quiz.items.map(({id, answer: value}) => answer(id, editionWinner(value))));
   expect(perfect).toMatchObject({success:true, completed:true, score:1000});
   expect(perfect.reveal).toHaveLength(quiz.items.length);
   expect(JSON.stringify(publicChallenge(quiz))).not.toMatch(/"(?:answer|aliases)"/);
  }
 }
});

it("keeps all 195 world capitals and all 118 elements playable in each language, with distinct editions and scoped answers", () => {
 for (const locale of locales) {
  const geography = generateKnowledge("quiz", locale, date, "seed", "world-capitals") as QuizChallenge;
  const chemistry = generateKnowledge("quiz", locale, date, "seed", "periodic-table-elements") as QuizChallenge;
  const answers = (values: string[]) => values.map(value => ({kind:"answer" as const, value}));
  const countryName = (label: string) => label.split(" (")[0];
  const countryNames = data["countries-world"].map(({answer}) => countryName(answer[locale]));
  expect(geography.items.map(item => countryName(item.prompt))).toEqual(countryNames);
  expect(chemistry.items.map(item => item.prompt.split(" · ")[0])).toEqual(Array.from({length:118}, (_,i) => String(i + 1)));
  expect(chemistry.items[117].prompt).toBe("118 · Og");
  expect(replayKnowledge(geography, answers(["Malabo", "Colombo", "Cape Town", "La Paz", "Putrajaya", "Ramallah", "Nusantara"])).found).toHaveLength(0);
  expect(replayKnowledge(geography, answers(["Ciudad de la Paz", "Pretoria", "Sucre", "Kotte", "Ngerulmud", "Tarawa", "Washington DC", "Jerusalem", "Ostjerusalem"])).found).toHaveLength(9);
  expect(replayKnowledge(chemistry, answers(["Na", "Og", "119"])).found).toHaveLength(0);
  expect(replayKnowledge(chemistry, answers(["Aluminum", "aluminium", "Wolframio", "Iod", "Jod", "Oganesón"])).found).toHaveLength(4);
  for (const [quiz, count] of [[geography,195],[chemistry,118]] as const) {
   expect(quiz.items).toHaveLength(count);
   expect(quiz.seconds).toBe(600);
   expect(replayKnowledge(quiz, answers(quiz.items.map(({answer}) => answer))).found).toHaveLength(count);
   expect(JSON.stringify(publicChallenge(quiz))).not.toMatch(/"(?:answer|aliases)"/);
  }
 }
});

it("plays all 48 Asian capitals in each language, including the cities with distinct roles", () => {
 for (const locale of locales) {
  const quiz = generateKnowledge("quiz", locale, date, "seed", "capitals-asia") as QuizChallenge;
  const answers = (values: string[]) => values.map(value => ({kind:"answer" as const, value}));
  expect(quiz.items.map(({prompt}) => prompt.split(" (")[0])).toEqual(data["countries-asia"].map(({answer}) => answer[locale]));
  expect(quiz.seconds).toBe(240);
  expect(quiz.cohortKey).toBe(`quiz:capitals-asia:v1:${locale}`);
  expect(JSON.stringify(publicChallenge(quiz))).not.toMatch(/"(?:answer|aliases)"/);
  const missed = replayKnowledge(quiz, [...answers(["Colombo", "Putrajaya", "Nusantara", "Ramallah"]), {kind:"finish"}]);
  expect(missed).toMatchObject({score:0, success:false, completed:true, found:[]});
  const partial = replayKnowledge(quiz, [...answers(["Kotte", "Naypyidaw", "Djakarta", "Jerusalem", "Ostjerusalem", "East Jerusalem"]), {kind:"finish"}]);
  expect(partial).toMatchObject({score:104, success:false, completed:true});
  expect(partial.found).toHaveLength(5);
  expect(partial.reveal).toHaveLength(48);
  const perfect = replayKnowledge(quiz, answers(quiz.items.map(({answer}) => answer)));
  expect(perfect).toMatchObject({score:1000, success:true, completed:true});
  expect(perfect.found).toHaveLength(48);
 }
});

it.each([
 { topic: "countries-central-america", count: 7, seconds: 75, wrong: ["Mexico", "Cuba", "Yucatan"], accepted: ["Belice", "Panama"] },
 { topic: "french-regions-before-2016", count: 22, seconds: 180, wrong: ["Normandie", "Grand Est", "Occitanie", "Guyane"], accepted: ["Centre", "PACA", "Franche Comte", "Basse Normandie", "Haute Normandie"] },
])("plays the frozen $topic dataset with locale aliases and the exact geographic scope", ({topic, count, seconds, wrong, accepted}) => {
 const answers = (values: string[]) => values.map(value => ({kind:"answer" as const, value}));
 for (const locale of locales) {
  const quiz = generateKnowledge("quiz", locale, date, "seed", topic) as QuizChallenge;
  expect(quiz.items).toHaveLength(count);
  expect(quiz.seconds).toBe(seconds);
  expect(quiz.cohortKey).toBe(`quiz:${topic}:v1:${locale}`);
  expect(JSON.stringify(publicChallenge(quiz))).not.toMatch(/"(?:answer|aliases)"/);
  expect(replayKnowledge(quiz, answers(wrong)).found).toHaveLength(0);
  const partial = replayKnowledge(quiz, [...answers(accepted), {kind:"finish"}]);
  expect(partial).toMatchObject({score:Math.round(accepted.length * 1000 / count), success:false, completed:true});
  expect(partial.found).toHaveLength(accepted.length);
  expect(partial.reveal).toHaveLength(count);
  const perfect = replayKnowledge(quiz, answers(quiz.items.map(({answer}) => answer)));
  expect(perfect).toMatchObject({score:1000, success:true, completed:true});
  expect(perfect.found).toHaveLength(count);
 }
});

it("identifies San José as the national capital in all four languages", () => {
 const labels = {
  en: "San José (national capital)",
  fr: "San José (capitale nationale)",
  es: "San José (capital nacional)",
  de: "San José (nationale Hauptstadt)",
 };
 for (const locale of locales) {
  const quiz = generateKnowledge("quiz", locale, date, "seed", "countries-central-america") as QuizChallenge;
  expect(quiz.items.find(item => item.prompt === labels[locale])).toMatchObject({answer:"Costa Rica"});
 }
});

it("adds sixteen complete four-language playable topics without exposing answers, with matching translated routes",()=>{
 expect(expandedQuizTopics).toHaveLength(16);expect(quizTopics).toHaveLength(49);validateKnowledgeContent();
 for(const locale of locales){const paths=new Set<string>();
  for(const t of expandedQuizTopics){
   const path=quizTopicPath(locale,t);expect(paths.has(path)).toBe(false);paths.add(path);
   expect(t.title[locale].length).toBeGreaterThan(10);expect(t.description[locale].length).toBeGreaterThan(60);expect(t.scope?.[locale].length).toBeGreaterThan(50);
   const c=generateKnowledge("quiz",locale,date,"seed",t.id) as QuizChallenge;validateChallenge(c);
   expect(replayKnowledge(c,c.items.map(i=>({kind:"answer",value:i.answer})))).toMatchObject({completed:true,success:true,score:1000});
   expect(publicChallenge(c)).not.toHaveProperty("answer");expect(JSON.stringify(publicChallenge(c))).not.toContain('"aliases"');
   for(const next of locales)expect(localizedPath(path,locale,next)).toBe(quizTopicPath(next,t));
   expect(measurementPage(path+"?answer=DO-NOT-STORE")).toEqual({page:path,locale,game:"quiz",mode:"practice"});
  }
  const html = renderToStaticMarkup(QuizCatalogue({ locale }));
  expect(html).not.toContain('class="quiz-topic-card"');
  for (const category of quizCategories) expect(html).toContain(`href="${quizCategoryPath(locale, category)}"`);
 }
 expect(quizCategories.flatMap(category => category.topics.map(topic => topic.id)).sort()).toEqual(quizTopics.map(topic => topic.id).sort());
});
it("keeps the football honours decks playable, localized and free from ambiguous answers", () => {
 const ballotYears = Array.from({ length: 27 }, (_, i) => String(2000 + i)).filter(year => year !== "2020");
 for (const locale of locales) {
  const ballot = generateKnowledge("quiz", locale, date, "seed", "ballon-dor-winners") as QuizChallenge;
  const euro = generateKnowledge("quiz", locale, date, "seed", "euro-winners") as QuizChallenge;
  expect(ballot.items.flatMap(item => item.prompt.split(" · ")).sort()).toEqual(ballotYears);
  expect(ballot.items).toHaveLength(15);
  expect(euro.items.map(item => item.prompt.slice(0, 4))).toEqual(["1960", "1964", "1968", "1972", "1976", "1984", "1988", "1992", "2004", "2016"]);
  const ronaldo = replayKnowledge(ballot, [{kind:"answer", value:"Ronaldo"}, {kind:"answer", value:"CR7"}, {kind:"answer", value:"Nedved"}]);
  expect(ronaldo.found.map(item => item.answer)).toEqual(["Ronaldo Nazário", "Cristiano Ronaldo", "Pavel Nedvěd"]);
  const historicalTeams = replayKnowledge(euro, ["Russia", "Czechia", "URSS", "West Germany", "Tschechoslowakei"].map(value => ({kind:"answer", value})));
  expect(historicalTeams.found).toHaveLength(3);
  for (const quiz of [ballot, euro]) {
   validateChallenge(quiz);
   expect(quiz.cohortKey).toBe(`quiz:${quiz.topic}:v1:${locale}`);
   expect(JSON.stringify(publicChallenge(quiz))).not.toMatch(/"(?:answer|aliases)"/);
   expect(replayKnowledge(quiz, quiz.items.map(item => ({kind:"answer", value:item.answer})))).toMatchObject({completed:true, success:true, score:1000});
  }
 }
});
it("accepts African capital variants in all locales while respecting the requested function", () => {
 const answers = (values: string[]) => values.map(value => ({kind:"answer" as const, value}));
 for (const locale of locales) {
  const quiz = generateKnowledge("quiz", locale, date, "seed", "capitals-africa") as QuizChallenge;
  expect(quiz.items).toHaveLength(54);
  expect(quiz.seconds).toBe(360);
  expect(quiz.cohortKey).toBe(`quiz:capitals-africa:v1:${locale}`);
  expect(quiz.items.every(item => / · [\p{L}]$/u.test(item.prompt))).toBe(true);
  expect(replayKnowledge(quiz, answers(["Cape Town", "Lobamba", "Cotonou", "Bujumbura", "Abidjan", "Malabo", "Port Sudan", "Dar es Salaam"])).found).toHaveLength(0);
  expect(replayKnowledge(quiz, answers(["Pretoria", "Mbabane", "Porto Novo", "Gitega", "Yamusukro", "Ciudad de la Paz", "Jartum", "Dodoma", "El Cairo", "Sao Tome"])).found).toHaveLength(10);
  expect(replayKnowledge(quiz, answers(quiz.items.map(item => item.answer)))).toMatchObject({completed:true, success:true, score:1000});
  expect(JSON.stringify(publicChallenge(quiz))).not.toMatch(/"(?:answer|aliases)"/);
 }
});
it("covers the 87 awarded French top-flight seasons with separate Lille entries and accepted club names", () => {
 const answers = (values: string[]) => values.map(value => ({kind:"answer" as const, value}));
 for (const locale of locales) {
  const quiz = generateKnowledge("quiz", locale, date, "seed", "ligue-1-champions") as QuizChallenge;
  expect(quiz.items).toHaveLength(19);
  expect(quiz.seconds).toBe(180);
  expect(quiz.cohortKey).toBe(`quiz:ligue-1-champions:v1:${locale}`);
  expect(quiz.items.reduce((total, item) => total + Number(item.prompt.split(" · ")[1].split(" ")[0]), 0)).toBe(87);
  expect(quiz.items.find(item => item.answer === "Paris Saint-Germain")?.prompt).toMatch(/^1985\/86 · 14 /);
  expect(replayKnowledge(quiz, answers(["Lille", "Olympique Lillois", "PSG", "OM", "Sete", "ASSE"])).found.map(item => item.answer)).toEqual([
   "Lille OSC", "Olympique Lillois", "Paris Saint-Germain", "Olympique de Marseille", "FC Sète 34", "AS Saint-Étienne",
  ]);
  expect(replayKnowledge(quiz, answers(["Paris", "Olympique", "Marseille", "OM"]))).toMatchObject({found:[{answer:"Olympique de Marseille"}], feedback:"duplicate"});
  expect(replayKnowledge(quiz, answers(quiz.items.map(item => item.answer)))).toMatchObject({completed:true, success:true, score:1000});
  expect(JSON.stringify(publicChallenge(quiz))).not.toMatch(/"(?:answer|aliases)"/);
 }
});
it("keeps the seasonal Premier League and South American capital answers complete and unambiguous", () => {
 const answers = (values: string[]) => values.map(value => ({kind:"answer" as const, value}));
 const clubs = ["Arsenal", "Aston Villa", "AFC Bournemouth", "Brentford", "Brighton & Hove Albion", "Chelsea", "Coventry City", "Crystal Palace", "Everton", "Fulham", "Hull City", "Ipswich Town", "Leeds United", "Liverpool FC", "Manchester City", "Manchester United", "Newcastle United", "Nottingham Forest", "Sunderland", "Tottenham Hotspur"];
 const capitals = ["Buenos Aires", "Sucre", "Brasilia", "Santiago", "Bogota", "Quito", "Georgetown", "Asuncion", "Lima", "Paramaribo", "Montevideo", "Caracas"];
 for (const locale of locales) {
  const league = generateKnowledge("quiz", locale, date, "seed", "premier-league-clubs-2026-27") as QuizChallenge;
  expect(league.items.map(item => item.answer)).toEqual(clubs);
  expect(league.items.find(item => item.answer === "Everton")?.prompt).toContain("Hill Dickinson Stadium");
  expect(league.items.find(item => item.answer === "Manchester United")?.prompt).toContain("Old Trafford");
  expect(replayKnowledge(league, answers(["Manchester", "United", "Bournemouth FC", "West Ham", "Wolverhampton"])).found).toHaveLength(0);
  expect(replayKnowledge(league, answers(["Spurs", "MUFC", "Man City", "Ipswich", "Coventry", "Hull"])).found).toHaveLength(6);
  const geography = generateKnowledge("quiz", locale, date, "seed", "capitals-south-america") as QuizChallenge;
  expect(geography.items).toHaveLength(12);
  expect(replayKnowledge(geography, answers(["La Paz", "Rio de Janeiro", "Cayenne", "Guayaquil"])).found).toHaveLength(0);
  expect(replayKnowledge(geography, answers(capitals))).toMatchObject({completed:true, success:true, score:1000});
  for (const quiz of [league, geography]) {
   expect(quiz.cohortKey).toBe(`quiz:${quiz.topic}:v1:${locale}`);
   expect(JSON.stringify(publicChallenge(quiz))).not.toMatch(/"(?:answer|aliases)"/);
   expect(replayKnowledge(quiz, answers(quiz.items.map(item => item.answer)))).toMatchObject({completed:true, success:true, score:1000});
  }
 }
});
it("keeps all 55 Europa League titles and every 10-goal World Cup scorer in distinct playable rows", () => {
 const answers = (values: string[]) => values.map(value => ({kind:"answer" as const, value}));
 const goals = [22, 21, 16, 15, 14, 14, 13, 12, 11, 11, 11, 10, 10, 10, 10, 10, 10];
 for (const locale of locales) {
  const europa = generateKnowledge("quiz", locale, date, "seed", "europa-league-winners") as QuizChallenge;
  expect(europa.items).toHaveLength(31);
  expect(europa.seconds).toBe(240);
  expect(europa.items.reduce((total, item) => total + Number(item.prompt.split(" · ")[1]), 0)).toBe(55);
  expect(europa.items.find(item => item.answer === "Aston Villa")?.prompt).toBe("2026 · 1");
  expect(europa.items.find(item => item.answer === "Sevilla FC")?.prompt).toBe("2006 · 7");
  expect(replayKnowledge(europa, answers(["Madrid", "Borussia", "Manchester", "Barcelona"])).found).toHaveLength(0);
  expect(replayKnowledge(europa, answers(["Atleti", "FC Séville", "Moenchengladbach", "Spurs", "CSKA Moscou"])).found).toHaveLength(5);
  const world = generateKnowledge("quiz", locale, date, "seed", "world-cup-top-scorers") as QuizChallenge;
  expect(world.seconds).toBe(180);
  expect(world.items.map(item => Number(item.prompt.split(" · ")[1]))).toEqual(goals);
  expect(world.items.find(item => item.answer === "Ronaldo Nazário")?.prompt).toMatch(/ · 15 · 1998$/);
  expect(world.items.find(item => item.answer === "Jürgen Klinsmann")?.prompt).toMatch(/ · 11 · 1990$/);
  expect(replayKnowledge(world, answers(["Müller", "Neymar", "Eusébio"])).found).toHaveLength(0);
  expect(replayKnowledge(world, answers(["Ronaldo", "CR7", "Mbappe", "Gerd Mueller", "Thomas Muller"])).found.map(item => item.answer))
   .toEqual(["Ronaldo Nazário", "Cristiano Ronaldo", "Kylian Mbappé", "Gerd Müller", "Thomas Müller"]);
  for (const quiz of [europa, world]) {
   expect(quiz.cohortKey).toBe(`quiz:${quiz.topic}:v1:${locale}`);
   expect(JSON.stringify(publicChallenge(quiz))).not.toMatch(/"(?:answer|aliases)"/);
   expect(replayKnowledge(quiz, answers(quiz.items.map(item => item.answer)))).toMatchObject({completed:true, success:true, score:1000});
  }
 }
});
it("keeps all 48 Copa América rows in order and only scores the selected edition", () => {
 const years = [1916,1917,1919,1920,1921,1922,1923,1924,1925,1926,1927,1929,1935,1937,1939,1941,1942,1945,1946,1947,1949,1953,1955,1956,1957,1959,1959,1963,1967,1975,1979,1983,1987,1989,1991,1993,1995,1997,1999,2001,2004,2007,2011,2015,2016,2019,2021,2024];
 for (const locale of locales) {
  const c = generateKnowledge("quiz", locale, date, "seed", "copa-america-winners") as QuizChallenge;
  expect(c.items.map(item => Number(item.prompt.slice(0, 4)))).toEqual(years);
  expect(c.seconds).toBe(480);
  expect(c.cohortKey).toBe(`quiz:copa-america-winners:v1:${locale}`);
  expect(c.items.slice(25,27).map(item => item.prompt)).toEqual(["1959 · "+({en:"Argentina",fr:"Argentine",es:"Argentina",de:"Argentinien"}[locale]),"1959 · "+({en:"Ecuador",fr:"Équateur",es:"Ecuador",de:"Ecuador"}[locale])]);
  const action = (id: string, value: string) => ({ kind:"answer", value:editionAnswer(id, value) });
  expect(replayKnowledge(c, [{kind:"answer",value:"Uruguay"}, action("25","Uruguay"), action("26","Argentina"), action("1","6Uruguay")]).found).toHaveLength(0);
  const two = replayKnowledge(c, [action("25","ARG"), action("25","Argentina"), action("26","URU")]);
  expect(two.found.map(item => item.id)).toEqual(["25","26"]);
  const winners = c.items.map(item => editionWinner(item.answer));
  expect(new Set(winners).size).toBe(8);
  expect(winners.filter(winner => winner === winners.at(-1))).toHaveLength(16);
  const perfect = replayKnowledge(c, c.items.map(item => ({kind:"answer",value:item.answer})));
  expect(perfect).toMatchObject({completed:true,success:true,score:1000});
  expect(JSON.stringify(publicChallenge(c))).not.toMatch(/"(?:answer|aliases)"/);
 }
});
it("contains each South American flag once with distinct seeded order and translated country answers", () => {
 for (const locale of locales) {
  const c = generateKnowledge("quiz", locale, date, "first", "flags-south-america") as QuizChallenge;
  const second = generateKnowledge("quiz", locale, date, "second", "flags-south-america") as QuizChallenge;
  expect(c.items.map(item => item.prompt).sort()).toEqual(Array.from({length:12},(_,i)=>String(i+1).padStart(2,"0")));
  expect(c.items.map(item => item.prompt)).not.toEqual(second.items.map(item => item.prompt));
  expect(c.seconds).toBe(90);
  expect(c.cohortKey).toBe(`quiz:flags-south-america:v1:${locale}`);
  expect(replayKnowledge(c, ["Bresil","Equateur","Peru","Guyana","Guyane française"].map(value=>({kind:"answer",value}))).found).toHaveLength(4);
  expect(replayKnowledge(c, c.items.map(item => ({kind:"answer",value:item.answer})))).toMatchObject({completed:true,success:true,score:1000});
  expect(JSON.stringify(publicChallenge(c))).not.toMatch(/"(?:answer|aliases)"/);
 }
});
it("uses the 18 current Bundesliga grounds and separates Southeast Asian capitals from government seats", () => {
 const answers = (values: string[]) => values.map(value => ({kind:"answer" as const, value}));
 const clubs = ["FC Augsburg","1. FC Union Berlin","SV Werder Bremen","Borussia Dortmund","SV Elversberg","Eintracht Frankfurt","SC Freiburg","Hamburger SV","TSG Hoffenheim","1. FC Köln","RB Leipzig","Bayer 04 Leverkusen","1. FSV Mainz 05","Borussia Mönchengladbach","FC Bayern München","SC Paderborn 07","FC Schalke 04","VfB Stuttgart"];
 const cities = ["Bandar Seri Begawan","Phnom Penh","Yakarta","Vientiane","Kuala Lumpur","Naypyidaw","Maynila","Singapur","Krung Thep","Dili","Ha Noi"];
 for (const locale of locales) {
  const league = generateKnowledge("quiz", locale, date, "seed", "bundesliga-clubs-2026-27") as QuizChallenge;
  expect(league.items.map(item => item.answer)).toEqual(clubs);
  expect(league.items.find(item => item.answer === "TSG Hoffenheim")?.prompt).toBe("Sinsheim · SNP Arena");
  expect(league.items.find(item => item.answer === "FC Schalke 04")?.prompt).toBe("Gelsenkirchen · VELTINS-Arena");
  expect(replayKnowledge(league, answers(["Borussia","Hertha Berlin","Wolfsburg","Heidenheim"])).found).toHaveLength(0);
  expect(replayKnowledge(league, answers(["BVB","HSV","S04","Bayern Muenchen","Paderborn"])).found).toHaveLength(5);
  const geography = generateKnowledge("quiz", locale, date, "seed", "capitals-southeast-asia") as QuizChallenge;
  expect(geography.items).toHaveLength(11);
  expect(replayKnowledge(geography, answers(["Putrajaya","Nusantara","Yangon","Ho Chi Minh City"])).found).toHaveLength(0);
  expect(replayKnowledge(geography, answers(cities))).toMatchObject({completed:true,success:true,score:1000});
  for (const quiz of [league, geography]) {
   expect(quiz.cohortKey).toBe(`quiz:${quiz.topic}:v1:${locale}`);
   expect(JSON.stringify(publicChallenge(quiz))).not.toMatch(/"(?:answer|aliases)"/);
   expect(replayKnowledge(quiz, answers(quiz.items.map(item => item.answer)))).toMatchObject({completed:true,success:true,score:1000});
  }
 }
});
it("covers 195 unique countries, explicit regional conventions, all states/capitals and common spelling aliases",()=>{
 const countrySets=expandedQuizTopics.filter(t=>t.id.startsWith("countries-")&&t.id!=="countries-world").flatMap(t=>(data as Record<string,{answer:{en:string}}[]>)[t.id].map(i=>i.answer.en));
 expect(countrySets).toHaveLength(195);expect(new Set(countrySets).size).toBe(195);
 const c=(topic:string)=>generateKnowledge("quiz","fr",date,"seed",topic) as QuizChallenge;
 const world=c("countries-world");expect(world.items).toHaveLength(195);expect(world.items.some(i=>i.answer==="Palestine")).toBe(true);
 expect(replayKnowledge(world,[{kind:"answer",value:"Ivory Coast"},{kind:"answer",value:"Cote d'Ivoire"},{kind:"answer",value:"State of Palestine"}]).found).toHaveLength(2);
 expect(replayKnowledge(c("german-states"),[{kind:"answer",value:"Thueringen"},{kind:"answer",value:"Baden-Wuerttemberg"}]).found).toHaveLength(2);
 expect(replayKnowledge(c("us-state-capitals"),[{kind:"answer",value:"St. Paul"},{kind:"answer",value:"Albany"}]).found).toHaveLength(2);
 expect(c("eu-members").items.some(i=>i.aliases.includes("UK"))).toBe(false);
 expect(()=>validateChallenge({...world,items:[...world.items,...world.items.slice(0,6).map((i,n)=>({...i,id:`extra-${n}`}))]})).toThrow();
});
it("finishes a 195-answer owned server run, keeps its progress and rejects late answers in the longer quiz",async()=>{
 const r=await createRun({game:"quiz",locale:"fr",mode:"practice",category:"countries-world"},who());
 const c=JSON.parse(ownedRun(r.runId,who()).challenge_json) as QuizChallenge;beginRun(r.runId,who());
 for(let i=0;i<c.items.length;i++){vi.setSystemTime(now.getTime()+(i+1)*1000);const d=submitRun(r.runId,who(),{sequence:i,step:{kind:"answer",value:c.items[i].answer}});if(i===10)expect(getRun(r.runId,who()).progress).toMatchObject({found:expect.any(Array),sequence:11});if(i===194)expect(d.completion).toMatchObject({score:1000,success:true,mode:"practice"});}
 expect(database().prepare("SELECT COUNT(*) n FROM results").get()).toMatchObject({n:1});
 const late=await createRun({game:"quiz",locale:"fr",mode:"practice",category:"countries-world"},who("late"));beginRun(late.runId,who("late"));vi.setSystemTime(Date.now()+600001);
 expect(submitRun(late.runId,who("late"),{sequence:0,step:{kind:"answer",value:"France"}}).completion).toMatchObject({score:0,success:false});
});
it("reports per-topic verified newcomers separately from consented Google landings and excludes admins and secrets",async()=>{
 const guest="a".repeat(43),identity=who(guest),topic=expandedQuizTopics.find(t=>t.id==="countries-south-america")!,path=quizTopicPath("fr",topic);
 const request=new NextRequest("http://localhost:3000/api/measurement",{headers:{cookie:`dailygrid-guest=${guest}`,"user-agent":"Mozilla/5.0 Chrome/144",origin:"http://localhost:3000"}});
 const event={id:randomUUID(),name:"page_view",path:path+"?answer=private",locale:"fr"};
 expect(collectMeasurement(request,json({}),{choice:"no",events:[event]}).accepted).toBe(0);
 const response=json({});expect(collectMeasurement(request,response,{choice:"yes",referrer:"https://www.google.com/search?q=private",events:[event]}).accepted).toBe(1);
 const measuredRequest=new NextRequest(request.url,{headers:{cookie:`dailygrid-guest=${guest}; puzzoria-measurement-choice=yes; ${MEASUREMENT_COOKIE}=${response.cookies.get(MEASUREMENT_COOKIE)!.value}`,"user-agent":"Mozilla/5.0 Chrome/144",referer:"http://localhost:3000"+path}});
 const run=await createRun({game:"quiz",locale:"fr",mode:"practice",category:topic.id},identity);beginRun(run.runId,identity);recordMeasuredRun(measuredRequest,run.runId,"run_started");vi.setSystemTime(Date.now()+5000);submitRun(run.runId,identity,{sequence:0,step:{kind:"finish"}});
 const second=await createRun({game:"quiz",locale:"fr",mode:"practice",category:"german-states"},identity);beginRun(second.runId,identity);
 let r=quizAnalytics({days:7},new Date());expect(r.find(t=>t.topic===topic.id&&t.locale==="fr")).toMatchObject({starts:1,finishes:1,players:1,newPlayers:1,googleLandingSessions:1,measuredGoogleNewPlayers:1});
 expect(r.find(t=>t.topic==="german-states"&&t.locale==="fr")).toMatchObject({starts:1,newPlayers:0,finishes:0,meanScore:null});
 expect(quizAnalytics({days:7,interfaceLocale:"de"},new Date()).every(t=>t.googleLandingSessions===0&&t.measuredGoogleNewPlayers===0)).toBe(true);
 database().prepare("INSERT INTO users VALUES(?,?,?,?,?)").run("new-admin","admin","Admin","fixture",now.toISOString());
 database().prepare("UPDATE measurement_sessions SET owner_hash=?").run(digest("u:new-admin"));
 r=quizAnalytics({days:7},new Date());expect(r.every(t=>t.googleLandingSessions===0&&t.measuredGoogleNewPlayers===0)).toBe(true);
 for(const secret of [guest,identity.owner,digest(identity.owner),"private","password","aliases"])expect(JSON.stringify(r)).not.toContain(secret);
 expect(quizAnalytics({days:7,game:"word"},new Date())).toEqual([]);
 expect(measurementPage("/fr/quiz/secret-player-name")).toEqual({page:"/fr/quiz",locale:"fr",game:"quiz",mode:"practice"});
});
it("keeps the v1 answer snapshot reproducibly frozen",()=>{
 expect(createHash("sha256").update(JSON.stringify(data)).digest("hex")).toBe("0f155114bbe31233b9b3988d91f0115a907fcc594b5f6cf8ea2485e843fcab3f");
});
it("preserves first-match and duplicate semantics for saved legacy answer aliases",()=>{
 const c=generateKnowledge("quiz","en",date,"seed","planets") as QuizChallenge;
 c.items[0].aliases.push("legacy shared alias");c.items[1].aliases.push("legacy shared alias");
 expect(replayKnowledge(c,[{kind:"answer",value:"legacy shared alias"},{kind:"answer",value:"LEGACY SHARED ALIAS"}])).toMatchObject({found:[{id:c.items[0].id,answer:c.items[0].answer}],feedback:"duplicate",sequence:2});
});
it("joins trusted page-level Google and playing exports without treating missing top-100 rows as zero or exposing queries",()=>{
 const google={status:"available",timezone:"America/Los_Angeles",breakdowns:{period:{startDate:"2026-10-01",endDate:"2026-10-30"},exhaustive:false,page:{rows:[{key:"https://puzzoria.com/fr/quiz/pays-du-monde",clicks:4,impressions:120,position:14}]},query:{rows:[{key:"PRIVATE QUERY"}]}}};
 const analytics={schema:"puzzoria.analytics",timezone:"UTC",period:{from:date,to:date,privateField:"PRIVATE QUERY"},report:{product:{quizTopics:quizAnalytics({days:30},now)}}};
 const r=quizAcquisitionReport(google,analytics);
 expect(r.rows.find(p=>p.topic==="countries-world"&&p.locale==="fr")?.google).toEqual({clicks:4,impressions:120,position:14,rowReturned:true});
 expect(r.rows.find(p=>p.topic==="countries-africa"&&p.locale==="fr")?.google).toEqual({clicks:null,impressions:null,position:null,rowReturned:false});
 expect(r.rows).toHaveLength(quizTopics.length * locales.length);expect(JSON.stringify(r)).not.toContain("PRIVATE QUERY");
 expect(()=>quizAcquisitionReport(google,{})).toThrow();
});
