# Glaze

Glaze is a styled component library for ReactiveScript, with a [SolidJS version](#use-it-from-solidjs) made from the same source. It adds plain, scoped CSS, a theme made of CSS variables, Geist and Lucide icons to every Bisque component family. Bisque supplies keyboard interaction, form behavior, accessibility attributes and native popup positioning. For AI and voice interfaces there are a conversation, its messages, a prompt input, steps with a status, a thinking orb, a voice ring and a voice glow.

## Documentation

```sh
pnpm install
pnpm docs
```

Every component page includes live examples with copyable ReactiveScript source and an API reference. Use the table of contents to jump to an example. On the Button page, try “Sending a request” to see pending, failure and retry states. Select a tile on the overview page or use **Theme** in the header to change the entire site: eight palettes, three finishes, the color mode and the shape tokens. The docs remember your choices between visits.

## Use Glaze in an app

Glaze currently installs from a local package. Run `pnpm tarball` in this repository, then run these commands in a ReactiveScript app, substituting the path to the resulting tarball.

```sh
pnpm add /path/to/glaze-ui-0.1.0.tgz @reactivescript/runtime solid-js@2.0.4 @solidjs/web@2.0.4 @solidjs/signals@2.0.4
pnpm add -D @reactivescript/compiler @reactivescript/language-server @solidjs/vite-plugin vite
pnpm exec glaze copy src/ui
```

The installer writes editable source to `src/ui/glaze` and its pinned Bisque dependency to `src/ui/bisque`. It requires a new destination. To upgrade, copy to a fresh directory and compare or merge your edits. ReactiveScript 0.4 resolves these modules by relative path.

Solid is held at 2.0.4: ReactiveScript 0.4.0 doesn't recognise the stores of Solid 2.0.5 and later, and an `effect` over a list or an object then stops running. `@solidjs/signals` is named because `solid-js` would bring a newer one.

Enable `solid()` from `@solidjs/vite-plugin` in Vite, and import a stylesheet with the line below from your application entry. It holds the theme, the font and the icons. Each component brings its own CSS, so an app loads only the CSS of the components it uses.

```css
@import "glaze-ui/styles.css";
```

```rx
import { Button } from "./ui/glaze/button.rx"
import { Icon } from "./ui/glaze/icon.rx"

export default component App() {
  source count := 0
  <Button onClick={() => { count := count + 1 }}>
    <Icon name="plus" /> Add one
  </Button>
  <output>{count}</output>
}
```

Exclude `**/*.d.rx` in the tsconfig read by `rx-tsc`. Use the Glaze family module for component parts. For headless contexts, types, and behavior functions, import from the adjacent Bisque tree. Date and time families use `Temporal`, which Safari has since 27.3; for older versions, load a polyfill such as `temporal-polyfill/full/global`.

There are two tables with one look. `Table` from `./ui/glaze/table.rx` is for rows that are read: write plain `<thead>`, `<tbody>` and `<tr>` in it. `DataTable` from `./ui/glaze/data-table.rx` is for rows to sort, filter, select, group or scroll through by the thousand, with `createTable` from `./ui/bisque/functions.js` holding its state.

For a month, a week or a timetable, where each cell holds any number of items, take `Schedule` from `./ui/glaze/schedule.rx`. It renders only what is in view, whatever the items' heights, and moves them into place when they become compact. With hundreds of buttons on a page, give them one popover or tooltip through `PopoverTriggerGroup` or `TooltipTriggerGroup`.

Surveys, quizzes, reports and an assistant are examples to copy, not components: [a survey](docs/examples/question/survey.rx), [a survey builder](docs/examples/question/builder.rx), [a quiz](docs/examples/question/quiz.rx), [a report](docs/examples/chart/report.rx) and [an assistant](docs/examples/conversation/assistant.rx). So are [a plan to approve](docs/examples/trace/plan.rx) and [a receipt with undo](docs/examples/trace/receipt.rx). Their parts are `Conversation`, `Message`, `PromptInput`, `Question`, `Scale`, `Trace`, `Chart`, `BarList`, `ShareBar` and `Stat`.

For Combobox and Autocomplete, place the input and its optional trigger or clear button directly inside `InputGroup` from `./ui/glaze/input-group.rx`. It reserves space for the actions inside the field and keeps the popup aligned with the field. The docs include a complete example for each.

## Use it from SolidJS

Until ReactiveScript has the tools an app needs, the same components are there as plain SolidJS, in `solid/`: TSX and CSS modules that need no ReactiveScript, with nothing to copy. Install Glaze with the Bisque it was made with, whose commit is in [package.json](package.json), and Solid 2.0.5 or later.

```sh
pnpm add github:cgaaf/glaze github:cgaaf/bisque#<commit> solid-js @solidjs/web
```

```tsx
import "glaze-ui/styles.css";
import { Button } from "glaze-ui/solid/button";
import { Icon } from "glaze-ui/solid/icon";
import { createTable } from "bisque-ui/solid/functions";
```

The parts, props, variables and `glaze-<part>` classes are the same, so an app that moves to `.rx` later keeps its CSS and changes its import paths. [Bisque's guide](https://github.com/cgaaf/bisque/blob/main/skills/bisque-ui/guides/solidjs.md) shows how to read an `.rx` example as SolidJS.

`solid/` is generated from `src/glaze` by `pnpm gen:solid`, and never edited. `pnpm check` fails when it is out of date.

## Agent skill

The package ships a `glaze-ui` [agent skill](https://agentskills.io) that teaches coding agents how to set up Glaze, compose its parts, pick variants and theme an app. pnpm 12.11 or later links a dependency's skills into your agent directories (`.claude/skills`, `.agents/skills`, `.cursor/skills` and others) after you approve them.

```sh
pnpm approve
```

Choose `glaze-ui`. pnpm records the approval under `permissions` in `pnpm-workspace.yaml` and links the skill on every install. It links only into agent directories that already exist at the workspace root, unless it detects the agent running it. A tarball is approved by its exact source, so pnpm may ask again when you install a new one. Skills from Bisque are not linked, because Glaze copies Bisque instead of depending on it. With another package manager, copy `node_modules/glaze-ui/skills/glaze-ui` into your agent's skills directory.

## Design rules

Every part keeps its Bisque name, so `DialogTrigger` in Bisque is `DialogTrigger` in Glaze. Glaze adds only what a styled library needs: `Icon`, `InputGroup`, `Table`, `DataTable` and the parts it is laid out with (`TableHead`, `TableToolbar`, `TableColumnMenu`, `TablePagination`), the pieces that pages are made of (`Alert`, `Badge`, `Breadcrumb`, `Card`, `DescriptionList`, `Empty`, `InfoTip`, `Item`, `PageHeader`, `SearchField`, `Section`, `Skeleton`, `Spinner`, `TextLink`), the footer parts `DialogFooter`, `AlertDialogFooter`, `DrawerFooter` and `PopoverFooter`, `PromptInputHeader`, `PromptInputTag` and `PromptInputFooter`, and the AI and voice parts `Message`, `ThinkingOrb`, `ThinkingStatus`, `VoiceRing` and `VoiceGlow`. The same few rules apply to every family.

- **Actions.** `Button` and every part that renders a button (dialog, alert dialog, drawer and popover triggers and close buttons, `MenuTrigger`, `FileUploadTrigger`, `ToastAction`) take the same `variant`, `tone` and `size`. Triggers and close buttons default to `outline`. Give a view one `default` action and put it last in the footer. Use `ghost` for Cancel and `destructive` to confirm a deletion. For a quieter removal, keep the variant and add `tone="destructive"`: `<Button variant="ghost" tone="destructive">`. `MenuItem` and `ContextMenuItem` take `variant="destructive"` too.
- **Size and shape.** Controls are 2.25rem tall: 1.5rem at `size="xs"`, 1.75rem at `size="sm"` and 2.75rem at `size="lg"`, each with an icon-only square (`icon-xs`, `icon-sm`, `icon`, `icon-lg`). Controls use `--radius` and surfaces use a slightly larger radius derived from it.
- **Spacing.** Leave 0.5rem between a label and its control, 1rem between fields, and 1.25rem above a footer.
- **Focus.** A text field's border takes the color of `--ring`, with a soft 3px halo of it around (`--field-ring-width`, `--field-ring-opacity`). Everything else gets a 2px `--ring` outline, 2px away.
- **Motion.** A dialog scales up slightly and sharpens as it opens while the page behind blurs and dims lightly. A drawer slides in from its edge. Anchored popups move a few pixels from their anchor. What you add, remove and reorder glides in a `MotionRoot`. Under `prefers-reduced-motion` nothing moves.
- **Surfaces.** What floats (dialogs, drawers, popovers, menus, toasts) is made of `--glass`. Controls and panels are filled with `--surface`. Both are the card color at an opacity the finish sets, so in matte they are solid.
- **Color.** `--primary` marks the main action and what is selected. `--accent` is for status and secondary marks: a meter, today in a calendar. The three glow hues color the thinking orb, the voice ring and glow, and the wash.
- **Disabled.** 55% opacity and a not-allowed cursor.
- **Tables.** A table is a `--surface` panel that scrolls. Its header stays in view, muted and medium weight; a selected row is tinted with `--primary`; what stays put while the rest scrolls, the header and a pinned column, is the solid `--card` in every finish. Rows are `--row-height` tall, or less at `size="sm"`, and `--row-fill` on a row is its color.
- **Scrollbars.** Any part that scrolls shows a thin scrollbar colored by `--scrollbar-thumb` and `--scrollbar-track`. Parts that show scrolling another way hide it: the scroll area draws its own, and time picker columns move with the arrow keys. Use the `scrollbar-thin` and `scrollbar-none` utilities on your own containers. The thumb gets stronger under `prefers-contrast: more`.

## Themes

A theme is two independent choices and a few numbers.

- **Palette**, `data-glaze-theme`: `porcelain` (the default), `celadon`, `terracotta`, `cobalt`, `raku`, `oxblood`, `majolica` or `kintsugi`. A palette is a primary color, an accent and three glow hues. The neutrals lean toward the palette, so backgrounds and borders are never plain grey.
- **Finish**, `data-glaze-finish`: how much color and glass the surfaces carry. `matte` (the default) keeps every surface solid. `satin` turns what floats into glass you can see through, and adds a soft wash behind the page and a light sheen on the primary action. `gloss` lets controls and panels show the page too, and gives primary actions a glow.
- **Color mode**, `data-glaze-mode`: `light` or `dark`. Without it the system setting decides.

Each attribute can sit on the document or on a section.

```html
<html data-glaze-theme="raku" data-glaze-finish="satin">
```

Define a custom theme after importing the library. A palette that sets only `--primary` works: the accent, the glow hues and the tint follow it until you set them. A page with no theme attribute is Porcelain, so a `--primary` set on a bare `:root` keeps Porcelain's blue accent and glow: name your theme as below, or set those too.

```css
[data-glaze-theme="plum"] {
  --primary: light-dark(#6a365e, #e0afd2);
  --primary-foreground: light-dark(white, #32172d);
  --accent: light-dark(#2f6f6a, #9bd8d1);
  --accent-foreground: light-dark(white, #0f302d);
  --radius: 0.65rem;
}
```

A finish is four numbers, so you can set your own in place of a preset.

```css
:root {
  --tint-strength: 6; /* how far the neutrals lean toward the palette: 0 is grey */
  --translucency: 0.4; /* how see-through the surfaces are: 0 is solid, 1 is gloss */
  --wash: 0.3; /* the page's ambient color */
  --sheen: 0.06; /* the highlight on the primary action */
}
```

`--translucency` works with any finish, so matte with a little glass is `:root { --translucency: 0.3 }`. It is one dial so the glass stays consistent: floating layers thin and blur together as it rises, and past 0.6 controls and panels start to show the page. For a mix the dial doesn't make, set `--glass-opacity`, `--glass-blur` or `--surface-opacity` directly.

The neutrals, `--surface` and `--glass` are mixed from the palette and the finish. Set palette tokens on `:root` or an element with `data-glaze-theme`, and finish tokens on `:root` or an element with `data-glaze-finish`, so the mix is made again there. Use the `glaze-glass` class on your own floating surfaces, such as a sticky header, and `glaze-wash` on the element that holds the page background. Under `prefers-reduced-transparency`, `prefers-contrast: more` or forced colors, every finish is solid, including numbers of your own.

Everything else is a variable too: corners, density, type, borders, shadows, the focus ring, speed and easing. Four dials move most of it, and what follows a dial can be set on its own.

```css
:root {
  --radius: 0; /* every corner; --radius-panel for panels alone */
  --spacing: 0.22rem; /* density: every size and gap is a multiple of it */
  --motion: 0.7; /* speed: 0 is still */
  --font: "Inter", sans-serif;
}
```

The full list is in [styles/theme.css](styles/theme.css). A measure only one component has, such as `--dialog-width`, is listed on that component's page in the docs.

Every part has one class to select it by, such as `glaze-dialog-popup`, and passes on the `class` you give it. Glaze's rules are in a cascade layer named `glaze`, so any rule of yours outside a layer wins.

An app that uses Tailwind can keep it. Import `glaze-ui/tailwind.css` after Tailwind, in place of `glaze-ui/styles.css`: it leaves the reset to Tailwind, and your `@theme` wins where both name a variable, such as `--spacing`. Then fix the order of the layers at the top of the page's `<head>`, before any stylesheet:

```html
<style>
  @layer theme, base, glaze, components, utilities;
</style>
```

The stylesheet includes a locally served Geist variable font and a selection of Lucide SVGs. An icon is a variable holding an image, so `--icon-check: url("./my-check.svg")` replaces it everywhere. Add an accessible label to an icon-only control.

## AI and voice

Three families have no Bisque counterpart. They take their colors from the theme, hold still under `prefers-reduced-motion`, and are hidden from assistive technology unless you pass a `label`.

```rx
import { ThinkingStatus } from "./ui/glaze/thinking-orb.rx"
import { VoiceRing } from "./ui/glaze/voice-ring.rx"
import { createMicrophoneLevel } from "./ui/glaze/functions.js"

export default component Assistant() {
  source listening := false
  [level, status] = createMicrophoneLevel(listening)
  <ThinkingStatus state="searching">Searching the kiln log…</ThinkingStatus>
  <VoiceRing state={status == "live" ? "listening" : "idle"} level={level} />
  <button onClick={() => { listening := !listening }}>{listening ? "Stop" : "Listen"}</button>
}
```

- `ThinkingOrb` is a canvas of dots on a sphere with five states: `thinking`, `working`, `searching`, `listening` and `composing`. `ThinkingStatus` puts a small orb beside a shimmering line of text in a live region.
- `VoiceRing` is a ring of light with four states: `idle`, `listening`, `speaking` and `processing`. It is drawn in CSS and follows a `level` from 0 to 1.
- `VoiceGlow` is a surface whose bottom edge lights up with the same `level`. Put a `Textarea` and its buttons inside it.
- `createMicrophoneLevel` returns a microphone's level and whether the browser allowed it. Pass any other level you have, such as the loudness of the reply being spoken.

## Verification

```sh
pnpm check
pnpm exec playwright install
pnpm test:browser
```

The first command runs Oxfmt, type-aware Oxlint, the design check, both type checkers, whether `solid/` is current, and a production docs build. The design check compiles every component and rejects a color or a duration written out, a variable nothing declares, and a rule that styles no element. `rx-tsc` checks ReactiveScript and `tsrs` checks TypeScript.

Browser checks load every documented family from the production build, then exercise keyboard interaction, forms, theme persistence and mobile navigation. Chromium is the default. Set `BROWSER=firefox` or `BROWSER=webkit` to run the same suite in another engine.

Glaze targets current Chrome, Firefox and Safari, following Bisque. It uses native dialogs and popovers, CSS anchor positioning and modern color functions. Package preparation adds an ownership boundary around the pinned Bisque submenu provider so nested menus can mount in production Solid builds. The docs use the same prepared source shipped in the tarball.

The component examples and Bisque API descriptions are adapted from Bisque under its MIT license. Lucide's license is included with the SVG assets.
