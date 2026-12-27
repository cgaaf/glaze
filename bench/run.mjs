// `pnpm bench [runs]`: builds bench/app.rx for production, then prints its size and how long Chromium takes to show it
// and to change it (medians, in milliseconds). Compare two versions on the same machine, with nothing else running.
import { readdirSync, readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { chromium } from "playwright";
import { build, preview } from "vite";

const config = {
  configFile: "vite.config.ts",
  root: "bench",
  base: "./",
  logLevel: "error",
  build: { outDir: "../dist/bench", emptyOutDir: true, target: "esnext" },
};
await build(config);
for (const file of readdirSync("dist/bench/assets").filter((name) => /\.(js|css)$/.test(name))) {
  const content = readFileSync(`dist/bench/assets/${file}`);
  const kb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;
  console.log(
    file.split(".").pop().padEnd(4),
    kb(content.length),
    `(${kb(gzipSync(content).length)} gzipped)`,
  );
}

const server = await preview({ ...config, preview: { host: "127.0.0.1", port: 0, open: false } });
const browser = await chromium.launch();
const samples = {};
const record = (step, after, before) => {
  const of = (samples[step] ??= { script: [], style: [], layout: [] });
  for (const [label, metric] of [
    ["style", "RecalcStyleDuration"],
    ["layout", "LayoutDuration"],
  ])
    of[label].push((after[metric] - (before?.[metric] ?? 0)) * 1000);
};
try {
  // The first run warms the browser up and isn't counted.
  for (let run = 0; run <= Number(process.argv[2] ?? 9); run++) {
    if (run === 1) for (const step in samples) delete samples[step];
    const page = await browser.newPage();
    const session = await page.context().newCDPSession(page);
    await session.send("Performance.enable");
    const metrics = async () =>
      Object.fromEntries(
        (await session.send("Performance.getMetrics")).metrics.map(({ name, value }) => [
          name,
          value,
        ]),
      );
    await page.goto(server.resolvedUrls.local[0]);
    await page.waitForFunction(() => window.ready);
    await page.waitForTimeout(200);
    record("first render", await metrics());
    samples["first render"].script.push(
      await page.evaluate(() => performance.getEntriesByName("mount")[0].duration),
    );
    for (const [step, selector] of [
      ["check all rows", "#toggle"],
      ["remove rows", "#rows"],
      ["add rows", "#rows"],
      ["open a menu", "button.menu"],
      ["open 300 options", "[aria-label='Show options']"],
    ]) {
      const before = await metrics();
      // Until the task after the click: the update runs in the click's microtasks.
      const script = await page.evaluate(async (target) => {
        const start = performance.now();
        document.querySelector(target).click();
        await new Promise((resolve) => {
          const { port1, port2 } = new MessageChannel();
          port1.onmessage = resolve;
          port2.postMessage(undefined);
        });
        return performance.now() - start;
      }, selector);
      await page.waitForTimeout(150);
      record(step, await metrics(), before);
      samples[step].script.push(script);
    }
    await page.close();
  }
} finally {
  await browser.close();
  await server.close();
}
const median = (values) => values.toSorted((a, b) => a - b)[values.length >> 1];
console.table(
  Object.fromEntries(
    Object.entries(samples).map(([step, metrics]) => [
      step,
      Object.fromEntries(
        Object.entries(metrics).map(([name, values]) => [name, +median(values).toFixed(1)]),
      ),
    ]),
  ),
);
