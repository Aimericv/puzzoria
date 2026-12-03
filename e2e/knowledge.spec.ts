import { expect, test } from "@playwright/test";
import { kt } from "../src/lib/knowledge-i18n";
import { quizTopics, quizTopicPath } from "../src/lib/knowledge-catalog";
import { footballPlayers } from "../src/lib/server/knowledge-content";
import { clubBadge } from "../src/lib/football-badges";
import { rt } from "../src/lib/retention-i18n";
import { practicePath } from "../src/lib/play-path";
import { locales } from "../src/lib/types";
import { recordUnhandledRejections, unhandledRejections } from "./browser-errors";
import { measurementCopy } from "../src/lib/measurement-i18n";

test("short quizzes fit with the controls and every answer in view", async ({ page }, info) => {
  const locale = "fr";
  const copy = kt(locale);
  const topic = quizTopics.find(entry => entry.id === "planets")!;
  await page.addInitScript(() => localStorage.setItem("puzzoria:measurement-choice", "no"));
  await page.goto(quizTopicPath(locale, topic));
  const game = page.locator('[data-knowledge-game="quiz"]');
  const start = game.getByRole("button", { name: copy.start, exact: true });
  await expect(start).toBeInViewport({ ratio: 1 });
  await start.click();
  const input = game.getByRole("textbox", { name: copy.answer });
  await expect(input).toBeInViewport({ ratio: 1 });
  await expect(game.getByRole("region", { name: copy.solution })).toBeInViewport({ ratio: 1 });
  await expect(game.getByRole("button", { name: copy.finish, exact: true })).toBeInViewport({ ratio: 1 });
  await expect(game.locator(".knowledge-form-clock")).toHaveCount(1);
  await page.screenshot({path:`test-results/quiz-layout-short-${info.project.name}.png`});
});

test("long quiz clues browse independently of answer, clock and score", async ({ page }, info) => {
  const locale = "de";
  const copy = kt(locale);
  const topic = quizTopics.find(entry => entry.id === "french-department-prefectures")!;
  await page.goto(quizTopicPath(locale, topic));
  await page.getByRole("button", { name: measurementCopy(locale).decline, exact: true }).click();
  const game = page.locator('[data-knowledge-game="quiz"]');
  await game.getByRole("button", { name: copy.start, exact: true }).click();
  const input = game.getByRole("textbox", { name: new RegExp(copy.answer) });
  const answers = game.getByRole("region", { name: copy.solution });
  await expect(answers).toBeInViewport({ ratio: 1 });
  const originalViewportScroll = await page.evaluate(() => window.scrollY);
  await answers.evaluate(element => { element.scrollTop = element.scrollHeight; });
  const last = answers.locator("[data-quiz-item]").last();
  await expect(last).toBeInViewport({ ratio: 1 });
  expect(await page.evaluate(() => window.scrollY)).toBe(originalViewportScroll);
  await last.click();
  await expect(last).toHaveAttribute("aria-pressed", "true");
  await expect(input).toBeFocused();
  for (const control of [input, game.locator(".knowledge-scoreboard"), game.getByRole("progressbar")]) {
    await expect(control).toBeInViewport({ ratio: 1 });
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(() => innerWidth));
  await page.screenshot({path:`test-results/quiz-layout-long-${info.project.name}.png`});
});

