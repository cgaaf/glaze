#!/usr/bin/env node
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  renameSync,
  rmSync,
} from "node:fs";
import { createRequire } from "node:module";
import { basename, dirname, join, resolve } from "node:path";

/** The @solidjs/signals that `solid-js` finds. pnpm keeps it out of the app's own reach unless the app names it. */
function signalsVersion() {
  try {
    const solid = createRequire(resolve("package.json")).resolve("solid-js");
    let folder = dirname(createRequire(solid).resolve("@solidjs/signals"));
    while (!existsSync(join(folder, "package.json"))) folder = dirname(folder);
    return JSON.parse(readFileSync(join(folder, "package.json"), "utf8")).version;
  } catch {
    return "unknown";
  }
}

const [command, target = "src/ui"] = process.argv.slice(2);
if (command !== "copy") {
  console.log("Usage: glaze copy [directory]  (default: src/ui)");
  process.exit(command ? 1 : 0);
}

const dest = resolve(target);
if (existsSync(dest)) {
  console.error(
    `Directory already exists: ${dest}. Choose a new directory to compare or merge an update.`,
  );
  process.exit(1);
}
if (!existsSync(new URL("../src/bisque/", import.meta.url))) {
  console.error(
    "Only a tarball made with `pnpm tarball` in the Glaze repository has the .rx source of Bisque.",
  );
  process.exit(1);
}
mkdirSync(dirname(dest), { recursive: true });
const stage = mkdtempSync(join(dirname(dest), "." + basename(dest) + "-"));
try {
  cpSync(new URL("../src/bisque/", import.meta.url), join(stage, "bisque"), { recursive: true });
  cpSync(new URL("../src/glaze/", import.meta.url), join(stage, "glaze"), { recursive: true });
  renameSync(stage, dest);
  console.log(
    `Copied Glaze and Bisque to ${target}. Import glaze-ui/styles.css once, in the stylesheet or the entry of your app.`,
  );
} finally {
  rmSync(stage, { recursive: true, force: true });
}
const version = signalsVersion();
if (version !== "2.0.4")
  console.warn(
    `ReactiveScript 0.4.0 needs @solidjs/signals 2.0.4, and this app's is ${version}: with a newer one an \`effect\` over a list or an object stops running.`,
  );
