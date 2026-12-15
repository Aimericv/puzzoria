import { expect, test } from "@playwright/test";
import { measurementCopy } from "../src/lib/measurement-i18n";
import { rt } from "../src/lib/retention-i18n";
import { skillCopy, skillTestPath, skillTests } from "../src/lib/skill-tests";
import { typingCopy } from "../src/lib/typing-i18n";
import { typingLetters } from "../src/lib/typing-test";
import { locales } from "../src/lib/types";

const typing = skillTests.find(test => test.id === "typing")!;

test.describe("typing speed", () => {
  for (const locale of locales) {
    test(`serves the ${locale} page and language links without JavaScript`, async ({ browser, baseURL }) => {
      const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
      try {
        const page = await context.newPage();
        const response = await page.goto(skillTestPath(locale, typing));
        expect(response?.status()).toBe(200);
        await expect(page.getByRole("heading", { name: typing.title[locale], exact: true })).toBeVisible();
        await expect(page.locator("head link[rel=canonical]")).toHaveAttribute("href", new RegExp(skillTestPath(locale, typing) + "$"));
        await expect(page.locator("head meta[name=description]")).toHaveAttribute("content", typing.description[locale]);
        for (const alternate of [...locales, "x-default"] as const) {
          const path = skillTestPath(alternate === "x-default" ? "en" : alternate, typing);
          await expect(page.locator(`head link[hreflang="${alternate}"]`)).toHaveAttribute("href", new RegExp(path + "$"));
        }
        await page.goto(`/${locale}`);
        await expect(page.getByRole("link", { name: new RegExp(typing.title[locale]) })).toHaveAttribute("href", skillTestPath(locale, typing));
      } finally {
        await context.close();
      }
    });
  }

  test("starts on typing, advances past mistakes on Space and offers targeted practice", async ({ page, isMobile }) => {
    const locale = "fr";
    const copy = typingCopy(locale);
    const writes: string[] = [];
    page.on("request", request => {
      if (request.method() === "POST") writes.push(request.url() + "\n" + (request.postData() ?? ""));
    });
    await page.clock.install();
    await page.goto(skillTestPath(locale, typing));
    await page.getByRole("button", { name: measurementCopy(locale).accept, exact: true }).click();
    const input = page.getByRole("textbox", { name: copy.input });
    const timer = page.getByRole("timer", { name: skillCopy[locale].seconds });
    await expect(input).toHaveAttribute("spellcheck", "false");
    await expect(input).toHaveAttribute("inputmode", "text");
    const bounds = await input.boundingBox();
    expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(page.viewportSize()!.height);
    if (isMobile) await input.tap();
    else await input.focus();
    await page.keyboard.press("Space");
    await expect(input).toBeEmpty();
    await page.clock.runFor(1_200);
    await expect(timer).toHaveText("30 s");
    const word = await page.locator(".typing-current").innerText();
    await input.dispatchEvent("compositionstart");
    const mismatch = typingLetters(word)[0].toLowerCase() === "é" ? "ñ" : "é";
    await input.fill(mismatch);
    await page.clock.runFor(1_100);
    await expect(timer).toHaveText("30 s");
    await input.dispatchEvent("compositionend", { data: mismatch });
    await expect(page.locator(".typing-current .typing-error")).toHaveCount(1);
    await page.keyboard.press("Backspace");
    await page.keyboard.insertText(word);
    await page.keyboard.press("Space");
    await expect(page.locator(".typing-submitted.typing-correct")).toHaveText(word);
    await expect(input).toBeEmpty();

    const next = await page.locator(".typing-current").innerText();
    await page.keyboard.insertText("?");
    await page.keyboard.insertText(" ");
    await expect(page.locator(".typing-submitted.typing-error")).toHaveText(next);
    await expect(page.locator(".typing-word").nth(2)).toHaveClass(/typing-current/);
    await expect(input).toBeEmpty();
    await expect(input).toBeFocused();
    await page.keyboard.press("Backspace");
    await expect(page.locator(".typing-word").nth(2)).toHaveClass(/typing-current/);
    await page.clock.runFor(1_100);
    await expect(timer).toHaveText("29 s");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.clock.fastForward(30_001);
    await expect(page.getByRole("heading", { name: copy.done })).toBeVisible();
    const metrics = page.locator("[data-result-metrics=typing] strong");
    const letters = typingLetters(word).length;
    await expect(metrics.nth(0)).toHaveText(String(Math.round((letters + 1) / 5 * 2)));
    await expect(metrics.nth(1)).toHaveText(new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 }).format(letters / (letters + 2)));
    expect(writes.some(body => body.includes(word + " ") || /\/api\/(?:play|runs|results)/.test(body))).toBe(false);
    const drill = page.getByRole("button", { name: copy.drill, exact: true });
    if (isMobile) await drill.tap();
    else await drill.click();
    await expect(timer).toHaveText("15 s");
    await expect(input).toBeEmpty();
    await expect(input).toBeFocused();
    await expect(input).toBeEditable();
    await expect(input).toBeInViewport();
    const drillWord = await page.locator(".typing-current").innerText();
    const missedLetters = [word, next].map(target => typingLetters(target)[0].toLowerCase());
    expect(missedLetters.some(letter => drillWord.toLowerCase().includes(letter))).toBe(true);
    await page.keyboard.insertText(drillWord);
    await expect(input).toHaveValue(drillWord);
    await page.clock.fastForward(15_001);
    const replay = page.getByRole("button", { name: rt(locale).playAgain, exact: true });
    if (isMobile) await replay.tap();
    else await replay.click();
    await expect(timer).toHaveText("30 s");
    await expect(input).toBeEmpty();
    await expect(input).toBeFocused();
    await expect(input).toBeEditable();
    await expect(input).toBeInViewport();
    await page.keyboard.insertText("a");
    await expect(input).toHaveValue("a");
  });
});
