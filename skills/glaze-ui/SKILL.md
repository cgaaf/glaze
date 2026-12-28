---
name: glaze-ui
description: Build UI in a ReactiveScript (.rx) or SolidJS (.tsx) app with glaze-ui, the styled, themeable component library that wraps every Bisque part with scoped CSS and theme variables (Button, Dialog, Drawer, Popover, Menu, Select, Combobox, Field, Form, Tabs, Toast and more). Use when adding or composing Glaze parts, choosing a button variant or size, laying out a dialog or popover footer, building an assistant (conversation, messages, prompt input), showing that it is thinking or a voice is active (thinking orb, voice ring, voice glow), choosing a palette or finish, theming or restyling components, writing CSS beside them, or when an app's code imports from `glaze-ui/solid` or a copied `glaze` folder.
license: MIT
---

# Using Glaze in an app

Glaze is Bisque with styles. Bisque is the headless layer: each part renders one native element with the right
ARIA, keyboard and focus behavior. Glaze wraps every Bisque part under the same name and adds scoped CSS,
a theme made of CSS variables, the Geist font and Lucide icons. So a Glaze app needs no component CSS of its own:
compose the parts, pick variants, and let the theme tokens do the coloring. Both are experimental, like
ReactiveScript 0.4: trust the copied source over memory.

## Find the part before writing it

1. Every part keeps its Bisque name: `DialogTrigger` in Bisque is `DialogTrigger` in Glaze, with the same props
   and behavior. What you know about a Bisque part holds for the Glaze one.
2. Each family is one file in the app's copy, `<copy>/glaze/<family>.rx` (`dialog.rx`, `alert-dialog.rx`,
   `number-field.rx`). List the folder to see every family, and read the family file for its parts. Don't guess
   part or prop names.
3. A Glaze part's props are its Bisque part's props, so the types, defaults, `data-*` attributes and behavior
   are in the adjacent Bisque source, `<copy>/bisque/<family>/<family>.rx`.
4. Glaze adds only these, which have no Bisque counterpart:

