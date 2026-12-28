// Catch a new Bisque family or part before a dependency update can silently omit it.
import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import { basename } from "node:path";

const families = globSync("src/bisque/*/*.rx").filter((file) => {
  const name = basename(file, ".rx");
  return file === `src/bisque/${name}/${name}.rx`;
});
const catalog = JSON.parse(readFileSync("docs/catalog.json", "utf8"));
const exportsOf = (file) =>
  [...readFileSync(file, "utf8").matchAll(/^export component (\w+)\(/gm)].map((m) => m[1]).sort();
// Layout parts Glaze adds to a Bisque family. Every other part keeps its Bisque name.
/** @type {Record<string, string[]>} */
const additions = {
  avatar: ["AvatarGroup"],
  carousel: ["CarouselControls"],
  "color-picker": ["ColorPickerPanel"],
  dialog: ["DialogFooter"],
  "alert-dialog": ["AlertDialogFooter"],
  chart: ["ChartLegend"],
  drawer: ["DrawerFooter"],
  "image-cropper": ["ImageCropperHandles", "ImageCropperTools"],
  popover: ["PopoverFooter"],
  "prompt-input": ["PromptInputFooter", "PromptInputHeader", "PromptInputTag"],
  table: ["DataTable", "TableColumnMenu", "TableHead", "TablePagination", "TableToolbar"],
  trace: ["TraceActions", "TraceNote", "TraceTitle"],
  waterfall: ["WaterfallLines"],
};
// Bisque's Table is Glaze's data table, in two files: `table` is the simple one.
/** @type {Record<string, string[]>} */
const files = { table: ["data-table", "data-table-tools"] };
// Bisque parts that a Glaze part draws by itself.
/** @type {Record<string, string[]>} */
const drawn = { "segmented-control": ["SegmentedControlIndicator"], trace: ["TraceStatus"] };
let count = 0;
for (const file of families) {
  const family = basename(file, ".rx");
  const upstream = exportsOf(file);
  const names = files[family] ?? [family];
  assert.deepEqual(
    names.flatMap((name) => exportsOf(`src/glaze/${name}.rx`)).sort(),
    [...upstream, ...(additions[family] ?? [])]
      .filter((part) => !drawn[family]?.includes(part))
      .sort(),
    `Glaze parts for ${family}`,
  );
  assert.ok(catalog[names[0]], names[0]);
  count += upstream.length;
}
// Families with no Bisque family of their own: composed from Bisque parts, or drawn by Glaze itself.
const composed = {
  alert: ["AlertActions", "AlertDescription", "AlertRoot", "AlertTitle"],
  badge: ["Badge"],
  "bar-list": ["BarListItem", "BarListRoot"],
  breadcrumb: ["BreadcrumbItem", "BreadcrumbLink", "BreadcrumbPage", "BreadcrumbRoot"],
  card: [
    "CardAction",
    "CardContent",
    "CardDescription",
    "CardFooter",
    "CardHeader",
    "CardRoot",
    "CardTitle",
  ],
  "description-list": [
    "DescriptionListDetails",
    "DescriptionListItem",
    "DescriptionListRoot",
    "DescriptionListTerm",
  ],
  empty: ["EmptyActions", "EmptyDescription", "EmptyMedia", "EmptyRoot", "EmptyTitle"],
  "info-tip": ["InfoTip"],
  item: [
    "ItemActions",
    "ItemButton",
    "ItemChevron",
    "ItemContent",
    "ItemDescription",
    "ItemGroup",
    "ItemLink",
    "ItemMedia",
    "ItemRoot",
    "ItemTitle",
  ],
  message: ["MessageContent", "MessageFooter", "MessageRoot"],
  "page-header": [
    "PageHeaderActions",
    "PageHeaderDescription",
    "PageHeaderRoot",
    "PageHeaderTitle",
  ],
  scale: ["Scale", "ScaleGridRoot", "ScaleGridRow"],
  "search-field": ["SearchField"],
  section: ["SectionActions", "SectionCount", "SectionHeader", "SectionRoot", "SectionTitle"],
  "share-bar": ["ShareBar", "ShareBarLegend"],
  skeleton: ["Skeleton"],
  spinner: ["Spinner"],
  stat: ["StatItem", "StatLabel", "StatNote", "StatRoot", "StatValue"],
  table: ["Table"],
  "text-link": ["TextLink"],
  "thinking-orb": ["ThinkingOrb", "ThinkingStatus"],
  "voice-glow": ["VoiceGlow"],
  "voice-ring": ["VoiceRing"],
};
for (const [family, parts] of Object.entries(composed)) {
  assert.deepEqual(exportsOf(`src/glaze/${family}.rx`), parts, `Glaze parts for ${family}`);
  assert.ok(catalog[family], family);
  count += parts.length;
}
assert.equal(Object.keys(catalog).length, families.length + Object.keys(composed).length);
assert.deepEqual(
  globSync("docs/examples/*.rx")
    .map((file) => basename(file, ".rx"))
    .sort(),
  Object.keys(catalog).sort(),
);
assert.deepEqual(
  globSync("docs/api/*.json")
    .map((file) => basename(file, ".json"))
    .sort(),
  Object.keys(catalog).sort(),
);
/** @type {Record<string, { id: string }[]>} */
const examples = JSON.parse(readFileSync("docs/examples.json", "utf8"));
assert.deepEqual(Object.keys(examples).sort(), Object.keys(catalog).sort());
assert.deepEqual(
  globSync("docs/examples/*/*.rx").sort(),
  Object.entries(examples)
    .flatMap(([family, entries]) => entries.map(({ id }) => `docs/examples/${family}/${id}.rx`))
    .sort(),
);
for (const file of globSync("styles/icons/*.svg")) {
  assert.deepEqual(
    readFileSync(file),
    readFileSync("node_modules/lucide-static/icons/" + basename(file)),
    file,
  );
}
console.log(
  `Verified ${count} components across ${families.length} Bisque and ${Object.keys(composed).length} composed families.`,
);
