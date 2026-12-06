import { chromium } from "@playwright/test";
const out = "/Users/apple/Documents/Projects/disburs/research/landing-2026-12/verify";
const browser = await chromium.launch();
const results = [];
for (const [w, h] of [[375, 812], [768, 1024], [1280, 800], [1440, 900], [1920, 1080]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("http://localhost:3111/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1800);
  const info = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth > innerWidth,
    lines: document.querySelectorAll("h1 .split-line").length,
    height: document.body.scrollHeight,
    h1: getComputedStyle(document.querySelector("h1")).fontSize,
  }));
  await page.screenshot({ path: `${out}/desktop-${w}-top.jpg`, quality: 70, type: "jpeg" });
  // full page at 1440 and 375 only (the pinned section makes full-page shots tall)
  if (w === 1440 || w === 375) await page.screenshot({ path: `${out}/full-${w}.jpg`, quality: 60, type: "jpeg", fullPage: true });
  results.push({ w, ...info, errors });
  await ctx.close();
}
// reduced motion
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3111/", { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const info = await page.evaluate(() => ({
    lines: document.querySelectorAll("h1 .split-line").length,
    h1Opacity: getComputedStyle(document.querySelector("h1")).opacity,
    lenis: document.documentElement.classList.contains("lenis"),
    marqueeAnim: getComputedStyle(document.querySelector(".marquee") || document.body).animationName,
    pinSpacer: !!document.querySelector(".pin-spacer"),
    ctaOpacity: getComputedStyle(document.querySelector("[data-hero-cta] > *")).opacity,
  }));
  await page.evaluate(() => document.querySelector("#how-it-works").scrollIntoView());
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${out}/reduced-motion-how-it-works.jpg`, quality: 70, type: "jpeg" });
  results.push({ reducedMotion: info });
}
// mobile menu
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 } });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3111/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.waitForTimeout(400);
  const open = await page.locator("#mobile-menu").isVisible();
  await page.screenshot({ path: `${out}/mobile-menu.jpg`, quality: 70, type: "jpeg" });
  results.push({ mobileMenuOpens: open });
}
await browser.close();
console.log(JSON.stringify(results, null, 1));