| Addition                                                                                                                                    | File                              | What it is                                                                                         |
| ------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- | -------------------------------------------------------------------------------------------------- |
| `Icon`                                                                                                                                      | `icon.rx`                         | A decorative Lucide icon, chosen by `name`.                                                        |
| `InputGroup`                                                                                                                                | `input-group.rx`                  | Wraps a Combobox or Autocomplete input with its trigger or clear button.                           |
| `DialogFooter`, `AlertDialogFooter`, `DrawerFooter`, `PopoverFooter`                                                                        | In each family's file             | The row of actions that ends a popup.                                                              |
| `AlertRoot`, `AlertTitle`, `AlertDescription`, `AlertActions`                                                                               | `alert.rx`                        | A notice in the page, by `tone`. Warnings and failures are announced.                              |
| `Badge`                                                                                                                                     | `badge.rx`                        | A short label for a state, by `tone` and `variant`.                                                |
| `Spinner`, `Skeleton`                                                                                                                       | `spinner.rx`, `skeleton.rx`       | Waiting. `label` says what for; without one they are silent decoration.                            |
| `EmptyRoot`, `EmptyMedia`, `EmptyTitle`, `EmptyDescription`, `EmptyActions`                                                                 | `empty.rx`                        | Says that there is nothing to show, and what to do about it.                                       |
| `CardRoot`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`                                         | `card.rx`                         | A panel that holds one thing.                                                                      |
| `ItemGroup`, `ItemRoot`, `ItemMedia`, `ItemContent`, `ItemTitle`, `ItemDescription`, `ItemLink`, `ItemButton`, `ItemActions`, `ItemChevron` | `item.rx`                         | Rows of people, tasks or files.                                                                    |
| `DescriptionListRoot`, `DescriptionListItem`, `DescriptionListTerm`, `DescriptionListDetails`                                               | `description-list.rx`             | What a record says: a label and a value per line.                                                  |
| `PageHeaderRoot`, `PageHeaderTitle`, `PageHeaderDescription`, `PageHeaderActions`                                                           | `page-header.rx`                  | A page's `<h1>`, a line about it, and its actions.                                                 |
| `SectionRoot`, `SectionHeader`, `SectionTitle`, `SectionCount`, `SectionActions`                                                            | `section.rx`                      | A part of a page, a region named by its heading.                                                   |
| `BreadcrumbRoot`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`                                                                      | `breadcrumb.rx`                   | The way back up. `size="heading"` ends in the page's `<h1>`.                                       |
| `SearchField`                                                                                                                               | `search-field.rx`                 | An `Input` for searching, with a magnifier.                                                        |
| `Scale`, `ScaleGridRoot`, `ScaleGridRow`                                                                                                    | `scale.rx`                        | An answer from 1 to 5 or on steps of your own, for one thing or for several in a grid.             |
| `ChartLegend`                                                                                                                               | `chart.rx`                        | What the colors of a chart mean. See [Surveys, quizzes and reports](#surveys-quizzes-and-reports). |
| `BarListRoot`, `BarListItem`                                                                                                                | `bar-list.rx`                     | Flat bars with names and numbers, such as how many gave each answer.                               |
| `ShareBar`, `ShareBarLegend`                                                                                                                | `share-bar.rx`                    | One bar that shows how a whole is split, such as answers over a scale.                             |
| `StatRoot`, `StatItem`, `StatLabel`, `StatValue`, `StatNote`                                                                                | `stat.rx`                         | The few numbers a report starts with.                                                              |
| `InfoTip`                                                                                                                                   | `info-tip.rx`                     | Help behind a quiet button. Give it `about`, the words it explains.                                |
| `TextLink`                                                                                                                                  | `text-link.rx`                    | A link, underlined inside a `<p>`.                                                                 |
| `Table`                                                                                                                                     | `table.rx`                        | A simple table: a styled `<table>` that you write plain elements in. See [Tables](#tables).        |
| `DataTable`, `TableHead`                                                                                                                    | `data-table.rx`                   | A whole data table, and its header alone. Bisque's Table parts are in this file too.               |
| `TableToolbar`, `TableColumnMenu`, `TablePagination`                                                                                        | `data-table-tools.rx`             | The line above a data table, a menu of its columns, and its row count and pages.                   |
| `MessageRoot`, `MessageContent`, `MessageFooter`                                                                                            | `message.rx`                      | One message of a conversation: a person's in a bubble, an assistant's on the page.                 |
| `PromptInputHeader`, `PromptInputTag`, `PromptInputFooter`                                                                                  | `prompt-input.rx`                 | What a prompt is about, above its field, and controls below it.                                    |
| `TraceTitle`, `TraceNote`, `TraceActions`                                                                                                   | `trace.rx`                        | What a step of a Trace does, a line below it, and buttons at its end.                              |
| `ThinkingOrb`, `ThinkingStatus`                                                                                                             | `thinking-orb.rx`                 | A dot-sphere busy indicator for an assistant, and a pill with the orb and a status line.           |
| `VoiceRing`                                                                                                                                 | `voice-ring.rx`                   | A ring of light that follows a voice level. See [AI and voice](#ai-and-voice).                     |
| `VoiceGlow`                                                                                                                                 | `voice-glow.rx`                   | A surface whose bottom edge lights up with a voice level.                                          |
| `variant` and `size`                                                                                                                        | On every part that draws a button | The shared emphasis and size scale. See [Actions](#actions-variant-and-size).                      |

5. As in Bisque there is no Portal, Positioner, Backdrop or focus-trap part. The top layer, `::backdrop`, `inert`
   and CSS anchor positioning do that work.
6. For a canonical composition of a family, read `node_modules/glaze-ui/docs/examples/<family>.rx`, and
   `node_modules/glaze-ui/docs/examples/<family>/` for its variations (a server-backed dialog, a range
   calendar). Follow them rather than inventing a layout. They are there to read, not to import: their import
   paths point into the package (`../../src/glaze/…`), so write yours to the app's copy, and the `docs/lib`
   modules some of them import are the docs' simulated servers, which the package doesn't ship.

## In a SolidJS app

The same parts are there as `.tsx`, generated from the `.rx`: same props, classes and variables. Nothing is copied and no
ReactiveScript is installed. Install the Bisque commit that the `package.json` of `glaze-ui` names under `devDependencies`.

```bash
pnpm add github:cgaaf/glaze github:cgaaf/bisque#<commit> solid-js @solidjs/web
```

| In `.rx`                                 | In `.tsx`                              |
| ---------------------------------------- | -------------------------------------- |
| `./ui/glaze/dialog.rx`                   | `glaze-ui/solid/dialog`                |
| `./ui/glaze/functions.js`                | `glaze-ui/solid/functions`             |
| `./ui/bisque/functions.js`, `./types.rx` | `bisque-ui/solid/functions`, `…/types` |
| `./ui/bisque/tree/tree.rx`               | `bisque-ui/solid/tree/tree`            |

Solid is 2.0.5 or later. Import `glaze-ui/styles.css` once, and read an `.rx` example as SolidJS by
`node_modules/bisque-ui/skills/bisque-ui/guides/solidjs.md`. The rest of this page holds for both.

## Setup for ReactiveScript

ReactiveScript 0.4 resolves an `.rx` import only by relative path, so the library is copied into the app. Glaze
isn't on npm and currently installs from a local tarball made with `pnpm tarball` in the Glaze repository. Never
`pnpm dlx glaze-ui`: that would run whatever the registry serves under the name.

```bash
pnpm add /path/to/glaze-ui-0.1.0.tgz @reactivescript/runtime solid-js@2.0.4 @solidjs/web@2.0.4 @solidjs/signals@2.0.4
pnpm add -D @reactivescript/compiler @reactivescript/language-server @solidjs/vite-plugin vite
pnpm exec glaze copy src/ui
```

- Keep all three Solid packages at 2.0.4. ReactiveScript 0.4.0 doesn't recognise the stores of 2.0.5 and later: an
  `effect` over a list or an object stops running, with no error. Without `@solidjs/signals`, pnpm picks a newer one.
- The copy writes `src/ui/glaze` (the styled parts) and `src/ui/bisque` (the pinned headless layer they wrap).
- Import parts from the Glaze family file by a path relative to the importing file:
  `import { DialogRoot, DialogTrigger, DialogPopup } from "./ui/glaze/dialog.rx"`. Glaze files are flat, one per
  family. Bisque's are nested, `./ui/bisque/dialog/dialog.rx`.
- Import parts from `glaze`, never from `bisque`: a Bisque part is the same part without its styles. Import from
  the Bisque tree only what Glaze doesn't wrap: contexts and the behavior (props) functions from the family's file, types
  such as `ButtonProps` from `./ui/bisque/types.rx`, and functions such as `mergeProps`, `createTable` and
  `searchItems` from `./ui/bisque/functions.js`, where a comment says what each is for. Nothing from
  `./ui/bisque/internal`.
  `createTree`, which holds the state of a Tree, is one: `./ui/bisque/tree/tree.rx`. So are the primitives for a list
  of your own, `createSelection`, `createListFocus` and `createVirtualRows`, in `./ui/bisque/primitives`.
- Enable `solid()` from `@solidjs/vite-plugin` in Vite, and import a stylesheet with this line from the app's entry.
  Each component brings its own CSS with it.

```css
@import "glaze-ui/styles.css";
```

- An app that also uses Tailwind imports `glaze-ui/tailwind.css` after Tailwind, in place of `glaze-ui/styles.css`, and
  puts `<style>@layer theme, base, glaze, components, utilities;</style>` at the top of its HTML `<head>`.
- The tsconfig that `rx-tsc` reads must exclude the copy's `.d.rx` files: `"exclude": ["**/*.d.rx"]`.
- Date and time families use `Temporal`. Load `temporal-polyfill/full/global` in browsers that lack it.
- `glaze copy` refuses a directory that exists. To upgrade, copy to a fresh directory and compare or merge. The
  copy is yours to edit, but every edit is one to merge again at the next upgrade, so reach for a variant, a
  class or a theme token first.
- Find the copy by searching the app for `glaze/button.rx`.

## Anatomy

Anatomy is Bisque's. A family's `…Root` holds its state and the other parts read it, nested anywhere inside the
Root with your own markup between them. Every part passes `class`, `style`, `id`, `data-*`, `aria-*` and other
attributes on to its element. Every stateful Root works uncontrolled (`defaultOpen`, `defaultValue`) or
controlled (`open` with `onOpenChange`, `value` with `onValueChange`).

```rx
import { DialogRoot, DialogTrigger, DialogPopup, DialogTitle, DialogDescription, DialogClose, DialogFooter } from "./ui/glaze/dialog.rx"
import { Icon } from "./ui/glaze/icon.rx"

export component DeleteProject(props: { onDelete: () => void }) {
  <DialogRoot>
    <DialogTrigger><Icon name="x" /> Delete project</DialogTrigger>
    <DialogPopup>
      <DialogTitle>Delete this project?</DialogTitle>
      <DialogDescription>Its files are removed for everyone.</DialogDescription>
      <DialogFooter>
        <DialogClose variant="ghost">Cancel</DialogClose>
        <DialogClose variant="destructive" onClick={props.onDelete}>Delete</DialogClose>
      </DialogFooter>
    </DialogPopup>
  </DialogRoot>
}
```

No class is needed anywhere in it: the parts arrive styled, spaced and animated.

## Actions: variant and size

One scale, the `ButtonStyle` type in `button.rx`, is shared by `Button` and every part that draws a button.

- `variant`: `"default"` (filled with the primary color), `"secondary"` (muted fill), `"outline"` (bordered),
  `"ghost"` (no border or fill), `"destructive"` (filled with the destructive color), `"link"` (underlined text).
- `tone`: `"default"` or `"destructive"`. A destructive tone keeps the variant's emphasis and draws it, and its
  focus ring, in the destructive color: `<Button variant="ghost" tone="destructive">` for a quiet removal.
  `variant="destructive"` is the filled form, the same as `tone="destructive"` on the default variant.
- `size`: `"xs"` (1.5rem tall), `"sm"` (1.75rem), `"default"` (2.25rem), `"lg"` (2.75rem), and an icon-only
  square at each height: `"icon-xs"`, `"icon-sm"`, `"icon"`, `"icon-lg"`.

| Part                                                                     | Takes                     | Default variant |
| ------------------------------------------------------------------------ | ------------------------- | --------------- |
| `Button`                                                                 | `variant`, `tone`, `size` | `default`       |
| `DialogTrigger`, `AlertDialogTrigger`, `DrawerTrigger`, `PopoverTrigger` | `variant`, `tone`, `size` | `outline`       |
| `DialogClose`, `AlertDialogClose`, `DrawerClose`, `PopoverClose`         | `variant`, `tone`, `size` | `outline`       |
| `MenuTrigger`, `FileUploadTrigger`, `ToastAction`                        | `variant`, `tone`, `size` | `outline`       |
| `MenuItem`, `ContextMenuItem`                                            | `variant` only            | none            |

- `MenuItem` and `ContextMenuItem` take only `"default"` or `"destructive"`, to mark an item that deletes or
  discards something.
- No other part takes `variant`, `tone` or `size`. `SelectTrigger`, `ComboboxTrigger`, `TabsTab` and the rest have one
  look; don't pass them a variant.
- Give a view one `default` action and put it last in the footer. Use `ghost` for Cancel and `destructive` to
  confirm a deletion.
- An action that also closes its popup is a `…Close` part with the action's variant, as above: your `onClick`
  runs before the part closes the popup. An action that must finish first is a `Button` and a controlled Root.
- `Icon` takes `name` and `class` only. `name` is one of the `IconName` union in `icon.rx`, a selection of
  Lucide, not all of it: read the union before choosing. An icon is `aria-hidden`, so give an icon-only control
  a label: `<Button size="icon" variant="ghost" aria-label="Settings"><Icon name="settings" /></Button>`.

## Design rules

The same few rules hold in every family. Match them in the markup you write around the parts.

- **Size and shape.** Controls are 2.25rem tall, 1.75rem at `size="sm"`. Controls use `--radius` and
  surfaces a slightly larger radius derived from it, `--radius-panel`.
- **Spacing.** 0.5rem between a label and its control (`--field-gap`), 1rem between fields (`--form-gap`), 1.25rem
  above a footer (`--footer-gap`). The footer parts set their own space; don't add a margin to them.
- **Focus.** A text field's border takes the color of `--ring`, with a soft 3px halo of it around
  (`--field-ring-width`, `--field-ring-opacity`). Everything else gets a 2px `--ring` outline, 2px away. Don't remove outlines or draw your own.
- **Motion.** A dialog scales up slightly and sharpens as it opens while the page behind blurs and dims lightly.
  A drawer slides in from its edge. Anchored popups move a few pixels from their anchor. Under
  `prefers-reduced-motion` nothing moves. All of it is built in. For what the app itself adds, removes or
  reorders, use `MotionRoot`.
- **Disabled.** 55% opacity and a not-allowed cursor.
- **Scrollbars.** Any part that scrolls shows a thin scrollbar colored by `--scrollbar-thumb` and
  `--scrollbar-track`. Parts that show scrolling another way hide it: the scroll area draws its own, and time
  picker columns move with the arrow keys. On your own scroll containers set `scrollbar-width: thin`, or
  `none` where something else already shows that the content scrolls.
- **Combobox and Autocomplete.** Put the input and its optional trigger or clear button directly inside
  `InputGroup`. It reserves room for the actions inside the field and keeps the popup aligned with the field.
  Keep the input full width: the popup is anchored to its border box.

## Pages, lists and states

- `tone` is one scale on `Badge` and `AlertRoot`: `"default"`, `"info"`, `"success"`, `"warning"` or
  `"destructive"`. Say the state in words too; the color is never the only sign.
- For a list of things, use `ItemGroup`. Use `variant="plain"` inside a `CardRoot`. To make a row open a page, wrap
  the words that name it in an `ItemLink`: the whole row becomes the target, and `ItemActions` stay their own
  controls above it. For a row that does something here use `ItemButton`, with `aria-pressed` if it can be chosen. Don't
  wrap a row in an `<a>` or give it an `onClick`.
- While a list loads, keep the group, set `aria-busy` on it, and put a `Skeleton shape="text"` inside the
  `ItemTitle` or `ItemDescription` each line will be, so nothing moves when the answer comes.
- `AlertRoot` is for a failure or a limit where it happened, with its retry in `AlertActions`. For an answer that is
  needed before going on, use AlertDialog; for a passing confirmation, Toast.
- `NativeSelect` is the browser's select in a box: `class` and `style` go on the box, `size="sm"` fits it to a row. Use it
  for a short list of plain words, and `Select` or `Combobox` for options with pictures, search or loading. For its
  options write plain `<option>` and `<optgroup>`.
- `<Button pending={saving}>` waits: a spinner stands in place of the words at the same size, the button keeps the focus
  and ignores presses. Don't change the label or build a spinner yourself.
- Glaze draws what these need, so write no element for it: the raised segment of `SegmentedControlRoot`, the numbers,
  checks and lines of a stepper, the markers of a timeline, the stars of a rating (`<RatingItem value={1} />`) and the
  eye of `PasswordInputToggle`.
- For a command palette put `CommandRoot` straight in a `DialogPopup`, which it fills to the edges, and open it with
  `createShortcut("mod+k", …)` from `<copy>/bisque/primitives/shortcut.rx`. In the page it is a panel of its own.
- `TokenInput` is a text with tokens in it, and `TriggerMenuTokenInput` the same with suggestions after an @. A mention
  has its @ and the primary color. Style another type by its `data-token`, from a class on the input.
- In a popover, `ColorPickerRoot` goes around the `PopoverRoot`, so that a `ColorPickerSwatch` in the trigger shows the
  color, and the parts go in a `ColorPickerPanel` in the popup, which lays them out as the root does.
- `CarouselItem` has no look: put a card or a picture in it. Set `--carousel-slides` on the viewport for how many show,
  and put the buttons, `CarouselIndicator`s and status in `CarouselControls`.
- `WaterfallRoot` and its rows share `--waterfall-columns`, with the bars' column last. `WaterfallLines`, after the header,
  draws a line at each tick and holds the `WaterfallMark`s. The rows come from `createWaterfall`, in
  `<copy>/bisque/waterfall/waterfall.rx`.
- Under an `ImageCropperViewport`, `ImageCropperTools` holds the zoom and the buttons. `ImageCropperHandles` is all eight
  handles. Make the picture with `cropImage`, from `<copy>/bisque/functions.js`.
- `AvatarRoot` takes `size` (`"sm"`, `"default"`, `"lg"`), and `AvatarGroup` overlaps several.
- Set the heading a `CardTitle` or `SectionTitle` renders with `level`, to fit the page's outline.

## AI and voice

For an assistant or a voice interface. Read each family file for its props. A whole assistant to copy is
`node_modules/glaze-ui/docs/examples/conversation/assistant.rx`. `trace.rx` shows what an assistant does (a chain of thought,
a tool call, a queue): `docs/examples/trace/` has each, a plan to approve and a receipt with undo.

```rx
import { ThinkingStatus } from "./ui/glaze/thinking-orb.rx"
import { VoiceRing } from "./ui/glaze/voice-ring.rx"
import { Button } from "./ui/glaze/button.rx"
import { createMicrophoneLevel } from "./ui/glaze/functions.js"

export default component Assistant() {
  source listening := false
  [level, status] = createMicrophoneLevel(listening)
  <ThinkingStatus state="searching">Searching the kiln log…</ThinkingStatus>
  <VoiceRing state={status == "live" ? "listening" : "idle"} level={level} />
  <Button onClick={() => { listening := !listening }}>{listening ? "Stop" : "Listen"}</Button>
}
```

- `ConversationTurn` holds a question and all that answers it: a `MessageRoot from="user"`, then one `from="assistant"`
  with `MessageContent` for words and rows, tables or pictures beside it. Loop over a keyed list
  (`turns key id = …`), so that what is there stays when the conversation is loaded again.
- Return the request's promise from `PromptInputRoot`'s `onSend`: the text comes back if it fails. `replying` and `onStop`
  turn Send into Stop.
- `ThinkingOrb` takes `state` (`"thinking"`, `"working"`, `"searching"`, `"listening"`, `"composing"`), `tone`
  (`"mono"` draws in the text color, `"spectrum"` in the theme's glow hues) and `size` (`"sm"`, `"default"`,
  `"lg"`, or set `--orb-size` on the part itself). Use `ThinkingStatus` when there is text to show: it is the live
  region, so keep it mounted and change its text and `state` rather than mounting a new one per step.
- `VoiceRing` and `VoiceGlow` take `state` (`"idle"`, `"listening"`, `"speaking"`, `"processing"`) and `level`,
  a number from 0 to 1. `createMicrophoneLevel(active)` gives a microphone's level and a status of `"off"`,
  `"asking"`, `"live"` or `"blocked"`; bind both, and tell the user when it is blocked. While the assistant
  speaks, pass the loudness of its audio instead.
- `VoiceGlow` draws the card itself. Put a `Textarea` or `Input` directly inside it and it drops the field's
  own border and background and shows the field's focus ring on the card.
- These are decoration beside text that says the same thing. Pass `label` only when no such text is shown.
- The orb and the voice parts take their colors from the theme. Don't set colors on them except through `color`
  with `tone="mono"`, or the `--glow-1`, `--glow-2` and `--glow-3` tokens.

## Tables

Two tables with one look. Take `Table` for rows that are only read, and `DataTable` once something sorts, filters,
selects, groups, pages or scrolls through more than a few hundred rows.

`Table` styles the elements inside it, so there are no parts for a row or a cell. On a card, `variant="plain"`:

```rx
<Table aria-label="Orders">
  <thead><tr><th scope="col">Order</th><th scope="col" data-align="end">Total</th></tr></thead>
  <tbody>
    {for order in orders {
      <tr><th scope="row">{order.id}</th><td data-align="end">{order.total}</td></tr>
    }}
  </tbody>
</Table>
```

`DataTable` takes the table that `createTable` makes, and writes the header, the rows, the footer and the empty line:

```rx
import { createTable } from "./ui/bisque/functions.js"
import { DataTable, TableSearch } from "./ui/glaze/data-table.rx"
import { TableToolbar, TableColumnMenu, TablePagination } from "./ui/glaze/data-table-tools.rx"

export component Orders(props: { orders: Order[] }) {
  table = createTable({
    rows: props.orders,
    columns: [
      { id: "select", width: 44, sort: false, hide: false, search: false },
      { key: "id", header: "Order", hide: false },
      { key: "total", header: "Total", align: "end", text: total => total.toFixed(2) },
    ],
    defaultState: { pageSize: 20 },
  })
  <TableToolbar><TableSearch table={table} aria-label="Search orders" /><TableColumnMenu table={table} /></TableToolbar>
  <DataTable table={table} rowHeader="id" aria-label="Orders" />
  <TablePagination table={table} />
}
```

- The options, the state and the methods are described where they are declared, `<copy>/bisque/internal/impl/table.ts`.
  `table.state` is plain data, `table.set("sort", …)` writes it, and a server's table passes `state`, `on…Change` and
  `manual`. A handler written in the call can't assign to a `source`: declare it as an `action`.
- For cells with markup of your own, write the rows as `DataTable`'s children: loop over `table.rows` and
  `table.columns`, with `<TableRow row={row}>` and `<td {...tableCell(column)}>` (`tableCell` is in
  `<copy>/bisque/table/table.rx`), and branch on `column.id`. Don't make a component for every cell.
- A column with the id `select` holds the checkboxes. `footer: true` on a column shows its total.
- More than a few hundred rows: `window={createTableWindow(table, { rowHeight: 44 })}`. Set `--table-height` around
  the table (it is its frame's, as is `--table-overflow`), and loop over `window.rows` if you write the rows.
- `resizable` gives each column a handle. With a width on every column the table is as wide as they are; leave one
  without to fill the place.
- Style through variables on the table or around it: `--row-height`, `--cell-padding`, `--table-header-fill`,
  `--table-row-hover`, `--table-row-selected`, and `--row-fill` on a row (stripes:
  `tbody tr:nth-child(even) { --row-fill: var(--muted) }`). To hide a column in a narrow place, use a container query:
  its cells in a data table all carry `data-column`.
- A header taller than one line per level (wrapped text, a row of filters) with pinned rows: set
  `--table-header-height` around the table, so they stick below it.
- Never put a table, row or column in a `source` or a keyed equation (`x key id = …`).
- The examples are `node_modules/glaze-ui/docs/examples/table.rx`, `node_modules/glaze-ui/docs/examples/data-table.rx`
  and the files in `node_modules/glaze-ui/docs/examples/data-table/`.

## Schedules, and hundreds of cells

A month, a week or a timetable whose cells hold any number of items is a `Schedule`. Only what is in view is in the page, so it
stays quick however many there are:

```rx
import { createSchedule } from "./ui/bisque/functions.js"
import { scheduleRow, scheduleCell, scheduleItems, scheduleItem } from "./ui/bisque/schedule/schedule.rx"
import { popoverGroupTrigger } from "./ui/bisque/popover/popover.rx"
import { ScheduleRoot, ScheduleHeader, ScheduleBody } from "./ui/glaze/schedule.rx"
```

- Copy `node_modules/glaze-ui/docs/examples/schedule.rx` (a month with a compact switch and one popover),
  `node_modules/glaze-ui/docs/examples/schedule/calendar.rx` (a calendar with filters and days that open), or
  `node_modules/glaze-ui/docs/examples/schedule/rooms.rx` (rooms by dates, with one tooltip).
- Rows, cells and items are plain elements with those functions' attributes, which is also what Glaze styles them by.
  Don't make a component for each.
- One popup for all: `PopoverTriggerGroup` or `TooltipTriggerGroup` around the schedule and
  `{...popoverGroupTrigger(item.id)}` on each item, never a `PopoverRoot` in each cell. It works around any buttons.
- `data-tone` on an item colors it. A `<small>` in it is its second line, which `size="sm"` on `ScheduleBody` hides; pass
  `createSchedule` another `layout` with it, so that everything moves into place.
- Set `--schedule-height`, `--schedule-column-width`, `--schedule-name-width` (the column of `role="rowheader"`),
  `--schedule-row-height` and `--schedule-gap` around it.
- `rows` and `items` are equations of their own, not made inside `createSchedule`'s options, and neither the schedule nor a
  row, cell or item goes in a `source` or a keyed equation. More at https://bisque-ui.dev/components/schedule/.

## Surveys, quizzes and reports

There is no Survey or Report component: they are a form of fields and a page of cards. Start from a copy in
`node_modules/glaze-ui/docs/examples/`: `question/survey.rx` (questions that depend on another, what is missing),
`question/builder.rx` (writing and ordering questions), `question/quiz.rx` (one at a time, checked, with a score) or
`chart/report.rx` (numbers, a chart, bars and comments for a group of people).

- A question is a `FieldRoot` whose `FieldLabel` is its text. Its control is a `QuestionRoot` (answers to choose from), a
  `Scale` or a `Textarea`. `value` of a `QuestionRoot` is always a list, also without `multiple`.
- Put a question that depends on another inside `{if … { … }}`: it is then neither required nor sent.
- `exclusive` names answers such as "None of these", which clear the rest. `max` limits how many are chosen.
- `marks="letters"` gives answers a letter in place of a radio. `answer` marks them right and wrong, with a
  `QuestionVerdict` in each. An answer in the page can be read by anyone: in a test that counts, ask the server.
- Pick by what the numbers are: `StatRoot` for the few that matter most, `BarListRoot` for answers of which people could give
  several, `ShareBar` for one answer each on a scale, `Chart` for something over time.
- Name a chart with `aria-label` and end it with `<div class="glaze-sr-only"><ChartTable /></div>`. A series keeps its color through
  a filter if it has a `color`, such as `var(--chart-2)`; without one it goes by its place.
- What changes places goes directly in a `MotionRoot`, as in these examples: `change={[visited, other]}` for questions that
  come and go, `effect="forward"` or `"back"` for one question at a time. The marks and verdicts of a question move by
  themselves.
- Leave a group with few answers out on the server, not in the page.

## Theme tokens

Everything an app can restyle is a CSS variable, defined in `node_modules/glaze-ui/styles/theme.css`. Each color
is a `light-dark()` pair, so one variable serves both modes.

| Variable                                                          | Used for                                                                                                      |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `--background`, `--foreground`                                    | The page and its text.                                                                                        |
| `--card`                                                          | The solid surface color the two below start from.                                                             |
| `--surface`                                                       | Controls and panels: the card, see-through in gloss.                                                          |
| `--glass`                                                         | Floating layers: popups, menus, toasts.                                                                       |
| `--muted`, `--muted-foreground`                                   | Quiet fills, hover, secondary text.                                                                           |
| `--primary`, `--primary-foreground`, `--primary-soft`             | The main action and selected state.                                                                           |
| `--accent`, `--accent-foreground`                                 | Secondary marks. Not for actions.                                                                             |
| `--destructive`, `--success`, `--warning`, `--info`               | Status. Each has a `-foreground` for text on it and a `-soft` fill for text in it.                            |
| `--glow-1`, `--glow-2`, `--glow-3`                                | The orb, the voice ring and glow, the page wash.                                                              |
| `--border`, `--input`, `--ring`                                   | Dividers and surface edges; control borders; focus.                                                           |
| `--radius`                                                        | Every corner. `--radius-control`, `-panel`, `-mark` and `-full` follow it.                                    |
| `--spacing`                                                       | Density. `--control-height`, `--item-height`, `--panel-padding`, `--field-gap` and the other sizes follow it. |
| `--motion`                                                        | Speed. `--duration-fast`, `-base`, `-slow` and `-exit` follow it.                                             |
| `--font`, `--text-sm`, `--leading-sm`, `--weight-medium`          | Type, with `xs` and `base` sizes and a `semibold` weight.                                                     |
| `--shadow`, `--shadow-raised`, `--backdrop`, `--disabled-opacity` | Elevation, what a dialog puts over the page, and disabled controls.                                           |
| `--scrollbar-thumb`, `--scrollbar-track`                          | Scrollbar colors.                                                                                             |
| `--icon-<name>`                                                   | The image of each icon. Set one to replace it everywhere.                                                     |

- That is the whole list of colors. There is no `secondary`, `popover` or `card-foreground` token:
  `variant="secondary"` is drawn with `--muted`, and text on a card is `--foreground`.
- A theme is two independent choices. The palette, `data-glaze-theme`: `"porcelain"` (the default),
  `"celadon"`, `"terracotta"`, `"cobalt"`, `"raku"`, `"oxblood"`, `"majolica"` or `"kintsugi"`. The finish,
  `data-glaze-finish`: `"matte"` (the default, every surface solid), `"satin"` (floating layers are glass,
  with a soft wash and sheen) or `"gloss"` (controls and panels are see-through too). Appearance follows the
  system; force it with `data-glaze-mode="light"` or `"dark"`. Each attribute can sit on the document or on a
  section.
- A finish is four numbers: `--tint-strength`, `--translucency`, `--wash` and `--sheen`. Set them on `:root`
  in place of a preset to tune one. `--translucency`, from 0 to 1, is how see-through the surfaces are (matte
  0, satin 0.6, gloss 1) and works with any finish: for "matte, but with glassy menus" set
  `:root { --translucency: 0.3 }`. Don't set `--glass-opacity` or `--glass-blur` unless the dial can't make
  the mix; they follow it.
- Give your own floating surface (a sticky header, a command bar) the class `glaze-glass` and a border, and put
  `glaze-wash` on the element that holds the page's background color. Don't write `backdrop-filter` or a gradient
  yourself: they ignore the finish.
- The neutrals, `--surface` and `--glass` are mixed from the palette and the finish where those are set. So
  set palette tokens on `:root` or an element with `data-glaze-theme`, and finish tokens on `:root` or an
  element with `data-glaze-finish`, not on an arbitrary wrapper.
- A custom theme is a rule after the library's import that sets the tokens it changes. Only `--primary` and
  its foreground are needed; the accent, the glow hues and the tint follow the primary until set. Name the
  theme: a page with no theme attribute is Porcelain, so `--primary` on a bare `:root` keeps Porcelain's blue
  accent and glow.

```css
[data-glaze-theme="plum"] {
  --primary: light-dark(#6a365e, #e0afd2);
  --primary-foreground: light-dark(white, #32172d);
  --accent: light-dark(#2f6f6a, #9bd8d1);
  --accent-foreground: light-dark(white, #0f302d);
  --radius: 0.65rem;
}
```

## Styling and the color rule

- **Theme variables only.** Write plain CSS, in a `<style>` of the view or a stylesheet, and take every color, corner,
  gap, type size and duration from a variable: `color: var(--muted-foreground)`, `gap: calc(var(--spacing) * 3)`,
  `border-radius: var(--radius-panel)`. A raw color ignores the theme and breaks in dark mode.
- If a design needs a color the theme lacks, add a variable beside the theme with a `light-dark()` pair. Hex values
  belong in theme rules, nowhere else.
- To adjust one part, pass it a `class`. Glaze's rules are in a cascade layer, so any rule outside a layer wins. A
  `<style>` in a view scopes its classes to that view's own elements, not to the parts it renders, so take the class
  for a part from a class map: `styles = <style>.wide { width: 100% }</style>` at the top of the file, then
  `<Button class={styles["wide"]}>`.
- To adjust one measure, look for its variable first: `--dialog-width`, `--day-size`, `--avatar-size`. The part's
  source reads it with a fallback, `var(--dialog-width, …)`. Set it on the part or any element around it.
- To restyle a part everywhere, write a rule on its class. A part that renders an element has one,
  `glaze-<family>-<part>` (`.glaze-dialog-popup`, `.glaze-menu-item`), and action parts carry `data-variant` and
  `data-size`. A Root with no element of its own, such as `DialogRoot`, has none.
- State selectors are Bisque's: the platform's where the browser holds the state (`[open]`, `:popover-open`,
  `:checked`, `:user-invalid`, `::backdrop`) and `data-*` where only the library knows (`[data-highlighted]`,
  `[data-popup-open]`, `[data-ending-style]`, `[data-disabled]`).

## Forms and server data

These are Bisque's behavior, unchanged: `FieldRoot` connects a control to its `FieldLabel`, `FieldDescription`
and `FieldError`; `Form` validates on submit and waits for `onFormSubmit`; controls submit through `name`;
`ComboboxRoot`, `AutocompleteRoot` and `SelectRoot` take `loading` while options are on their way. Glaze styles
the invalid state of a field and the empty state of an option list.
A dialog's, menu's or popover's content is rendered when it first opens (a combobox's options when its input is
first focused), and stays after that. A field the form needs before then belongs outside the popup.
For the patterns, read the `server.rx` examples in `node_modules/glaze-ui/docs/examples/<family>/` and
`button/request.rx` beside them, which shows pending, failure and retry on a button.

## Browsers

Current Chrome, Firefox and Safari only, with no fallbacks, following Bisque: native dialogs and popovers, CSS
anchor positioning and modern color functions.
