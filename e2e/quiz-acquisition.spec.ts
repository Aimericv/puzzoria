import {expect,test} from "@playwright/test";
import {expandedQuizTopics} from "../src/lib/quiz-expansion";
import {quizTopic,quizTopicPath} from "../src/lib/knowledge-catalog";
import {quizCategories,quizCategoryForTopic,quizCategoryPath,quizThemePath,themeForTopic} from "../src/lib/quiz-themes";
import {locales} from "../src/lib/types";
import {kt} from "../src/lib/knowledge-i18n";
import {rt} from "../src/lib/retention-i18n";
import {measurementCopy} from "../src/lib/measurement-i18n";
import {editionCopy, quizSelectionCopy} from "../src/lib/quiz-edition";

const honours = [
 { topic: quizTopic("ballon-dor-winners")!, answer: "CR7" },
 { topic: quizTopic("euro-winners")!, answer: "URSS" },
];

const newTopics = [
 { topic: quizTopic("world-cup-top-scorers")!, answer: "Mbappe", clue: / · 22 · 2018$/ },
 { topic: quizTopic("europa-league-winners")!, answer: "Spurs", clue: /^1972 · 3$/ },
];

const previousTopics = [
 { topic: quizTopic("premier-league-clubs-2026-27")!, answer: "Man Utd", clue: / · Old Trafford$/ },
 { topic: quizTopic("capitals-south-america")!, answer: "Sucre", clue: /[Bb]olivi/ },
];

const olderTopics = [
 { topic: quizTopic("capitals-africa")!, answer: "Sao Tome", clue: / · [\p{L}]$/u },
 { topic: quizTopic("ligue-1-champions")!, answer: "ASSE", clue: /^1956\/57 · 10 / },
];

const newF1AndPrefectureTopics = [quizTopic("f1-world-champions")!, quizTopic("french-department-prefectures")!];

const acquisitionTopics = [
 { topic: quizTopic("countries-central-america")!, answer: "Belice", revealed: "Belmopan" },
 { topic: quizTopic("french-regions-before-2016")!, answer: "PACA", revealed: "Marseille" },
];

const asianCapitalsTopic = quizTopic("capitals-asia")!;

const newBorderAndHostTopics = [quizTopic("countries-bordering-france")!, quizTopic("world-cup-hosts-by-edition")!];

const europeanTopics = [quizTopic("flags-europe")!, quizTopic("french-departments-by-number")!];

const referenceTopics = [
 { topic: quizTopic("world-capitals")!, answer: "Washington DC", clue: /United States|États-Unis|Estados Unidos|Vereinigte Staaten/ },
 { topic: quizTopic("periodic-table-elements")!, answer: "Oganesson", clue: /^118 · Og$/ },
];

const regionalTopics = [
 { topic: quizTopic("bundesliga-clubs-2026-27")!, answer: "S04", clue: /^Gelsenkirchen · VELTINS-Arena$/ },
 { topic: quizTopic("capitals-southeast-asia")!, answer: "Naypyidaw", clue: /Myanmar/ },
];

const southAmericanTopics = [quizTopic("copa-america-winners")!, quizTopic("flags-south-america")!];

const homeQuizLabels = {
 en: { section: "New quizzes", catalogue: "See all quizzes" },
 fr: { section: "Nouveaux quiz", catalogue: "Voir tous les quiz" },
 es: { section: "Nuevos quizzes", catalogue: "Ver todos los quizzes" },
 de: { section: "Neue Quizspiele", catalogue: "Alle Quizspiele ansehen" },
};

test("the French borders worksheet is downloadable from the quiz", async ({page}) => {
 const topic = quizTopic("countries-bordering-france")!;
 const assetPath = "/ressources/fiche-frontieres-francaises.pdf";
 const quizResponse = await page.goto(quizTopicPath("fr", topic));
 expect(await quizResponse!.text()).toContain(`href="${assetPath}"`);

 const section = page.getByRole("region", {name: "Fiche à imprimer"});
 const link = section.getByRole("link", {name: "Télécharger la fiche (PDF)"});
 await expect(link).toHaveAttribute("download", "");
 await expect(link).toHaveAttribute("href", assetPath);
 const response = await page.request.get(assetPath);
 expect(response.ok()).toBe(true);
 expect(response.headers()["content-type"]).toMatch(/^application\/pdf\b/);
 expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");

 await page.goto(quizTopicPath("en", topic));
 await expect(page.locator(`a[href="${assetPath}"]`)).toHaveCount(0);
});

