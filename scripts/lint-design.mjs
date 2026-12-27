// Check the components' CSS for what fails without a word (CLAUDE.md, "Styling"):
//   - a selector the ReactiveScript compiler took for unused and commented out;
//   - a class of the map that no element uses;
//   - a variable that nothing declares: not the theme, not the component, not Bisque;
//   - a color or a duration written out, which no theme could change.
import { globSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";

const { app } = createRequire(import.meta.url)("@reactivescript/compiler");
const problems = [];
const report = (file, text, index, message) =>
  problems.push(`${file}:${text.slice(0, index).split("\n").length} ${message}`);

const declared = new Set();
for (const file of [...globSync("styles/*.css"), ...globSync("src/bisque/**/*.{rx,js,ts}")])
  for (const [name] of readFileSync(file, "utf8").matchAll(/--[a-z][\w-]*/g)) declared.add(name);

// Declarations only: a recipe that reads a variable doesn't declare it.
const declarations = (text) =>
  Array.from(text.matchAll(/["\s;{](--[\w-]+)"?\s*:/g), (match) => match[1]);
for (const file of globSync("src/glaze/internal/*.rx"))
  for (const name of declarations(readFileSync(file, "utf8"))) declared.add(name);

const files = globSync("src/glaze/**/*.rx", { exclude: ["**/*.d.rx"] });
const all = files.map((file) => readFileSync(file, "utf8")).join();
for (const file of files) {
  const text = readFileSync(file, "utf8");
  // Comments keep their length, so an index into the CSS is an index into the file.
  const source = text.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, (comment) =>
    comment.replace(/[^\n]/g, " "),
  );
  const own = new Set(declarations(source));
  for (const match of source.matchAll(/var\((--[\w-]+)\s*\)/g))
    if (!declared.has(match[1]) && !own.has(match[1]))
      report(file, text, match.index, `${match[1]} is declared nowhere, and has no fallback`);
  for (const style of source.matchAll(/<style>[\s\S]*?<\/style>/g)) {
    for (const match of style[0].matchAll(
      /#[\da-f]{3,8}\b(?=[;,\s)])|\b(?:rgb|hsl|oklch|oklab)\(/gi,
    ))
      report(
        file,
        text,
        style.index + match.index,
        `${match[0]} should come from a theme variable`,
      );
    for (const match of style[0].matchAll(
      /(?:transition|animation)[\w-]*:[^;]*?(?<!, )(?<![\d.])(\d*\.?\d+m?s)\b[^;]*;/g,
    ))
      if (parseFloat(match[1]) > 0)
        report(
          file,
          text,
          style.index + match.index,
          `${match[1]} should come from a --duration variable`,
        );
  }
  const { modules, diagnostics } = JSON.parse(app(file, "dom", "@solidjs/web", true));
  if (!modules) {
    for (const d of diagnostics) problems.push(`${d.file}:${d.line} ${d.code} ${d.message}`);
    continue;
  }
  const { code, css = "" } = Object.entries(modules).find(
    ([path]) => resolve(path) === resolve(file),
  )[1];
  const scoped = [
    ...code.matchAll(/"([\w-]+)": "tsrx-/g),
    // A class that only appears with a state or a descendant isn't in the map, but is scoped all the same.
    ...css.matchAll(/\.(glaze-[\w-]+)(?=[^\s,{>+~]*\.tsrx-)/g),
  ];
  for (const name of new Set(scoped.map((match) => match[1])))
    if (!all.includes(`["${name}"]`) && !source.includes(`:global(.${name}`))
      problems.push(`${file} .${name} is styled here, but no element takes it from the class map`);
  for (const [, selector] of css.matchAll(/\/\* \(unused\) ([\s\S]*?)\*\//g))
    problems.push(`${file} the compiler dropped: ${selector.replace(/\s+/g, " ").slice(0, 100)}`);
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exitCode = 1;
} else console.log(`Checked the CSS of ${files.length} component files.`);
