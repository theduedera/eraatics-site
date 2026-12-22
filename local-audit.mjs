import { chromium } from "playwright";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const base = process.env.AUDIT_URL || "http://127.0.0.1:5173/";
const proposal = JSON.parse(await readFile(new URL("./proposal.json", import.meta.url)));
assert.equal(proposal.allocation.reduce((total, row) => total + row.amount, 0), 300000);
assert.equal(50000 * proposal.roadmap.length, 300000);
const browser = await chromium.launch({ channel: "chrome", args: ["--enable-unsafe-swiftshader"] });
try {
  for (const [width, height, reducedMotion] of [[1360, 820, "no-preference"], [390, 844, "no-preference"], [375, 740, "reduce"]]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("response", response => { if (response.status() >= 400) errors.push(response.status() + " " + response.url()); });
    await page.goto(base, { waitUntil: "networkidle" });
    await page.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
    await page.locator("#arrival h1").waitFor();
    const ids = ["arrival", "founder", "systems", "landscape", "assembly", "vision", "investment"];
    for (const id of ids) {
      await page.locator("#" + id).evaluate(element => element.scrollIntoView({ behavior: "instant" }));
      await page.waitForTimeout(180);
      assert.equal(await page.locator("#" + id + " h1, #" + id + " h2").count() > 0, true, id);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
      assert.equal(overflow, false, id + " horizontal overflow");
    }
    await page.locator("#founder").evaluate(section => {
      const track = section.querySelector(".portrait-track");
      const mobile = matchMedia("(max-width: 800px) and (orientation: portrait), (min-width: 801px) and (max-aspect-ratio: 4/5)").matches;
      const box = (mobile ? track : section).getBoundingClientRect();
      scrollTo(0, scrollY + box.top + (box.height - innerHeight) * 0.85);
    });
    await page.waitForFunction(() => Number(getComputedStyle(document.querySelector("#founder")).getPropertyValue("--portrait-mix")) > 0.99);
    assert.equal(await page.locator(".portrait img + img").evaluate(image => getComputedStyle(image).display), "block");
    await page.locator("#vision").evaluate(section => scrollTo(0, section.offsetTop + (section.offsetHeight - innerHeight) * 0.9));
    if (reducedMotion !== "reduce") await page.waitForFunction(() => document.querySelector("#vision-phase").textContent === "Connected concept");
    await page.locator("#index").click();
    assert.equal(await page.locator("dialog[open] nav a").count(), 7);
    await page.locator("dialog[open] nav a").nth(1).click();
    await page.locator("[data-notes=founder]").click();
    assert.match(await page.locator("#project-notes[open]").innerText(), /Hemant/);
    await page.keyboard.press("Escape");
    await page.locator("[data-notes=technical]").click();
    for (const button of await page.locator("#project-notes [data-jump]").all()) await button.click();
    await page.locator("#project-notes .notes-header button").click();
    for (const selector of ["#systemsNav button", "#directions button"]) {
      const buttons = page.locator(selector);
      for (let i = 0; i < await buttons.count(); i++) {
        await buttons.nth(i).click();
        assert.equal(await buttons.nth(i).getAttribute("aria-pressed"), "true");
      }
    }
    await page.locator(".drag").focus();
    await page.keyboard.press("ArrowRight");
    assert.notEqual(await page.locator(".drag").getAttribute("aria-valuenow"), "0");
    await page.locator("#compare").click();
    assert.equal(await page.locator("#comparison-notes[open]").count(), 1);
    await page.keyboard.press("Escape");
    await page.locator("#open-terms").click();
    await page.locator(".allocation-total").waitFor();
    assert.match(await page.locator(".allocation-total").innerText(), /3,00,000/);
    const months = page.locator("#proposal-months button");
    assert.equal(await months.count(), 6);
    for (let i = 0; i < 6; i++) {
      await months.nth(i).click();
      assert.equal(await months.nth(i).getAttribute("aria-pressed"), "true");
      assert.match(await page.locator("#proposal-step").innerText(), /Dependency/i);
    }
    await page.locator(".proposal-details summary").click();
    await page.locator("#dismiss").click();
    await page.locator("#sound").click();
    assert.equal(await page.locator("#sound").getAttribute("aria-pressed"), "true");
    await page.locator("#sound").click();
    assert.equal(await page.locator("#sound").getAttribute("aria-pressed"), "false");
    assert.deepEqual(errors, []);
    console.log(`Passed ${width}×${height}, reduced motion ${reducedMotion}`);
    await page.close();
  }
} finally {
  await browser.close();
}

const staticBrowser = await chromium.launch({ channel: "chrome", args: ["--disable-webgl"] });
try {
  const page = await staticBrowser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(base, { waitUntil: "networkidle" });
  await page.locator("#vision").evaluate(section => scrollTo(0, section.offsetTop));
  await page.locator('#scene.fallback[data-scene="vision"]').waitFor();
  assert.equal(await page.locator("#vision .fallback-caption").isVisible(), true);
  assert.match(await page.locator("#scene").evaluate(canvas => getComputedStyle(canvas).backgroundImage), /fallback-vision/);
  console.log("Passed static 3D fallback");
} finally {
  await staticBrowser.close();
}