for(const locale of locales){
 test(`home quiz discovery in ${locale}: visible cards and catalogue navigation`, async ({page}) => {
  const home = `/${locale}`;
  const catalogue = `${home}/quiz`;
  const copy = homeQuizLabels[locale];
  const response = await page.goto(home);
  const quizMenu = page.getByRole("navigation", {name:"Puzzoria"}).getByRole("link", {name:"Quiz", exact:true});
  const section = page.getByRole("region", {name:copy.section});
  const seeAll = section.getByRole("link", {name:copy.catalogue});
  await expect(quizMenu).toHaveAttribute("href", catalogue);
  await expect(quizMenu).toBeInViewport();
  await expect(seeAll).toHaveAttribute("href", catalogue);
  const cards = section.locator(".quiz-topic-card");
  await expect(cards).toHaveCount(4);
  const latest = [...acquisitionTopics.map(({topic}) => topic), asianCapitalsTopic, newF1AndPrefectureTopics[0]];
  const html = await response!.text();
  for (const [index, topic] of latest.entries()) {
   const path = quizTopicPath(locale, topic);
   await expect(cards.nth(index)).toHaveAttribute("href", path);
   await expect(cards.nth(index)).toContainText(topic.title[locale]);
   expect(html).toContain(`href="${path}"`);
  }
  await page.getByRole("button", {name:measurementCopy(locale).decline, exact:true}).click();
  await expect(cards.first()).toBeInViewport();
  for (const topic of newF1AndPrefectureTopics) {
   await cards.filter({hasText:topic.title[locale]}).click();
   await expect(page.getByRole("heading", {name:topic.title[locale], exact:true, level:1})).toBeVisible();
   await expect(quizMenu).toHaveAttribute("aria-current", "location");
   await page.goto(home);
  }
  await seeAll.click();
  await expect(page).toHaveURL(new URL(catalogue, page.url()).href);
  await expect(page.locator('[data-quiz-catalogue] a')).toHaveCount(quizCategories.length);
  await expect(page.locator('[data-quiz-catalogue]')).toBeInViewport({ratio:1});
  await expect(page.locator('[data-game-root]')).toHaveCount(0);
  await page.goto(home);
  await quizMenu.click();
  await expect(page).toHaveURL(new URL(catalogue, page.url()).href);
  await expect(quizMenu).toHaveAttribute("aria-current", "page");
  for (const card of await page.locator('[data-quiz-catalogue] a').all()) await expect(card).toBeInViewport({ratio:1});
 });
 test(`quiz acquisition pages in ${locale}: all new pages have useful server HTML, matching metadata and translated links`,async({browser,baseURL})=>{
  test.setTimeout(180000);
  const context=await browser.newContext({baseURL,javaScriptEnabled:false});const page=await context.newPage();
  try{
   await page.goto(`/${locale}/quiz`);
   await expect(page.locator('[data-quiz-catalogue] a')).toHaveCount(quizCategories.length);
   await expect(page.locator('.quiz-topic-card')).toHaveCount(0);
   for (const category of quizCategories) {
    const path = quizCategoryPath(locale, category);
    await expect(page.locator(`[data-quiz-catalogue] a[href="${path}"]`)).toBeVisible();
    await page.goto(path);
    await expect(page.locator('.quiz-theme-card, [data-quiz-category] .quiz-topic-card')).toHaveCount(category.topics.length);
    for (const topic of category.topics) await expect(page.locator(`.quiz-topic-card[href="${quizTopicPath(locale, topic)}"]`)).toBeVisible();
    await page.goto(`/${locale}/quiz`);
   }
   for(const topic of [...acquisitionTopics.map(({topic}) => topic), asianCapitalsTopic, ...expandedQuizTopics, ...southAmericanTopics, ...europeanTopics, ...newBorderAndHostTopics, ...newF1AndPrefectureTopics, ...[...honours, ...referenceTopics, ...regionalTopics, ...newTopics, ...previousTopics, ...olderTopics].map(entry => entry.topic)]){
    const response=await page.goto(quizTopicPath(locale,topic));expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveText(topic.title[locale]);await expect(page).toHaveTitle(new RegExp('Puzzoria'));
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content',topic.description[locale]);
    await expect(page.locator('[data-quiz-scope]')).toHaveText(topic.scope![locale]);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href',new RegExp(quizTopicPath(locale,topic)+'$'));
    for(const other of locales)await expect(page.locator(`link[hreflang="${other}"]`)).toHaveAttribute('href',new RegExp(quizTopicPath(other,topic)+'$'));
    await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute('href',new RegExp(quizTopicPath('en',topic)+'$'));
    await expect(page.locator('.quiz-topics a[href="/'+locale+'/quiz"]')).toBeVisible();
    expect(await page.locator('.quiz-topics .quiz-topic-card').count()).toBeGreaterThan(0);
   }
  }finally{await context.close();}
 });
 for (const {topic, answer, revealed} of acquisitionTopics) {
  test(`new acquisition quiz ${topic.id} in ${locale}: input, correction and related link`, async ({page}) => {
   const copy = kt(locale);
   const path = quizTopicPath(locale, topic);
   const response = await page.goto(path);
   expect(response?.status()).toBe(200);
   await expect(page.getByRole("heading", {name:topic.title[locale], exact:true})).toBeVisible();
   await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute("href", new RegExp(path + "$"));
   await expect(page.locator('head meta[name="description"]')).toHaveAttribute("content", topic.description[locale]);
   const related = quizTopic(topic.id === "countries-central-america" ? "countries-north-america" : "french-regions")!;
   await expect(page.locator(`a[href="${quizTopicPath(locale, related)}"]`).first()).toBeVisible();
   await page.getByRole("button", {name:measurementCopy(locale).decline, exact:true}).click();
   const game = page.locator('[data-knowledge-game="quiz"]');
   await game.getByRole("button", {name:copy.start, exact:true}).click();
   await expect(game.locator("[data-quiz-item]")).toHaveCount(topic.count);
   const input = game.getByRole("textbox", {name:copy.answer, exact:true});
   await expect(input).toBeInViewport();
   await input.fill(answer);
   await input.press("Enter");
   await expect(game.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "1");
   await expect(game.locator(".knowledge-answer-row.found")).toContainText(revealed);
   expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
   page.once("dialog", dialog => dialog.accept());
   await game.getByRole("button", {name:copy.finish, exact:true}).click();
   await expect(game.locator('[data-result-metrics="quiz"]')).toContainText(`1/${topic.count}`);
  });
 }
 test(`Asian capitals in ${locale}: accept a spelling variant and review a partial result`, async ({page}) => {
  const copy = kt(locale);
  await page.goto(quizTopicPath(locale, asianCapitalsTopic));
  await page.getByRole("button", {name:measurementCopy(locale).decline, exact:true}).click();
  const game = page.locator('[data-knowledge-game="quiz"]');
  await game.getByRole("button", {name:copy.start, exact:true}).click();
  await expect(game.locator("[data-quiz-item]")).toHaveCount(48);
  const input = game.getByRole("textbox", {name:copy.answer, exact:true});
  await expect(input).toBeInViewport();
  await input.fill("Naypyidaw");
  await input.press("Enter");
  await expect(game.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "1");
  await expect(game.locator(".knowledge-answer-row.found")).toContainText("Nay Pyi Taw");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  page.once("dialog", dialog => dialog.accept());
  await game.getByRole("button", {name:copy.finish, exact:true}).click();
  await expect(game.locator('[data-result-metrics="quiz"]')).toContainText("1/48");
  await expect(game.locator("[data-quiz-item]").last()).toContainText(/Sana|Saná/);
 });
 test(`195-country quiz in ${locale}: start, manual answer, reload, finish, share and same-topic replay`,async({page},info)=>{
  const topic=expandedQuizTopics.find(t=>t.id==='countries-world')!,m=kt(locale);
  await page.goto(quizTopicPath(locale,topic));await page.getByRole('button',{name:measurementCopy(locale).decline,exact:true}).click();const game=page.locator('[data-knowledge-game="quiz"]');
  await game.getByRole('button',{name:m.start,exact:true}).click();await expect(game.locator('[data-quiz-item]')).toHaveCount(195);
  await expect(game.locator('.knowledge-form-clock')).toHaveText(/09:\d{2}/);
  const input=game.getByLabel(m.answer,{exact:true});await input.fill('USA');await game.getByRole('button',{name:m.submit,exact:true}).click();
  await expect(game.locator('.knowledge-answer-row.found')).toHaveCount(1);await page.reload();await expect(game.locator('.knowledge-answer-row.found')).toHaveCount(1);
  await game.locator('[data-quiz-item]').last().scrollIntoViewIfNeeded();await expect(input).toBeInViewport();
  await game.locator('.knowledge-scoreboard').scrollIntoViewIfNeeded();await page.screenshot({path:`test-results/quiz-expansion-${locale}-${info.project.name}.png`});
  page.once('dialog',d=>d.accept());await game.getByRole('button',{name:m.finish,exact:true}).click();
  const result=game.locator('.completion-panel');await expect(result).toBeVisible();await expect(result.locator('[data-result-metrics="quiz"]')).toContainText('1/195');
  await result.locator('.share-button').click();await expect(result.locator('.share-text textarea')).toHaveValue(new RegExp(quizTopicPath(locale,topic)));
  const previous=await page.locator('[data-game-root]').getAttribute('data-challenge-id');
  await result.getByRole('button',{name:rt(locale).playAgain,exact:true}).click();await expect(page.locator('[data-game-root]')).not.toHaveAttribute('data-challenge-id',previous!);
  await expect(page).toHaveURL(new RegExp(quizTopicPath(locale,topic)+'$'));await expect(game.locator('.knowledge-start')).toContainText('195');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 });
 test(`copa-america-winners in ${locale}: distinct 1959 editions, keyboard entry and correction`, async ({page}) => {
  const topic = southAmericanTopics[0], copy = kt(locale);
  const theme = quizThemePath(locale, themeForTopic(topic.id)!);
  await page.goto(theme);
  await page.getByRole("button", {name:measurementCopy(locale).decline, exact:true}).click();
  await page.locator(`.quiz-theme-card[href="${quizTopicPath(locale,topic)}"]`).click();
  const game = page.locator('[data-knowledge-game="quiz"]');
  await game.getByRole("button", {name:copy.start, exact:true}).click();
  const rows = game.locator("[data-quiz-item]");
  await expect(rows).toHaveCount(48);
  await expect(rows.first()).toContainText("1916");
  await expect(rows.last()).toContainText("2024");
  await game.getByRole("button", {name:editionCopy.next[locale], exact:true}).click();
  await expect(game.locator("[data-active-edition]")).toContainText("1917");
  const input = game.getByRole("textbox", {name:new RegExp(copy.answer)});
  const second1959 = rows.filter({hasText:/1959 · .*cua|1959 · Équa/});
  await second1959.click();
  await expect(second1959).toHaveAttribute("aria-pressed", "true");
  await expect(input).toBeInViewport();
  await input.fill("Argentina");
  await input.press("Enter");
  await expect(game.getByRole("status").filter({hasText:copy.unknown})).toBeVisible();
  await expect(game.getByRole("progressbar")).toHaveAttribute("aria-valuenow","0");
  await input.fill("URU");
  await input.press("Enter");
  await expect(second1959).toContainText("Uruguay");
  await expect(game.locator("[data-active-edition]")).toContainText("1963");
  await rows.filter({hasText:/1959 · Argent/}).click();
  await input.fill("ARG");
  await input.press("Enter");
  await expect(game.getByRole("progressbar")).toHaveAttribute("aria-valuenow","2");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  page.once("dialog", dialog => dialog.accept());
  await game.getByRole("button", {name:copy.finish, exact:true}).click();
  await expect(game.locator('[data-result-metrics="quiz"]')).toContainText("2/48");
  await expect(rows.last()).toContainText(/Argent/);
  await expect(rows.last()).not.toContainText(/E47:/);
 });
 test(`f1-world-champions in ${locale}: complete career clues, recent champions and ambiguous surnames`, async ({page}) => {
  const topic=newF1AndPrefectureTopics[0], copy=kt(locale);
  await page.goto(quizTopicPath(locale,topic));
  await page.getByRole("button", {name:measurementCopy(locale).decline, exact:true}).click();
  const game=page.locator('[data-knowledge-game="quiz"]');
  await game.getByRole("button",{name:copy.start,exact:true}).click();
  const input=game.getByLabel(copy.answer,{exact:true});
  const rows=game.locator("[data-quiz-item]");
  await expect(rows).toHaveCount(36);
  await expect(rows.first()).toContainText("1950");
  await expect(rows.last()).toContainText("2026");
  await rows.last().scrollIntoViewIfNeeded();
  await expect(input).toBeInViewport();
  await input.fill("Hill");
  await input.press("Enter");
  await expect(game.getByRole("status").filter({hasText:copy.unknown})).toBeVisible();
  await input.fill("Antonelli");
  await input.press("Enter");
  await expect(rows.last()).toContainText("Kimi Antonelli");
  await input.fill("Graham Hill");
  await input.press("Enter");
  await expect(game.getByRole("progressbar")).toHaveAttribute("aria-valuenow","2");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  page.once("dialog",dialog=>dialog.accept());
  await game.getByRole("button",{name:copy.finish,exact:true}).click();
  await expect(game.locator('[data-result-metrics="quiz"]')).toContainText("2/36");
 });
 test(`french-department-prefectures in ${locale}: official chief towns including Corsica and overseas`, async ({page}) => {
  const topic=newF1AndPrefectureTopics[1], copy=kt(locale);
  await page.goto(quizTopicPath(locale,topic));
  await page.getByRole("button", {name:measurementCopy(locale).decline, exact:true}).click();
  const game=page.locator('[data-knowledge-game="quiz"]');
  await game.getByRole("button",{name:copy.start,exact:true}).click();
  const input=game.getByRole("textbox",{name:new RegExp(copy.answer)});
  const rows=game.locator("[data-quiz-item]");
  await expect(rows).toHaveCount(101);
  await rows.filter({hasText:/^95 ·/}).click();
  await expect(input).toBeInViewport();
  await input.fill("Cergy");
  await input.press("Enter");
  await expect(game.getByRole("status").filter({hasText:copy.unknown})).toBeVisible();
  await input.fill("Pontoise");
  await input.press("Enter");
  await expect(game.getByRole("progressbar")).toHaveAttribute("aria-valuenow","1");
  await rows.filter({hasText:/^971 ·/}).click();
  await input.fill("Basse Terre");
  await input.press("Enter");
  await expect(game.getByRole("progressbar")).toHaveAttribute("aria-valuenow","2");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  page.once("dialog",dialog=>dialog.accept());
  await game.getByRole("button",{name:copy.finish,exact:true}).click();
  await expect(game.locator('[data-result-metrics="quiz"]')).toContainText("2/101");
  await expect(rows.filter({hasText:/^2A ·/})).toContainText("Ajaccio");
 });
 test(`countries-bordering-france in ${locale}: overseas clues, aliases and review`, async ({page}) => {
  const topic=newBorderAndHostTopics[0], copy=kt(locale);
  await page.goto(quizTopicPath(locale,topic));
  await page.getByRole("button", {name:measurementCopy(locale).decline, exact:true}).click();
  const game=page.locator('[data-knowledge-game="quiz"]');
  await game.getByRole("button",{name:copy.start,exact:true}).click();
  const input=game.getByLabel(copy.answer,{exact:true});
  const rows=game.locator("[data-quiz-item]");
  await expect(rows).toHaveCount(11);
  for(const [clue,value] of [["Oyapock","Bresil"],["Maroni","Surinam"],["Saint Martin|Saint-Martin|San Martín","Sint Maarten"]]) {
   const row=rows.filter({hasText:new RegExp(clue)});
   await expect(row).toBeVisible();
   await input.fill(value);
   await input.press("Enter");
   await expect(row).toHaveClass(/found/);
  }
  await expect(game.getByRole("progressbar")).toHaveAttribute("aria-valuenow","3");
  page.once("dialog",dialog=>dialog.accept());
  await game.getByRole("button",{name:copy.finish,exact:true}).click();
  await expect(game.locator('[data-result-metrics="quiz"]')).toContainText("3/11");
 });
 test(`world-cup-hosts-by-edition in ${locale}: distinct co-hosts and future roles`, async ({page}) => {
  const topic=newBorderAndHostTopics[1], copy=kt(locale);
  await page.goto(quizTopicPath(locale,topic));
  await page.getByRole("button", {name:measurementCopy(locale).decline, exact:true}).click();
  const game=page.locator('[data-knowledge-game="quiz"]');
  await game.getByRole("button",{name:copy.start,exact:true}).click();
  const input=game.getByRole("textbox",{name:new RegExp(copy.answer)});
  const rows=game.locator("[data-quiz-item]");
  await expect(rows).toHaveCount(33);
  await expect(rows.filter({hasText:/^2030 · (Upcoming|À venir|Próximo|Geplant)/})).toHaveCount(6);
  const yokohama=rows.filter({hasText:/^2002 · Yokohama/});
  await yokohama.click();
  await input.fill("South Korea");
  await input.press("Enter");
  await expect(game.getByRole("status").filter({hasText:copy.unknown})).toBeVisible();
  await input.fill("Japan");
  await input.press("Enter");
  await expect(yokohama).toHaveClass(/found/);
  const future=rows.filter({hasText:/^2030.*(?:Lisbon|Lisboa|Lissabon)/});
  await future.click();
  await expect(input).toBeInViewport();
  await input.fill("Portugal");
  await input.press("Enter");
  await expect(future).toHaveClass(/found/);
  await expect(game.getByRole("progressbar")).toHaveAttribute("aria-valuenow","2");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  page.once("dialog",dialog=>dialog.accept());
  await game.getByRole("button",{name:copy.finish,exact:true}).click();
  await expect(game.locator('[data-result-metrics="quiz"]')).toContainText("2/33");
  await expect(rows.last()).toContainText(/Saudi|saoudite|Saudí|Saudita/);
 });
 test(`flags-europe in ${locale}: visual clue, targeted answer and learning review`, async ({page}) => {
  const topic = europeanTopics[0], copy = kt(locale);
  const path = quizTopicPath(locale, topic);
  await page.goto(quizThemePath(locale, themeForTopic(topic.id)!));
  await page.getByRole("button", {name:measurementCopy(locale).decline, exact:true}).click();
  await page.locator(`.quiz-theme-card[href="${path}"]`).click();
  const game = page.locator('[data-knowledge-game="quiz"]');
  await expect(game.locator(".knowledge-flag-grid img")).toHaveCount(0);
  await game.getByRole("button", {name:copy.start, exact:true}).click();
  const flags = game.locator(".knowledge-flag-grid");
  await expect(flags.locator("img")).toHaveCount(44);
  const active = game.locator("[data-active-quiz-clue] img");
  const original = await active.getAttribute("src");
  await game.getByRole("button", {name:quizSelectionCopy(topic.id)!.next[locale], exact:true}).click();
  await expect(active).not.toHaveAttribute("src",original!);
  const france = flags.getByRole("button").filter({has:page.locator('img[src="/flags/europe/13.svg"]')});
  await france.click();
  await expect(france).toHaveAttribute("aria-pressed","true");
  await expect(active).toHaveAttribute("src","/flags/europe/13.svg");
  await expect(active).toHaveAttribute("alt", /\S.{8,}/);
  await expect.poll(() => active.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  const input = game.getByRole("textbox",{name:new RegExp(copy.answer)});
  await expect(input).toBeInViewport();
  await input.fill("Poland");
  await input.press("Enter");
  await expect(game.getByRole("status").filter({hasText:copy.unknown})).toBeVisible();
  await expect(game.getByRole("progressbar")).toHaveAttribute("aria-valuenow","0");
  await input.fill("France");
  await input.press("Enter");
  await expect(game.getByRole("progressbar")).toHaveAttribute("aria-valuenow","1");
  await expect(game.locator("[data-flag-review]")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  page.once("dialog", dialog => dialog.accept());
  await game.getByRole("button", {name:copy.finish, exact:true}).click();
  await expect(game.locator('[data-result-metrics="quiz"]')).toContainText("1/44");
  await expect(game.locator("[data-flag-review] li")).toHaveCount(6);
  await expect(flags.locator(".missed")).toHaveCount(43);
 });
 test(`french-departments-by-number in ${locale}: Corsican and overseas codes, held input and correction`, async ({page}) => {
  const topic = europeanTopics[1], copy = kt(locale);
  await page.goto(quizTopicPath(locale, topic));
  await page.getByRole("button", {name:measurementCopy(locale).decline, exact:true}).click();
  const game = page.locator('[data-knowledge-game="quiz"]');
  await game.getByRole("button", {name:copy.start, exact:true}).click();
  const rows = game.locator("[data-quiz-item]");
  await expect(rows).toHaveCount(101);
  const input = game.getByRole("textbox",{name:new RegExp(copy.answer)});
  await game.getByRole("button", {name:"2A", exact:true}).click();
  await expect(game.locator("[data-active-quiz-clue]")).toContainText("2A");
  await input.fill("Haute Corse");
  await input.press("Enter");
  await expect(game.getByRole("status").filter({hasText:copy.unknown})).toBeVisible();
  await input.fill("Corse du Sud");
  await input.press("Enter");
  await expect(game.getByRole("progressbar")).toHaveAttribute("aria-valuenow","1");
  await expect(game.locator("[data-active-quiz-clue]")).toContainText("2B");
  await game.getByRole("button", {name:"976", exact:true}).click();
  await expect(input).toBeInViewport();
  await input.fill("Mayotte");
  await input.press("Enter");
  await expect(game.getByRole("progressbar")).toHaveAttribute("aria-valuenow","2");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  page.once("dialog", dialog => dialog.accept());
  await game.getByRole("button", {name:copy.finish, exact:true}).click();
  await expect(game.locator('[data-result-metrics="quiz"]')).toContainText("2/101");
  await expect(rows.filter({hasText:"973"})).toContainText("Guyane");
 });
 test(`flags-south-america in ${locale}: local images, named answers and learning review`, async ({page}) => {
  const topic = southAmericanTopics[1], copy = kt(locale);
  const theme = quizThemePath(locale, themeForTopic(topic.id)!);
  await page.goto(theme);
  await page.getByRole("button", {name:measurementCopy(locale).decline, exact:true}).click();
  await page.locator(`.quiz-theme-card[href="${quizTopicPath(locale,topic)}"]`).click();
  const game = page.locator('[data-knowledge-game="quiz"]');
  await expect(game.locator(".knowledge-flag-grid img")).toHaveCount(0);
  await game.getByRole("button", {name:copy.start, exact:true}).click();
  const images = game.locator(".knowledge-flag-grid img");
  await expect(images).toHaveCount(12);
  await expect(images.first()).toBeVisible();
  const imagesLoaded = () => images.evaluateAll(nodes => nodes.every(node =>
    node instanceof HTMLImageElement && node.naturalWidth>0 && node.alt.length>12 &&
    /^\/flags\/south-america\/\d{2}\.svg$/.test(node.getAttribute("src")??""),
  ));
  await images.last().scrollIntoViewIfNeeded();
  await expect.poll(imagesLoaded).toBe(true);
  const input = game.getByLabel(copy.answer,{exact:true});
  await expect(input).toBeInViewport();
  await input.fill("Bresil");
  await input.press("Enter");
  await expect(game.getByRole("progressbar")).toHaveAttribute("aria-valuenow","1");
  await expect(game.locator("[data-flag-review]")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  page.once("dialog", dialog => dialog.accept());
  await game.getByRole("button", {name:copy.finish, exact:true}).click();
  await expect(game.locator('[data-result-metrics="quiz"]')).toContainText("1/12");
  await expect(game.locator("[data-flag-review] li")).toHaveCount(3);
  await expect(game.locator("[data-flag-review] li").first()).toContainText(/Venezuela/);
 });
 for (const {topic, answer, clue} of [...referenceTopics, ...regionalTopics, ...newTopics, ...previousTopics, ...olderTopics]) {
  test(`${topic.id} in ${locale}: clues, sticky answer input, progress and correction`, async ({page}) => {
   const copy = kt(locale);
   const theme = themeForTopic(topic.id);
   const path = quizTopicPath(locale, topic);
   await page.goto(quizCategoryPath(locale, quizCategoryForTopic(topic.id)!));
   await page.getByRole("button", {name:measurementCopy(locale).decline, exact:true}).click();
   await page.locator(`${theme ? ".quiz-theme-card" : ".quiz-topic-card"}[href="${path}"]`).click();
   await expect(page).toHaveURL(new URL(path, page.url()).href);
   const game = page.locator('[data-knowledge-game="quiz"]');
   await game.getByRole("button", {name:copy.start, exact:true}).click();
   const rows = game.locator("[data-quiz-item]");
   await expect(rows).toHaveCount(topic.count);
   await expect(rows.locator(".knowledge-clue").filter({hasText:clue}).first()).toBeVisible();
   const input = game.getByLabel(copy.answer, {exact:true});
   if (topic.count > 16) {
    await rows.last().scrollIntoViewIfNeeded();
    await expect(input).toBeInViewport();
   }
   await input.fill(answer);
   await game.getByRole("button", {name:copy.submit, exact:true}).click();
   await expect(game.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "1");
   expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
   page.once("dialog", dialog => dialog.accept());
   await game.getByRole("button", {name:copy.finish, exact:true}).click();
   await expect(game.locator('[data-result-metrics="quiz"]')).toContainText(`1/${topic.count}`);
   await expect(game.locator("[data-quiz-item].missed")).toHaveCount(topic.count - 1);
  });
 }
 test(`football honours in ${locale}: theme links, accepted answers and on-screen correction`, async ({page}) => {
  const copy = kt(locale);
  const theme = themeForTopic("ballon-dor-winners")!;
  await page.goto(quizThemePath(locale, theme));
  await page.getByRole("button", {name:measurementCopy(locale).decline, exact:true}).click();
  for (const {topic, answer} of honours) {
   const path = quizTopicPath(locale, topic);
   await page.locator(`.quiz-theme-card[href="${path}"]`).click();
   await expect(page).toHaveURL(new URL(path, page.url()).href);
   const game = page.locator('[data-knowledge-game="quiz"]');
   await game.getByRole("button", {name:copy.start, exact:true}).click();
   await expect(game.locator("[data-quiz-item]")).toHaveCount(topic.count);
   await game.getByLabel(copy.answer, {exact:true}).fill(answer);
   await game.getByRole("button", {name:copy.submit, exact:true}).click();
   await expect(game.locator("[data-quiz-item].found")).toHaveCount(1);
   page.once("dialog", dialog => dialog.accept());
   await game.getByRole("button", {name:copy.finish, exact:true}).click();
   await expect(game.locator('[data-result-metrics="quiz"]')).toContainText(`1/${topic.count}`);
   await expect(game.locator("[data-quiz-item].missed")).toHaveCount(topic.count - 1);
   expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
   await page.goto(quizThemePath(locale, theme));
  }
 });
}
