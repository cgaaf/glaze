import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chromium, firefox, webkit } from "playwright";
import { preview } from "vite";

const families = JSON.parse(readFileSync(new URL("../docs/catalog.json", import.meta.url)));
const examples = JSON.parse(readFileSync(new URL("../docs/examples.json", import.meta.url)));
const server = await preview({ preview: { host: "127.0.0.1", port: 0, open: false } });
const origin = server.resolvedUrls.local[0];
const engine = { chromium, firefox, webkit }[process.env.BROWSER || "chromium"];
let browser;
try {
  browser = await engine.launch({
    ...(process.env.CHROME_CHANNEL ? { channel: process.env.CHROME_CHANNEL } : {}),
    // A fake microphone that is granted without a prompt, for the voice ring's microphone example.
    ...(engine === chromium
      ? { args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"] }
      : {}),
  });
  const page = await browser.newPage({
    viewport: { width: 1360, height: 960 },
    colorScheme: "light",
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(page.url() + " " + error.message));
  const visit = async (query) => {
    await page.goto(origin + query);
    await page.waitForFunction(() => document.title.endsWith(" · Glaze"), undefined, {
      timeout: 10000,
    });
  };
  await visit("");
  await page.getByRole("button", { name: "Save changes" }).click();
  await page.getByRole("button", { name: "Changes saved" }).waitFor();
  const swatch = page.getByRole("button", { name: "Apply Cobalt theme" });
  await swatch.click();
  assert.equal(await swatch.getAttribute("aria-pressed"), "true");
  // A segment is the label around a radio of no size: the label takes the press.
  const segment = (/** @type {any} */ scope, /** @type {string} */ name) =>
    scope.getByRole("radio", { name }).locator("..");
  // Tokens besides the palette: applied at once, written into the theme's CSS, and restored on the next load.
  await page.getByRole("slider", { name: "Radius" }).fill("1");
  await segment(page, "Serif").click();
  await segment(page, "Raised").click();
  await segment(page, "Compact").click();
  // The finish is a choice beside the palette: matte keeps floating layers solid, satin makes them glass.
  const header = page.locator(".topbar");
  const alpha = (el) => {
    const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    probe.fillStyle = getComputedStyle(el).backgroundColor;
    probe.fillRect(0, 0, 1, 1);
    return probe.getImageData(0, 0, 1, 1).data[3];
  };
  assert.equal(await header.evaluate(alpha), 255);
  await segment(page, "Satin").click();
  assert.equal(await page.locator("html").getAttribute("data-glaze-finish"), "satin");
  assert.ok((await header.evaluate(alpha)) < 255);
  assert.match(
    await header.evaluate((el) => getComputedStyle(el).backdropFilter),
    /blur\(13\.2px\)/,
  );
  // Translucency is a dial of its own over the finish: none is solid, and the choice is kept.
  const translucency = page.getByRole("slider", { name: "Translucency" });
  await translucency.fill("0");
  assert.equal(await header.evaluate(alpha), 255);
  await translucency.fill("0.8");
  assert.ok((await header.evaluate(alpha)) < 255);
  assert.equal(await page.evaluate(() => localStorage.getItem("glazeTranslucency")), "0.8");
  const themeCss = await page.locator("[data-theme-css] code").textContent();
  // The build's minifier may drop a leading zero.
  for (const line of [
    /--radius: 1rem;/,
    /--font: ui-serif/,
    /--spacing: 0?\.22rem;/,
    /--accent: light-dark\(/,
    /--translucency: 0?\.8;/,
  ])
    assert.match(themeCss, line);
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.glazeTheme === "cobalt");
  const save = page.getByRole("button", { name: "Save changes" });
  await save.waitFor();
  assert.equal(await save.evaluate((el) => getComputedStyle(el).borderRadius), "16px");
  assert.ok((await save.evaluate((el) => getComputedStyle(el).fontFamily)).startsWith("ui-serif"));
  assert.ok(await page.getByRole("radio", { name: "Raised" }).isChecked());
  assert.ok(await page.getByRole("radio", { name: "Satin" }).isChecked());
  // Someone who asks for more contrast (or less transparency) gets solid surfaces in any finish. Playwright's
  // Firefox applies an emulated preference to styles only from the next load, so each change is followed by one.
  for (const [contrast, solid] of [
    ["more", true],
    [null, false],
  ]) {
    await page.emulateMedia({ contrast });
    await page.reload();
    await save.waitFor();
    assert.equal((await page.locator(".topbar").evaluate(alpha)) === 255, solid);
    // Numbers of an app's own, which no preset knows about, are held to the same preference.
    await page.evaluate(() => document.documentElement.style.setProperty("--glass-opacity", "0.5"));
    assert.equal((await page.locator(".topbar").evaluate(alpha)) === 255, solid);
    await page.evaluate(() => document.documentElement.style.removeProperty("--glass-opacity"));
  }
  await page.getByRole("button", { name: "Reset tokens" }).click();
  assert.equal(await page.locator("html").getAttribute("data-glaze-finish"), null);
  assert.equal(await page.evaluate(() => localStorage.getItem("glazeTranslucency")), null);
  assert.equal(await save.evaluate((el) => getComputedStyle(el).borderRadius), "7.2px");
  assert.equal(await page.evaluate(() => localStorage.getItem("glazeRadius")), null);
  await page.getByRole("button", { name: "Theme", exact: true }).click();
  const menu = page.locator(".theme-menu");
  await segment(menu, "Dark").click();
  assert.equal(
    await page.locator("html").evaluate((el) => getComputedStyle(el).colorScheme),
    "dark",
  );
  await segment(menu, "Light").click();
  // The menu offers the studio's tokens too, and shows what the studio set.
  assert.equal(
    await menu.getByRole("button", { name: "Cobalt" }).getAttribute("aria-pressed"),
    "true",
  );
  await segment(menu, "Mono").click();
  assert.equal(await page.evaluate(() => localStorage.getItem("glazeFont")), "mono");
  await menu.getByRole("button", { name: "Reset tokens" }).click();
  assert.equal(await page.evaluate(() => localStorage.getItem("glazeFont")), null);
  await menu.getByRole("button", { name: "Celadon" }).click();
  assert.equal(
    await page.getByRole("button", { name: "Apply Celadon theme" }).getAttribute("aria-pressed"),
    "true",
  );
  await page.keyboard.press("Escape");
  if (process.env.SCREENSHOTS)
    await page.screenshot({ path: process.env.SCREENSHOTS + "/glaze-desktop.png" });
  const found = await page.locator("#navigation a[href^='?component=']").count();
  assert.equal(found, Object.keys(families).length);
  for (const [id, meta] of Object.entries(families)) {
    await visit("?component=" + id);
    assert.equal(await page.locator("h1").first().textContent(), meta.name, id);
    assert.ok(await page.locator("#demo [class*=glaze-]").count(), id);
    assert.ok(await page.locator(".api details").count(), id);
    const outline = page.getByRole("navigation", { name: "Component sections" });
    const measures = (await page.locator("#css-variables").count()) ? ["css-variables"] : [];
    const sections = ["preview", ...examples[id].map(({ id }) => id), ...measures, "api-reference"];
    assert.deepEqual(
      await outline.locator("a").evaluateAll((links) => links.map((link) => link.hash.slice(1))),
      sections,
      id,
    );
    for (const demo of await page.locator(".doc-example").all()) {
      assert.ok(await demo.locator(".demo [class*=glaze-]").count(), id);
      const source = await demo.locator(".source code").first().textContent();
      assert.ok(source.startsWith("import ") && source.includes("./ui/glaze/"), id);
    }
  }
  // A dial moves what follows it, a component's own variable moves only that component, and a rule of the app's
  // wins over Glaze's without a stronger selector.
  await visit("?component=switch");
  const box = page.locator("#demo .glaze-switch-root").first();
  assert.ok(
    (await page.locator(".api-row").allTextContents()).some((row) =>
      row.includes("--switch-width"),
    ),
  );
  await page.addStyleTag({
    content:
      ":root { --radius: 0; --switch-width: 5rem } .glaze-switch-root { background-color: red }",
  });
  assert.equal(await box.evaluate((el) => getComputedStyle(el).width), "80px");
  await page.waitForFunction(
    () =>
      getComputedStyle(document.querySelector("#demo .glaze-switch-root")).backgroundColor ===
      "rgb(255, 0, 0)",
  );
  await visit("?component=button");
  await page.addStyleTag({ content: ":root { --radius: 0; --spacing: 0.5rem }" });
  const themed = await page
    .locator("#demo .glaze-button")
    .first()
    .evaluate((el) => {
      const { borderRadius, height } = getComputedStyle(el);
      return { borderRadius, height };
    });
  assert.deepEqual(themed, { borderRadius: "0px", height: "72px" });
  // States a part takes over from a shared recipe, or that a later rule could undo.
  const style = (selector, property, pseudo) =>
    page
      .locator(selector)
      .first()
      .evaluate((el, [name, of]) => getComputedStyle(el, of)[name], [property, pseudo]);
  const mark = (selector, ...attributes) =>
    page
      .locator(selector)
      .first()
      .evaluate((el, names) => names.forEach((name) => el.setAttribute(name, "true")), attributes);
  const clear = "rgba(0, 0, 0, 0)";
  await visit("?component=progress");
  await mark("#demo .glaze-progress-root", "data-indeterminate");
  assert.notEqual(await style("#demo .glaze-progress-indicator", "animationName"), "none");
  await visit("?component=switch");
  await mark("#demo .glaze-switch-root", "aria-invalid");
  assert.notEqual(await style("#demo .glaze-switch-root", "borderTopColor"), clear);
  await visit("?component=radio");
  await page.locator("#demo").evaluate((demo) => {
    for (const radio of demo.querySelectorAll("input")) radio.checked = false;
    demo.querySelector(".glaze-radio-indicator").textContent = "x";
  });
  assert.equal(await style("#demo .glaze-radio-indicator", "visibility"), "hidden");
  await visit("?component=splitter");
  await mark("#demo .glaze-splitter-handle", "data-disabled");
  assert.equal(await style("#demo .glaze-splitter-handle", "cursor"), "not-allowed");
  await visit("?component=collapsible");
  await page.locator("#demo").evaluate((demo) => {
    demo.style.setProperty("--accordion-panel-height", "333px");
    demo.querySelector("details").open = true;
  });
  await page.waitForTimeout(500);
  assert.notEqual(await style("#demo .glaze-collapsible-panel", "height"), "333px");
  await visit("?component=select");
  await page.locator("#demo .glaze-select-trigger").evaluate((trigger) => {
    trigger.style.display = "flex";
    trigger.parentElement.style.width = "80px";
  });
  assert.equal(await style("#demo .glaze-select-trigger", "width"), "80px");
  await visit("?component=calendar");
  const day = page.locator("#demo .glaze-calendar-grid button").nth(10);
  await day.evaluate((button) => button.setAttribute("data-selected", ""));
  await day.evaluate((button) => button.setAttribute("data-unavailable", ""));
  await day.hover();
  await page.waitForTimeout(300);
  assert.notEqual(await day.evaluate((el) => getComputedStyle(el).backgroundColor), clear);
  await visit("?component=time-picker");
  await page.locator("#demo .glaze-time-picker-trigger").click();
  await page.locator("#demo [role=option]").first().waitFor();
  await mark("#demo [role=option]", "data-selected", "data-disabled");
  assert.notEqual(await style("#demo [role=option]", "backgroundColor"), clear);
  await visit("?component=calendar");
  await mark("#demo .glaze-calendar-grid button", "data-selected", "data-range-middle");
  await page.waitForTimeout(300);
  const chosen = await style("#demo .glaze-calendar-grid button", "backgroundColor");
  await mark("#demo .glaze-calendar-grid button", "data-range-preview");
  await page.waitForTimeout(300);
  assert.notEqual(await style("#demo .glaze-calendar-grid button", "backgroundColor"), chosen);
  await visit("?component=context-menu");
  await mark("#demo .glaze-context-menu-trigger", "data-disabled");
  assert.equal(await style("#demo .glaze-context-menu-trigger", "cursor"), "not-allowed");
  await visit("?component=slider");
  await mark("#demo .glaze-slider-thumb", "data-disabled");
  assert.equal(await style("#demo .glaze-slider-thumb", "opacity"), "0.55");
  await mark("#demo .glaze-slider-root", "data-disabled");
  assert.equal(await style("#demo .glaze-slider-thumb", "opacity"), "1");
  await visit("?component=button");
  await page.locator("#demo").evaluate((demo) => {
    demo.dataset.glazeTheme = "";
    demo.style.setProperty("--font", "serif");
  });
  assert.equal(await style("#demo .glaze-button", "fontFamily"), "serif");
  // The thinking orb draws itself in colors it reads from CSS, in both tones, and the voice parts follow a level.
  await visit("?component=thinking-orb");
  for (const orb of ["#demo", "#demo-tones [data-tone=spectrum]"]) {
    await page.waitForFunction((selector) => {
      const canvas = document.querySelector(
        selector + ".glaze-thinking-orb, " + selector + " canvas",
      );
      if (!canvas?.width) return false;
      const { data } = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height);
      return data.some((value, index) => index % 4 === 3 && value > 0);
    }, orb);
  }
  await visit("?component=voice-ring");
  await page.waitForFunction(
    () =>
      +document.querySelector("#demo .glaze-voice-ring").style.getPropertyValue("--voice-level") >
      0,
  );
  // Chromium can stand in a fake microphone (see the launch flags), so the helper is run for real there.
  if (engine === chromium) {
    const microphone = page.locator("#demo-microphone");
    await microphone.getByRole("button", { name: "Start listening" }).click();
    await microphone.getByText("Listening", { exact: true }).waitFor();
    await page.waitForFunction(
      () =>
        +document
          .querySelector("#demo-microphone .glaze-voice-ring")
          .style.getPropertyValue("--voice-level") > 0,
    );
    await microphone.getByRole("button", { name: "Stop listening" }).click();
    await microphone.getByText("The microphone is off").waitFor();
  }
  // The brand mark has its own size, so it can't fill the page while the stylesheet is on its way.
  const bare = await browser.newPage();
  await bare.route("**/*.css", (route) => route.abort());
  await bare.goto(origin, { waitUntil: "domcontentloaded" });
  assert.ok((await bare.locator(".mark").boundingBox()).width <= 32);
  await bare.close();
  await visit("?component=autocomplete");
  // One header for an example's files: the tabs choose the file, and the copy button copies the one shown.
  const files = page.locator(".source:has([role=tab])").first();
  assert.ok(await files.locator(".code-expand").isVisible());
  await files.getByRole("tab", { name: "countries.js" }).click();
  assert.ok(await files.getByRole("tabpanel", { name: "countries.js" }).isVisible());
  assert.equal(await files.getByRole("tabpanel").count(), 1);
  if (engine === chromium) {
    await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
    await files.getByRole("button", { name: "Copy countries.js" }).click();
    await files.locator("[data-copy][data-copied]").waitFor();
    assert.ok((await page.evaluate(() => navigator.clipboard.readText())).includes("COUNTRIES"));
  }
  await files.locator(".code-expand").click();
  assert.equal(await files.locator(".code-expand").textContent(), "Show less");
  assert.equal(await files.getAttribute("data-collapsed"), null);
  await visit("?component=button");
  const outline = page.getByRole("navigation", { name: "Component sections" });
  const requestLink = outline.getByRole("link", { name: "Sending a request" });
  assert.ok((await outline.boundingBox()).x > (await page.locator("#demo").boundingBox()).x);
  if (process.env.SCREENSHOTS)
    await page.screenshot({ path: process.env.SCREENSHOTS + "/glaze-component-desktop.png" });
  await requestLink.click();
  assert.equal(new URL(page.url()).hash, "#request");
  await page.waitForFunction(
    () =>
      document.querySelector('#contents a[href="#request"]')?.getAttribute("aria-current") ===
      "location",
  );
  await page.reload();
  await requestLink.waitFor();
  const request = page.locator("#demo-request");
  const send = request.getByRole("button", { name: "Send reminder" });
  await request.getByRole("button", { name: "Drop the network for 3 seconds" }).click();
  // While it waits, the button keeps its name, its size and the focus, and ignores another press.
  const { width } = await send.boundingBox();
  await send.focus();
  await send.press("Enter");
  assert.equal(await send.getAttribute("aria-busy"), "true");
  assert.equal(await send.getAttribute("aria-disabled"), "true");
  assert.equal((await send.boundingBox()).width, width);
  assert.ok(await send.evaluate((el) => el === document.activeElement));
  await send.press("Enter");
  await request.getByText("Couldn’t save. The server couldn’t be reached.").waitFor();
  // The simulated outage lasts three seconds from the press.
  await page.waitForTimeout(3000);
  await send.click();
  await request.getByText("1 sent", { exact: true }).waitFor();
  await page.locator("#loading").evaluate((heading) => heading.scrollIntoView());
  await page.waitForFunction(
    () =>
      document.querySelector('#contents a[href="#loading"]')?.getAttribute("aria-current") ===
      "location",
  );
  await visit("?component=context-menu");
  const demo = page.locator("#demo");
  const area = demo.locator(".glaze-context-menu-trigger");
  const rootMenu = page.locator(".glaze-context-menu-popup").first();
  await area.focus();
  await page.keyboard.press("Shift+F10");
  await demo.getByRole("menuitem", { name: "Add comment" }).waitFor();
  await page.keyboard.press("Escape");
  await rootMenu.waitFor({ state: "hidden" });
  await demo.getByRole("button", { name: "Open actions" }).click();
  await demo.getByRole("menuitem", { name: "Add comment" }).waitFor();
  await page.keyboard.press("Escape");
  await rootMenu.waitFor({ state: "hidden" });
  await demo
    .getByText("Right-click or press Shift+F10", { exact: true })
    .click({ button: "right" });
  const submenu = demo.getByRole("menuitem", { name: "Arrange" });
  await page.waitForFunction(() =>
    document.querySelector(".glaze-context-menu-popup")?.matches(":popover-open"),
  );
  await submenu.focus();
  await page.keyboard.press("ArrowRight");
  await demo.getByRole("menuitem", { name: "Bring to front" }).waitFor();
  await visit("?component=dialog");
  const opener = demo.getByRole("button", { name: "Rename project" });
  await opener.focus();
  await opener.press("Enter");
  await demo.getByRole("dialog").waitFor();
  await page.keyboard.press("Escape");
  await demo.getByRole("dialog").waitFor({ state: "hidden" });
  await page.waitForFunction(
    () => document.activeElement?.classList.contains("glaze-dialog-trigger"),
    undefined,
    { timeout: 3000 },
  );
  // One primary action per popup, and the two scrollbar tiers: thin where a part scrolls, none where
  // the part draws its own. Computed values, since overlay scrollbars never show in a screenshot.
  const look = await page.evaluate(() => {
    const style = (selector) => getComputedStyle(document.querySelector(selector));
    const [cancel, save] = document.querySelectorAll(".glaze-dialog-footer .glaze-dialog-close");
    return {
      cancel: getComputedStyle(cancel).backgroundColor,
      save: getComputedStyle(save).backgroundColor,
      popup: style(".glaze-dialog-popup").scrollbarWidth,
    };
  });
  assert.notEqual(look.save, look.cancel);
  // Playwright's headless Firefox hides every scrollbar itself, so the thin tier can't be read there.
  const harnessHidesScrollbars = await page.evaluate(() => {
    const probe = document.body.appendChild(document.createElement("div"));
    const hidden = getComputedStyle(probe).scrollbarWidth === "none";
    probe.remove();
    return hidden;
  });
  if (!harnessHidesScrollbars) assert.equal(look.popup, "thin");
  await visit("?component=scroll-area");
  assert.equal(
    await page.evaluate(
      () => getComputedStyle(document.querySelector(".glaze-scroll-area-viewport")).scrollbarWidth,
    ),
    "none",
  );
  await visit("?component=switch");
  const control = demo.getByRole("switch");
  await control.focus();
  const checked = await control.isChecked();
  await page.keyboard.press("Space");
  assert.notEqual(await control.isChecked(), checked);
  const saving = page.locator("#demo-saving");
  const preference = saving.getByRole("switch");
  await saving.getByRole("button", { name: "Drop the network for 3 seconds" }).click();
  await preference.click();
  await saving.getByText("Saving…", { exact: true }).waitFor();
  assert.equal(await preference.isChecked(), true);
  await saving.getByText("Couldn’t save. The server couldn’t be reached.").waitFor();
  assert.equal(await preference.isChecked(), false);
  await visit("?component=tabs");
  await demo.getByRole("tab", { name: "Overview" }).focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  assert.equal(
    await page
      .locator("#demo")
      .getByRole("tab", { name: "Activity" })
      .getAttribute("aria-selected"),
    "true",
  );
  await visit("?component=slider");
  const range = demo.getByRole("slider");
  await range.focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(await range.inputValue(), "41");
  await visit("?component=sortable");
  const handle = demo.getByRole("button", { name: "Move Water the plants", exact: true });
  await handle.focus();
  await page.keyboard.press("Space");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await page.waitForFunction(() =>
    document.querySelector(".glaze-sortable-item")?.textContent?.includes("Book the venue"),
  );
  await demo.getByRole("button", { name: "Move Water the plants up", exact: true }).click();
  assert.match(await page.locator(".glaze-sortable-item").first().innerText(), /Water the plants/);
  await visit("?component=tree");
  // The arrow keys open, enter, leave and close a branch; a press on its toggle opens it without selecting it.
  const treeItem = (name) => demo.getByRole("treeitem", { name, exact: true });
  await treeItem("Soups").click();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  assert.equal(
    await treeItem("Minestrone.md").evaluate((el) => el === document.activeElement),
    true,
  );
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await treeItem("Minestrone.md").waitFor({ state: "detached" });
  await treeItem("Photos").locator(".glaze-tree-item-toggle").click();
  await treeItem("Kitchen.jpg").waitFor();
  assert.equal(await treeItem("Photos").getAttribute("aria-selected"), "false");
  const indents = [];
  for (const name of ["Recipes", "Bread", "Sourdough.md"])
    indents.push(
      await treeItem(name).evaluate((el) => parseFloat(getComputedStyle(el).paddingLeft)),
    );
  assert.ok(indents[0] < indents[1] && indents[1] < indents[2]);
  // The last of 10,100 rows is one key away, and few rows are ever rendered.
  const longTree = page.locator("#demo-long");
  await longTree.getByRole("treeitem").first().click();
  await page.keyboard.press("End");
  await longTree.getByRole("treeitem", { name: "Book 10000", exact: true }).waitFor();
  assert.ok((await longTree.getByRole("treeitem").count()) < 40);
  // Data table: a sort shows in the header and the rows, a selection in the select-all box, a page in the pages.
  {
    // A schedule renders what is in view, moves its items when they become compact, and shares one popover.
    await visit("?component=schedule");
    const events = demo.locator("[data-item]");
    await events.first().waitFor();
    assert.ok((await events.count()) < 200);
    const line = events.first().locator("small");
    assert.ok(await line.isVisible());
    const tall = (await events.first().boundingBox()).height;
    await demo.getByRole("switch", { name: "Compact" }).click();
    await page.waitForFunction(
      () => !document.getAnimations().some((a) => a.playState === "running"),
    );
    assert.equal(await line.isVisible(), false);
    assert.ok((await events.first().boundingBox()).height < tall);
    // Its tone is a color of the theme, though the demo's own <style> gives the item another class.
    assert.notEqual(
      ...(await Promise.all(
        ["info", "warning"].map((tone) =>
          demo
            .locator(`[data-item][data-tone="${tone}"]`)
            .first()
            .evaluate((el) => getComputedStyle(el, "::before").backgroundColor),
        ),
      )),
    );
    await events.nth(1).click();
    assert.equal(await page.locator(".glaze-popover-popup:popover-open").count(), 1);
    await page.keyboard.press("Escape");
    // Sideways, the names and the heading above them stay.
    const rooms = page.locator("#demo-rooms .glaze-schedule-root");
    const lefts = await rooms.evaluate((grid) => {
      grid.scrollLeft = 60;
      return [".glaze-schedule-header > *", '[role="rowheader"]'].map((part) =>
        Math.round(
          grid.querySelector(part).getBoundingClientRect().left - grid.getBoundingClientRect().left,
        ),
      );
    });
    assert.ok((await rooms.evaluate((grid) => grid.scrollLeft)) > 0);
    assert.deepEqual(lefts, [1, 1]);
    // The whole calendar: thousands of events, of which few are in the page.
    await visit("?page=calendar");
    const calendar = page.locator(".calendar");
    const total = async () =>
      Number((await calendar.locator(".meter").textContent()).split(" ")[0].replace(",", ""));
    const day = calendar
      .locator("[data-items]")
      .filter({ has: page.locator("[data-item]") })
      .first();
    await calendar.getByText("500 a day", { exact: true }).click();
    const all = await total();
    assert.ok(all > 10_000);
    assert.equal(await day.locator("[data-item]").count(), 4);
    await calendar.getByRole("button", { name: /^All \d+ events on day 1$/ }).click();
    assert.ok((await day.locator("[data-item]").count()) > 10);
    await calendar.getByText("Expand all days", { exact: true }).click();
    assert.ok((await calendar.locator("[data-item]").count()) < 400);
    // Up through a day, what has focus stays clear of the day's own label.
    await calendar.locator(".glaze-schedule-root").evaluate((grid) => (grid.scrollTop = 3000));
    await page.waitForTimeout(400);
    await day.locator("[data-item]").nth(5).focus();
    for (let up = 0; up < 12; up++) await page.keyboard.press("ArrowUp");
    const covered = await page.evaluate(() => {
      const item = document.activeElement;
      const label = item.closest("[data-cell]").querySelector(".day");
      return label.getBoundingClientRect().bottom - item.getBoundingClientRect().top;
    });
    assert.ok(covered <= 0, `${covered}px of it is under the label`);
    await calendar.getByRole("button", { name: "Music" }).click();
    await calendar.getByRole("searchbox").fill("jazz");
    assert.ok((await total()) < all / 10);
    assert.match(await day.locator("[data-item]").first().textContent(), /jazz/i);
    const month = await calendar.getByRole("heading").textContent();
    await calendar.getByRole("button", { name: "Next month" }).click();
    assert.notEqual(await calendar.getByRole("heading").textContent(), month);
  }
  // The survey: what is missing is said, a question that depends on another comes and goes, and it can be sent.
  /** Nothing enters or leaves any more. */
  const settled = () =>
    page.waitForFunction(() => !document.querySelector("[data-entering], [data-ending-style]"));
  await visit("?page=survey");
  const survey = page.locator(".demo");
  const finish = survey.getByRole("button", { name: "Send answers" });
  // A radio is not filled while none in its group is chosen.
  assert.notEqual(
    await style(".glaze-question-control", "backgroundColor"),
    await style(".demo .glaze-button", "backgroundColor"),
  );
  await finish.click();
  await survey.getByText("Choose yes or no.").waitFor();
  await survey.getByText("Yes", { exact: true }).click();
  await settled();
  const overall = survey.getByRole("radiogroup", { name: "How was it, all in all?" });
  await overall.getByRole("radio", { name: "5, Excellent" }).check();
  const parade = survey.getByRole("radiogroup", { name: "Boat parade" });
  await parade.getByRole("radio", { name: "Not seen" }).check();
  await survey.getByText("Something else", { exact: true }).click();
  await survey.getByText("3 of 4 needed").waitFor();
  await survey.getByText("A poster", { exact: true }).click();
  await survey.getByText("I don't remember", { exact: true }).click();
  assert.equal(await survey.getByRole("checkbox", { name: "A poster" }).isChecked(), false);
  // In a narrow place each row's scale is below its label.
  const tops = () =>
    parade.evaluate((row) =>
      [...row.children].slice(0, 2).map((each) => each.getBoundingClientRect().top),
    );
  await page.setViewportSize({ width: 390, height: 900 });
  const [label, step] = await tops();
  assert.ok(step > label + 10);
  await page.setViewportSize({ width: 1360, height: 960 });
  await finish.click();
  await survey.getByText("Thank you").waitFor();
  await settled();
  assert.equal(await survey.locator("form").count(), 0);
  // The builder: the caret stays while a question is written, and the preview follows.
  await visit("?page=survey-builder");
  const first = page.getByRole("textbox", { name: "Question 1" });
  await first.focus();
  await page.keyboard.press("End");
  await page.keyboard.type(" Or none?");
  await page.getByRole("radiogroup", { name: /Or none\?$/ }).waitFor();
  await page.getByRole("button", { name: "Move question 1 down" }).click();
  assert.match(await page.getByRole("textbox", { name: "Question 2" }).inputValue(), /Or none\?$/);
  // What is removed leaves both lists, and with reduced motion at once.
  await page.getByRole("button", { name: "Remove question 1" }).click();
  await settled();
  assert.equal(await page.locator(".glaze-sortable-item").count(), 2);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: "Remove question 1" }).click();
  assert.equal(await page.locator("[data-ending-style]").count(), 0);
  assert.equal(await page.locator(".demo .glaze-motion-root > *").count(), 2);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  // The quiz: an answer that is ruled out and chosen anyway, then checked.
  await visit("?page=quiz");
  const quiz = page.locator(".demo");
  await quiz.getByRole("button", { name: "Rule out" }).nth(1).click();
  await page.waitForFunction(() => {
    const label = document.querySelector("[data-ruled-out] > .glaze-question-label");
    const { color, textDecorationColor } = getComputedStyle(label);
    return color === textDecorationColor;
  });
  await quiz.getByText("Mercury", { exact: true }).click();
  assert.equal(await quiz.locator("[data-ruled-out]").count(), 0);
  // The button that checks is the one that goes on, so the keyboard keeps its place.
  await quiz.getByRole("button", { name: "Check answer" }).press("Enter");
  await quiz.getByText("Your answer, correct").waitFor();
  await page.keyboard.press("Enter");
  await quiz.getByText("Question 2 of 5").waitFor();
  // The one before has left by the time the next one is there.
  await settled();
  assert.equal(await quiz.locator(".glaze-question-root").count(), 1);
  // The report: the chart is read with the arrow keys, and a small group shows no figures.
  await visit("?page=report");
  const report = page.locator(".demo");
  await report.getByRole("slider").focus();
  await page.keyboard.press("Home");
  assert.match(await report.getByRole("slider").getAttribute("aria-valuetext"), /Mar/);
  assert.equal(await report.locator(".glaze-chart-tooltip").isVisible(), true);
  assert.equal(await report.getByRole("table").getByRole("row").count(), 9);
  await report.getByText("Rowing clubs", { exact: true }).click();
  await report.getByText("Too few answers to show").waitFor();
  assert.equal(await report.locator(".glaze-stat-root").count(), 0);
  // A question goes to the top, what is there stays while the reply grows, and the one button stops it.
  await visit("?page=assistant");
  const talk = page.getByRole("log", { name: "Conversation" });
  const message = page.getByRole("textbox", { name: "Message" });
  await page.getByRole("button", { name: "Which kilns are free on Friday?" }).click();
  await talk.getByRole("table").waitFor();
  await page.getByRole("button", { name: "Send" }).waitFor();
  await message.fill("Why does my glaze crawl?");
  await message.press("Enter");
  const asked = talk.locator(".glaze-conversation-turn").nth(1);
  await asked.getByRole("list").first().waitFor();
  const opening = await asked.locator("p").first().elementHandle();
  await asked.locator("ul").waitFor();
  assert.ok(await opening.evaluate((el) => el.isConnected));
  const below = await asked.evaluate((el) => {
    const view = el.parentElement;
    const inset = parseFloat(getComputedStyle(view).paddingTop);
    return el.getBoundingClientRect().top - view.getBoundingClientRect().top - inset;
  });
  assert.ok(Math.abs(below) < 2, `${below}px below the top`);
  await page.getByRole("button", { name: "Stop" }).click();
  await asked.getByText("You stopped this reply.").waitFor();
  // A plan: one button confirms it, and tries what failed again. The focus stays on it until all is done.
  await visit("?component=trace");
  const plan = page.locator(".glaze-card-root", { hasText: "Move Friday’s glaze firing" });
  const confirm = plan.locator(".glaze-card-footer").getByRole("button").last();
  await plan.getByRole("button", { name: "Confirm" }).click();
  await plan.getByText("2 of 4 changes made").waitFor();
  assert.deepEqual(
    await plan.getByRole("listitem").evaluateAll((all) => all.map((el) => el.dataset.status)),
    ["done", "canceled", "done", "failed"],
  );
  assert.ok(await confirm.evaluate((el) => el === document.activeElement));
  await plan.getByRole("button", { name: "Try again" }).click();
  await plan.getByText("3 of 4 changes made").waitFor();
  // A step in it that is worked on, with its spinner, doesn't keep the details from closing.
  const chain = demo.locator(".glaze-trace-root").first();
  await chain.locator("summary").click();
  await page.waitForFunction((el) => !el.open, await chain.elementHandle());
  // Reasoning is open while it goes on, and closes after that.
  const thinking = page
    .locator(".demo")
    .nth(
      await page
        .locator(".demo")
        .evaluateAll((all) => all.findIndex((el) => el.textContent.includes("Think about it"))),
    );
  await thinking.getByRole("button", { name: "Think about it" }).click();
  await thinking.getByText("Tea bowls in celadon").waitFor();
  await thinking.getByText("Thought for 3 seconds").waitFor();
  await thinking.getByText("Tea bowls in celadon").waitFor({ state: "hidden" });
  // In forced colors an icon has the color of the words around it there: on a filled button, a pressed toggle, a menu.
  await page.emulateMedia({ forcedColors: "active" });
  for (const [family, icon, pseudo] of [
    ["prompt-input", ".glaze-prompt-input-send", "::after"],
    ["voice-ring", ".glaze-button .glaze-icon"],
    ["toggle-group", ".glaze-toggle[aria-pressed=true] .glaze-icon"],
    ["accordion", ".glaze-accordion-trigger", "::after"],
    ["menu", ".glaze-item-check[aria-checked=true]", "::before"],
  ]) {
    await visit(`?component=${family}`);
    await page.locator(".demo").first().waitFor();
    if (family === "menu") await page.getByRole("button", { name: "View", exact: true }).click();
    const [drawn, words] = await page
      .locator(icon)
      .first()
      .evaluate((el, of) => {
        const style = getComputedStyle(el, of);
        return [style.backgroundColor, getComputedStyle(of ? el : el.parentElement).color];
      }, pseudo);
    assert.equal(drawn, words, `${family} in forced colors`);
  }
  // And what is selected is filled, also under the pointer: a background of the author's is taken away.
  for (const [family, selected] of [
    ["toggle-group", ".glaze-toggle[aria-pressed=true]"],
    ["tabs", ".glaze-tabs-tab[data-active]"],
    ["pagination", ".glaze-pagination-item[aria-current]"],
    ["navigation-menu", ".glaze-navigation-menu-link[aria-current]"],
    ["tree", ".glaze-tree-item[aria-selected=true]"],
    ["calendar", ".glaze-calendar-root button[data-selected]"],
  ]) {
    await visit(`?component=${family}`);
    if (family === "tree") await demo.getByText("Focaccia.md").click();
    if (family === "calendar") await demo.getByText("15", { exact: true }).click();
    await demo.locator(selected).hover();
    const [look, expected] = await demo.locator(selected).evaluate((el) => {
      const colors = ({ backgroundColor, color }) => `${color} on ${backgroundColor}`;
      const probe = document.body.appendChild(document.createElement("i"));
      probe.style = "forced-color-adjust: none; background: Highlight; color: HighlightText";
      return [colors(getComputedStyle(el)), colors(getComputedStyle(probe))];
    });
    assert.equal(look, expected, `${family}: what is selected, in forced colors`);
  }
  await page.emulateMedia({ forcedColors: null });
  await visit("?component=data-table");
  const orderCells = () =>
    demo.locator("tbody tr th").evaluateAll((cells) => cells.map((c) => c.textContent));
  assert.deepEqual(await orderCells(), ["K-1060", "K-1061", "K-1059", "K-1058", "K-1057"]);
  const total = demo.getByRole("button", { name: "Total", exact: true });
  await total.click();
  await total.click();
  assert.equal(
    await demo.getByRole("columnheader", { name: "Total" }).getAttribute("aria-sort"),
    "descending",
  );
  assert.deepEqual(await orderCells(), ["K-1047", "K-1055", "K-1044", "K-1060", "K-1058"]);
  await demo.getByRole("checkbox", { name: "Select order K-1047" }).click();
  assert.equal(
    await demo
      .getByRole("checkbox", { name: "Select all rows" })
      .evaluate((box) => box.indeterminate),
    true,
  );
  await demo.getByRole("button", { name: "Next page" }).click();
  assert.equal((await orderCells())[0], "K-1051");
  await demo.getByRole("button", { name: "Columns" }).click();
  await demo.getByRole("menuitemcheckbox", { name: "Status" }).click();
  assert.equal(await demo.getByRole("columnheader", { name: "Status" }).count(), 0);
  await page.keyboard.press("Escape");
  await demo.getByRole("searchbox", { name: "Search orders" }).fill("lark");
  await demo.getByText("3 rows, 1 selected").waitFor();
  // A hundred thousand rows: the last one is there after a scroll, and only those in view are in the page.
  const readings = page.locator("#demo-scrolling");
  await readings
    .locator(".glaze-table-frame")
    .evaluate((frame) => frame.scrollTo(0, frame.scrollHeight));
  await readings.getByRole("cell", { name: "100000", exact: true }).waitFor();
  assert.ok((await readings.locator("tr[data-row]").count()) < 40);
  // The header stays in view, and each handle is on its own column.
  const headerAt = await readings
    .locator("thead")
    .evaluate(
      (head) =>
        head.getBoundingClientRect().y -
        head.closest(".glaze-table-frame").getBoundingClientRect().y,
    );
  assert.ok(Math.abs(headerAt) < 2);
  const firings = page.locator("#demo-columns");
  const clay = await firings.getByRole("columnheader", { name: "Clay" }).boundingBox();
  const clayHandle = await firings.getByRole("separator", { name: "Resize Clay" }).boundingBox();
  assert.ok(Math.abs(clay.x + clay.width - clayHandle.x - clayHandle.width) < 1);
  // A pinned column stays where it is while the others scroll.
  const kiln = firings.getByRole("columnheader", { name: "Kiln" });
  const pinnedAt = (await kiln.boundingBox()).x;
  await firings.locator(".glaze-table-frame").evaluate((frame) => frame.scrollTo(200, 0));
  assert.ok(Math.abs((await kiln.boundingBox()).x - pinnedAt) < 1);
  // Simple table: the columns that can be missed leave when its place is narrow.
  await visit("?component=table");
  const room = page.locator("#demo-narrow").getByRole("columnheader", { name: "Room" });
  assert.equal(await room.isVisible(), true);
  await page.locator("#demo-narrow").evaluate((place) => (place.style.width = "20rem"));
  assert.equal(await room.isVisible(), false);
  await page.locator("#demo-narrow").evaluate((place) => (place.style.width = ""));
  await visit("?component=pagination");
  await demo.getByRole("link", { name: "Page 7", exact: true }).click();
  await page.reload();
  assert.equal(
    await demo.getByRole("link", { name: "Page 7", exact: true }).getAttribute("aria-current"),
    "page",
  );
  await visit("?component=combobox");
  const fruit = demo.getByRole("combobox", { name: "Fruit" });
  const fruitMenu = page.locator("#demo .glaze-combobox-popup");
  const trigger = demo.getByRole("button", { name: "Show fruits" });
  await trigger.scrollIntoViewIfNeeded();
  const inputBox = await fruit.boundingBox();
  const triggerBox = await trigger.boundingBox();
  await page.mouse.move(inputBox.x + 8, inputBox.y + inputBox.height / 2);
  await page.mouse.down();
  assert.equal(await fruit.getAttribute("aria-expanded"), "false");
  await page.mouse.up();
  await fruitMenu.waitFor();
  await fruit.press("Escape");
  await fruitMenu.waitFor({ state: "hidden" });

  await trigger.hover();
  await page.mouse.down();
  await fruitMenu.waitFor();
  assert.equal(await fruit.evaluate((el) => el === document.activeElement), true);
  const option = await demo.getByRole("option", { name: "Apple", exact: true }).boundingBox();
  await page.mouse.move(option.x + 10, option.y + option.height / 2);
  await page.mouse.up();
  await fruitMenu.waitFor({ state: "hidden" });
  assert.equal(await fruit.inputValue(), "");

  await trigger.hover();
  await page.mouse.down();
  await fruitMenu.waitFor();
  await page.mouse.up();
  await fruitMenu.locator('[role="option"]').first().waitFor();
  const menuBox = await fruitMenu.boundingBox();
  assert.ok(Math.abs(inputBox.x - menuBox.x) < 1 && Math.abs(inputBox.width - menuBox.width) < 1);
  assert.equal(await fruitMenu.getByRole("status").evaluate((el) => el.offsetHeight), 0);
  await fruit.fill("apri");
  assert.equal(await page.locator("#demo .glaze-combobox-clear").count(), 0);
  assert.deepEqual(await fruit.boundingBox(), inputBox);
  assert.deepEqual(await trigger.boundingBox(), triggerBox);
  await fruit.press("ArrowDown");
  await fruit.press("Enter");
  assert.equal(await fruit.inputValue(), "Apricot");
  await fruitMenu.waitFor({ state: "hidden" });
  await fruit.fill("no matching fruit");
  await fruitMenu.getByText("No fruit found.").waitFor();
  await fruit.fill("");
  assert.deepEqual(await fruit.boundingBox(), inputBox);
  assert.equal(await fruit.inputValue(), "");
  await fruit.press("Escape");
  await fruitMenu.waitFor({ state: "hidden" });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await fruit.press("ArrowDown");
  await fruitMenu.waitFor();
  assert.equal(
    await fruitMenu.evaluate((el) => parseFloat(getComputedStyle(el).transitionDuration)),
    0,
  );
  await fruit.press("Escape");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await visit("?component=select");
  await page.locator("#demo .glaze-select-trigger").click();
  await demo.getByRole("option", { name: "Dark", exact: true }).click();
  assert.match(await page.locator("#demo .glaze-select-trigger").innerText(), /Dark/);
  await visit("?component=form");
  await demo.getByRole("textbox", { name: "Email" }).fill("test@example.org");
  await demo.getByRole("textbox", { name: "Username" }).fill("test-studio");
  await demo.getByRole("checkbox").check();
  await demo.getByRole("button", { name: "Create account" }).click();
  await demo.getByText("Account created for test-studio.").waitFor();
  const external = page.locator("#demo-external-errors");
  await external.getByText("This handle is already in use.", { exact: true }).waitFor();
  await external.getByRole("textbox").fill("paper-studio");
  await external.getByRole("button", { name: "Save profile" }).click();
  await external.getByText("Saved @paper-studio").waitFor();
  await external.getByRole("button", { name: "Reset", exact: true }).click();
  assert.equal(await external.getByRole("textbox").inputValue(), "studio");

  await visit("?component=combobox#multiple");
  const labels = page.locator("#demo-multiple");
  await labels.getByRole("button", { name: "Remove Documentation" }).click();
  await labels.getByRole("combobox").fill("feat");
  await labels.getByRole("option", { name: "Feature" }).click();
  await labels.getByRole("button", { name: "Remove Feature" }).waitFor();

  await visit("?component=sortable#board");
  const board = page.locator("#demo-board");
  const moveCard = board.getByRole("button", { name: "Move Draft the brief" });
  await moveCard.focus();
  await page.keyboard.press("Space");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Enter");
  await board.locator('[aria-labelledby="board-doing"]').getByText("Draft the brief").waitFor();

  await visit("?component=file-upload#form");
  const claim = page.locator("#demo-form");
  await claim.locator('input[type="file"]').setInputFiles({
    name: "receipt.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("sample receipt"),
  });
  await claim.getByRole("button", { name: "Submit claim" }).click();
  await claim.getByText("Would send: receipt.pdf").waitFor();

  await visit("?component=button#other-element");
  const custom = page.locator("#demo-other-element");
  const card = custom.getByRole("button", { name: "Add to reading list" });
  await card.press("Space");
  await custom.getByText("Items added: 1").waitFor();
  await custom.getByRole("button", { name: "Lock list" }).click();
  assert.equal(await card.getAttribute("aria-disabled"), "true");
  await card.evaluate((el) => el.click());
  assert.equal(await custom.locator("output").textContent(), "Items added: 1");
  // The info tip opens by key, says what it is about, and gives the focus back.
  await visit("?component=info-tip");
  const about = page.locator("#demo").getByRole("button", { name: "About Cone rating" });
  await about.focus();
  await page.keyboard.press("Enter");
  const tip = page.locator("#demo").getByRole("dialog", { name: "Cone rating" });
  await tip.waitFor();
  await page.keyboard.press("Escape");
  await tip.waitFor({ state: "hidden" });
  assert.ok(await about.evaluate((el) => el === document.activeElement));
  // A row with a link opens it from anywhere, except from the row's own actions.
  await visit("?component=item");
  await page
    .locator("#demo")
    .getByRole("listitem")
    .first()
    .click({ position: { x: 200, y: 8 } });
  assert.equal(new URL(page.url()).hash, "#item");
  await visit("?component=item");
  const rows = page.locator("#demo-people");
  await rows.getByRole("button", { name: "Actions for Lee Park" }).click();
  await rows.getByRole("menuitem", { name: "Remove" }).click();
  assert.equal(await rows.locator("output").textContent(), "Remove Lee Park");
  assert.equal(new URL(page.url()).hash, "");
  // No match says so, and clearing the search brings the list back.
  await visit("?component=empty");
  const empty = page.locator("#demo-no-matches");
  await empty.getByRole("status").waitFor();
  await empty.getByRole("button", { name: "Clear the search" }).click();
  assert.equal(await empty.getByRole("listitem").count(), 3);
  assert.equal(await empty.getByRole("searchbox").inputValue(), "");
  // A failure is an alert, and the retry replaces it.
  await visit("?component=alert");
  const failure = page.locator("#demo-retry");
  await failure.getByRole("alert").getByRole("button", { name: "Try again" }).click();
  await failure.getByRole("status").waitFor();
  assert.equal(await failure.getByRole("alert").count(), 0);
  // A command palette opens by its keys, finds by letters, opens a page and goes back to the search before it.
  await visit("?component=command");
  await page.locator("#demo-palette").waitFor();
  await page.keyboard.press("Control+k");
  const palette = page.getByRole("dialog", { name: "Commands" });
  await palette.waitFor();
  await page.keyboard.type("thm");
  await palette.getByRole("option", { name: "Change theme" }).waitFor();
  assert.equal(await palette.getByRole("option").count(), 1);
  await page.keyboard.press("Enter");
  await palette.getByRole("option", { name: "Dark" }).waitFor();
  await page.keyboard.press("Backspace");
  assert.equal(await palette.getByRole("combobox").inputValue(), "thm");
  await page.keyboard.press("Escape");
  await page.keyboard.press("Enter");
  await palette.waitFor({ state: "hidden" });
  await page.getByText("Ran “Inbox”").waitFor();
  await page.keyboard.press("Control+k");
  await palette.waitFor();
  await page.keyboard.press("Control+k");
  await palette.waitFor({ state: "hidden" });
  // A step's fields are checked before the next step.
  await visit("?component=stepper");
  const steps = page.locator("#demo-vertical");
  await steps.getByRole("button", { name: "Next" }).click();
  await steps.getByRole("textbox").fill("Bowls");
  await steps.getByRole("button", { name: "Next" }).click();
  await steps.getByText("Everyone you invite").waitFor();
  // The eye shows the password and leaves the focus in the field.
  await visit("?component=password-input");
  const password = page.getByLabel("New password");
  await password.fill("abc");
  const eye = page.getByRole("button", { name: "Show password" });
  await eye.click();
  assert.equal(await password.getAttribute("type"), "text");
  assert.equal(await eye.getAttribute("aria-pressed"), "true");
  assert.ok(await password.evaluate((el) => el === document.activeElement));
  // The raised segment is on the chosen one.
  await visit("?component=segmented-control");
  const periods = page.locator("#demo-vertical");
  await segment(periods, "Month").click();
  await page.waitForFunction(() => {
    const [indicator, chosen] = [".glaze-segmented-control-indicator", "[data-checked]"].map(
      (part) => document.querySelector("#demo-vertical " + part).getBoundingClientRect(),
    );
    return Math.abs(indicator.top - chosen.top) < 1 && indicator.height > 0;
  });
  // The suggestions follow the text, and a chosen one replaces what was typed: as text, or as a token.
  await visit("?component=trigger-menu");
  const comment = page.getByLabel("Comment");
  await comment.click();
  await page.keyboard.type("Thanks @in");
  await page.getByRole("option", { name: "Inès Moreau" }).waitFor();
  await page.keyboard.press("Enter");
  assert.equal(await comment.inputValue(), "Thanks @Inès Moreau ");
  const composer = page.locator("#demo-composer");
  await composer.getByRole("button", { name: "File" }).click();
  await composer.getByRole("option", { name: "server.ts" }).click();
  await composer.locator("[data-token]", { hasText: "server.ts" }).waitFor();
  // Backspace takes a whole token.
  await page.keyboard.press("Backspace");
  await page.keyboard.press("Backspace");
  assert.equal(await composer.locator("[data-token]", { hasText: "server.ts" }).count(), 0);
  // The button's swatch and the field follow the picker in its popup.
  await visit("?component=color-picker");
  const background = page.locator("#demo-popover");
  await background.getByRole("button", { name: "#f59e0b" }).click();
  await background.getByRole("textbox", { name: "Color" }).fill("rebeccapurple");
  await page.keyboard.press("Enter");
  await background.getByRole("button", { name: "#663399", includeHidden: true }).waitFor();
  assert.match(
    await background
      .locator(".glaze-color-picker-swatch")
      .evaluate((el) => getComputedStyle(el).backgroundImage),
    /rgb\(102, 51, 153\)/,
  );
  // As many slides as the container has room for, and a page is all of them.
  await visit("?component=carousel");
  const dishes = page.locator("#demo-pages");
  await dishes.getByText("Page 1 of 3").waitFor();
  await dishes.getByRole("button", { name: "Next dishes" }).click();
  await dishes.getByText("Page 2 of 3").waitFor();
  // A bar starts under the tick of its time.
  await visit("?component=waterfall");
  const timeline = page.locator("#demo-zoom");
  await segment(timeline, "All").click();
  assert.ok(
    await timeline.evaluate((el) => {
      const line = el.querySelector(".glaze-waterfall-line").getBoundingClientRect().left;
      const bar = el.querySelector(".glaze-waterfall-bar").getBoundingClientRect().left;
      return Math.abs(line - bar) < 1;
    }),
  );
  // A span outside of the time shown has no bar.
  await segment(timeline, "Checks").click();
  await timeline.locator("[data-outside]", { hasText: "Deploy" }).waitFor();
  assert.equal(
    await timeline
      .locator("[data-outside] .glaze-waterfall-bar")
      .evaluate((el) => getComputedStyle(el, "::before").display),
    "none",
  );
  // The handles are on the corners of the selection, and the crop becomes a picture.
  await visit("?component=image-cropper");
  const corner = page.getByRole("slider", { name: /bottom right/i });
  assert.ok(
    await corner.evaluate((el) => {
      const handle = el.getBoundingClientRect();
      const crop = document.querySelector(".glaze-image-cropper-selection").getBoundingClientRect();
      return Math.abs((handle.left + handle.right) / 2 - crop.right) < 2;
    }),
  );
  const profile = page.locator("#demo-avatar");
  await profile.getByRole("button", { name: "Save" }).click();
  await profile.getByRole("img", { name: "Your new profile picture" }).waitFor();
  await page.setViewportSize({ width: 320, height: 740 });
  await visit("");
  if (process.env.SCREENSHOTS)
    await page.screenshot({ path: process.env.SCREENSHOTS + "/glaze-mobile.png" });
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("searchbox").fill("date range");
  assert.equal(await page.locator("#navigation a").count(), 1);
  assert.equal(await page.locator("main").evaluate((el) => el.inert), true);
  await page.locator("#navigation a").focus();
  await page.keyboard.press("Tab");
  assert.equal(await page.evaluate(() => document.activeElement?.closest("main") !== null), false);
  await page.locator("#navigation a").click();
  await page.getByRole("heading", { name: "Date Range Picker", exact: true }).waitFor();
  assert.equal(
    await page.getByRole("searchbox", { includeHidden: true }).inputValue(),
    "date range",
  );
  await visit("?component=button");
  const mobileContents = page.getByRole("navigation", { name: "Component sections" });
  const mobileDemo = page.locator("#demo");
  assert.ok((await mobileContents.boundingBox()).y < (await mobileDemo.boundingBox()).y);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  if (process.env.SCREENSHOTS)
    await page.screenshot({ path: process.env.SCREENSHOTS + "/glaze-component-mobile.png" });
  await mobileContents.getByRole("link", { name: "Sending a request" }).click();
  assert.equal(new URL(page.url()).hash, "#request");
  assert.deepEqual(errors, []);
  console.log(
    `Verified ${found + Object.values(examples).flat().length} live examples across ${found} families, request recovery, theme persistence, keyboard interactions, and section navigation.`,
  );
} finally {
  await browser?.close();
  await server.close();
}