for(const locale of locales) {
  test(`timed quiz in ${locale}: explicit start, accepted answers, reload, reveal, sharing and replay`,async({page},info)=>{
    const m=kt(locale), topic=quizTopics.find(t=>t.id==="planets")!;
    await recordUnhandledRejections(page);
    await page.goto(quizTopicPath(locale,topic));
    const game=page.locator('[data-knowledge-game="quiz"]');
    await expect(page.locator("h1")).toHaveText(topic.title[locale]);
    await expect(game.locator('[data-quiz-item]')).toHaveCount(0);
    const canonical=await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toContain(quizTopicPath(locale,topic));
    expect(await page.locator('link[rel="alternate"][hreflang]').count()).toBe(5);
    await game.getByRole("button",{name:m.start,exact:true}).click();
    await expect(game.locator('[data-quiz-item]')).toHaveCount(8);
    await game.locator('.knowledge-scoreboard').scrollIntoViewIfNeeded();
    await page.screenshot({path:`test-results/quiz-active-${locale}-${info.project.name}.png`});
    const input=game.getByLabel(m.answer,{exact:true});
    await game.locator('[data-quiz-item]').last().scrollIntoViewIfNeeded();
    await expect(input).toBeInViewport();await expect(game.locator('.knowledge-form-clock')).toBeInViewport();
    await input.fill("Mercury");
    // JetPunk-style automatic acceptance, without requiring a submit click.
    await expect(game.locator('[data-quiz-item="0"]')).toHaveClass(/found/);
    await page.reload();
    await expect(game.locator('[data-quiz-item="0"]')).toHaveClass(/found/);
    await input.fill("Venus");await game.getByRole("button",{name:m.submit,exact:true}).click();
    await expect(game.locator('[data-quiz-item="1"]')).toHaveClass(/found/);
    page.once("dialog",dialog=>dialog.accept());await game.getByRole("button",{name:m.finish,exact:true}).click();
    const result=game.locator(".completion-panel");await expect(result).toBeVisible();
    await expect(result.locator('[data-result-metrics="quiz"]')).toContainText("2/8");
    await expect(game.locator('[data-quiz-item]')).toHaveCount(8);
    await expect(game.locator('[data-quiz-item="2"]')).toHaveClass(/missed/);
    await expect(result.locator(".result-top-actions")).toBeVisible();
    await result.locator(".share-button").click();
    await expect(result.locator(".share-text textarea")).toHaveValue(new RegExp(quizTopicPath(locale,topic)));
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    await page.screenshot({path:`test-results/quiz-${locale}-${info.project.name}.png`,fullPage:true});
    const id=await page.locator('[data-game-root]').getAttribute("data-challenge-id");
    await result.getByRole("button",{name:rt(locale).playAgain,exact:true}).click();
    await expect(page.locator('[data-game-root]')).not.toHaveAttribute("data-challenge-id",id!);
    await expect(page.locator('[data-knowledge-game="quiz"] .knowledge-start')).toBeVisible();
    expect(await unhandledRejections(page)).toEqual([]);
  });
  test(`football in ${locale}: complete career, attempts, saved result and spoiler-free sharing`,async({page},info)=>{
    const m=kt(locale);await recordUnhandledRejections(page);
    await page.goto(practicePath(locale,"football"));const game=page.locator('[data-knowledge-game="football"]');
    await expect(game.locator(".football-timeline")).toHaveCount(0);
    await game.getByRole("button",{name:m.start,exact:true}).click();
    await expect(game.locator(".football-timeline")).toBeVisible();
    const clubs=await game.locator(".football-timeline strong").allTextContents();
    const firstStop=await game.locator('.football-timeline li').nth(0).boundingBox(),secondStop=await game.locator('.football-timeline li').nth(1).boundingBox();
    expect(secondStop!.x).toBeGreaterThan(firstStop!.x);expect(Math.abs(secondStop!.y-firstStop!.y)).toBeLessThan(2);
    await game.locator('.knowledge-scoreboard').scrollIntoViewIfNeeded();
    await page.screenshot({path:`test-results/football-active-${locale}-${info.project.name}.png`});
    const badges=game.locator('.football-club-badge');
    await expect(badges).toHaveCount(clubs.filter(club=>clubBadge(club)).length);
    await expect.poll(()=>badges.evaluateAll(images=>images.every(image=>(image as HTMLImageElement).complete&&(image as HTMLImageElement).naturalWidth>0))).toBe(true);
    await expect(game.locator('.football-club-name-hidden')).toHaveCount(clubs.filter(club=>clubBadge(club)).length);
    await game.getByRole('button',{name:m.showClubNames,exact:true}).click();
    await expect(game.locator('.football-club-name-hidden')).toHaveCount(0);
    await game.getByRole('button',{name:m.hideClubNames,exact:true}).click();
    const player=footballPlayers.find(p=>JSON.stringify(p.clubs.map(c=>c.club))===JSON.stringify(clubs));expect(player).toBeDefined();
    const input=game.getByLabel(m.player,{exact:true});await input.fill("A wrong name");
    await game.getByRole("button",{name:m.submit,exact:true}).click();
    await expect(game.locator(".football-guesses li")).toHaveCount(1);
    await page.reload();await expect(game.locator(".football-guesses li")).toHaveCount(1);
    await input.fill(player!.aliases[0]);await game.getByRole("button",{name:m.submit,exact:true}).click();
    const result=game.locator(".completion-panel");await expect(result).toBeVisible();
    await expect(result.locator(".football-reveal")).toContainText(player!.name);
    await expect(result.locator('[data-result-metrics="football"]')).toContainText("2/6");
    await expect(game.locator(".football-timeline")).toBeVisible();
    await result.locator(".share-button").click();
    await expect(result.locator(".share-text")).toBeVisible();
    await expect(result.locator(".share-text")).not.toContainText(player!.name);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    await page.screenshot({path:`test-results/football-${locale}-${info.project.name}.png`,fullPage:true});
    expect(await unhandledRejections(page)).toEqual([]);
  });
}

test('football keeps club names usable when badge loading fails',async({page})=>{
  await page.addInitScript(()=>localStorage.setItem('puzzoria:measurement-choice','no'));
  await page.route('**/club-badges/*.svg',route=>route.abort());
  await page.goto(practicePath('fr','football'));
  const game=page.locator('[data-knowledge-game="football"]');
  await game.getByRole('button',{name:kt('fr').start,exact:true}).click();
  await expect(game.locator('.football-timeline')).toBeVisible();
  await expect(game.locator('.football-club-badge')).toHaveCount(0);
  await expect(game.locator('.football-club-name-hidden')).toHaveCount(0);
  for(const name of await game.locator('.football-timeline strong').allTextContents())await expect(game.locator('.football-timeline').getByText(name,{exact:true}).first()).toBeVisible();
  await game.locator('.football-timeline').scrollIntoViewIfNeeded();
  await page.screenshot({path:`test-results/football-fallback-${test.info().project.name}.png`});
});
