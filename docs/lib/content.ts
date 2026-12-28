import catalog from "../catalog.json";
import { themes } from "./theme";
import installCommands from "../snippets/install.sh.txt?highlighted";
import viteConfig from "../snippets/vite.config.ts.txt?highlighted";
import appStylesheet from "../snippets/app.css.txt?highlighted";
import appComponent from "../snippets/app.rx.txt?highlighted";
import themeAttribute from "../snippets/theme-attribute.html.txt?highlighted";
import plumTheme from "../snippets/plum-theme.css.txt?highlighted";
import finishAttribute from "../snippets/finish.css.txt?highlighted";
import dials from "../snippets/dials.css.txt?highlighted";
import adjustPart from "../snippets/adjust-part.css.txt?highlighted";
export const families: Record<string, { name: string; description: string }> = catalog;
export const groups: Record<string, string[]> = {
  "Inputs & forms":
    "button checkbox checkbox-group color-picker combobox autocomplete field fieldset file-upload form image-cropper input listbox native-select number-field otp-field password-input question radio rating scale search-field segmented-control select slider switch tags-input textarea token-input toggle toggle-group tree".split(
      " ",
    ),
  Navigation:
    "accordion breadcrumb collapsible menu menubar navigation-menu pagination table-of-contents stepper tabs text-link toolbar".split(
      " ",
    ),
  Overlays:
    "alert-dialog command context-menu dialog drawer info-tip popover preview-card tooltip trigger-menu".split(
      " ",
    ),
  "Date & time":
    "calendar date-field date-picker date-range-picker schedule time-field time-picker time-range-picker".split(
      " ",
    ),
  "Display & layout":
    "alert avatar badge bar-list card carousel chart data-table description-list empty item meter motion page-header progress scroll-area section separator share-bar skeleton sortable spinner splitter stat table timeline toast waterfall".split(
      " ",
    ),
  "AI & voice": "conversation message prompt-input thinking-orb trace voice-glow voice-ring".split(
    " ",
  ),
};
export function escape(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
export function icon(name: string) {
  return `<span class="glaze-icon" style="--icon:var(--icon-${name})" aria-hidden="true"></span>`;
}
export function heading(section: string, title: string, description: string) {
  return `<div class="breadcrumb"><a href="?">Docs</a>${icon("chevron-right")}${escape(section)}</div><h1>${escape(title)}</h1><p class="lede">${escape(description)}</p>`;
}
/** A file to show: its name and its text as highlighted HTML (the build's `?highlighted`). */
type CodeFile = { label: string; html: string };
let blocks = 0;
/** One or more files behind a shared header: tabs when there are several, and one copy button for the file shown. */
export function codeFiles(files: CodeFile[], className = "") {
  const id = "code-" + ++blocks;
  const name =
    files.length > 1
      ? `<div class="code-tabs" role="tablist" aria-label="Files">${files
          .map(
            (file, index) =>
              `<button role="tab" id="${id}-tab-${index}" aria-controls="${id}-panel-${index}" aria-selected="${index === 0}" tabindex="${index ? -1 : 0}">${escape(file.label)}</button>`,
          )
          .join("")}</div>`
      : `<span class="code-name">${escape(files[0].label)}</span>`;
  const panels = files
    .map(
      (file, index) =>
        `<pre id="${id}-panel-${index}" data-label="${escape(file.label)}"${files.length > 1 ? ` role="tabpanel" aria-labelledby="${id}-tab-${index}"` : ""}${index ? " hidden" : ""}><code translate="no">${file.html}</code></pre>`,
    )
    .join("");
  return `<div class="code-block ${className}"><div class="code-head">${name}<button class="code-copy" data-copy aria-label="Copy ${escape(files[0].label)}" title="Copy">${icon("copy")}${icon("check")}</button><span class="glaze-sr-only" role="status"></span></div><div class="code-body">${panels}</div><button class="code-expand" aria-expanded="false" hidden><span></span>${icon("chevron-down")}</button></div>`;
}
export function codeBlock(html: string, label: string, className = "") {
  return codeFiles([{ label, html }], className);
}
export function directory() {
  return `<section class="directory" id="components"><h2>Components</h2><div class="family-index">${Object.entries(
    groups,
  )
    .map(
      ([group, ids]) =>
        `<section><h3>${group}</h3>${ids.map((id) => `<a href="?component=${id}">${families[id].name}${icon("arrow-up-right")}</a>`).join("")}</section>`,
    )
    .join("")}</div></section>`;
}
export function overview() {
  return (
    '<header class="hero">' +
    heading(
      "Overview",
      "Component library",
      "Styled, accessible components for ReactiveScript. Built on Bisque, with a theme you can make your own.",
    ) +
    `<div class="intro-actions"><a class="start-link" href="?page=installation">Get started ${icon("arrow-right")}</a><a href="#components" class="browse-link">Browse components</a></div></header>
    <section class="studio" id="studio"><div class="studio-heading"><h2>Theme studio</h2><span>${icon("swatch-book")} 8 palettes, 3 finishes</span></div>
    <div class="studio-body"><div class="samples"><div class="sample-fan" role="group" aria-label="Select a theme palette">${Object.entries(
      themes,
    )
      .map(
        ([id, { name }]) =>
          `<button class="sample sample-${id}" data-pick="${id}" aria-label="Apply ${name} theme"><span class="sample-tints"><i></i><i></i><i></i></span><span class="sample-paper"><strong>${name}</strong></span></button>`,
      )
      .join("")}</div>
    <div class="sample-caption"><div><span class="active-dot"></span><strong data-theme-name></strong></div><code data-theme-code></code></div></div>
    <div class="live-example" id="demo"></div></div>
    <div id="studio-tokens"></div>
    <div class="studio-css" data-theme-css>${codeBlock("", "app.css")}</div>
    <div class="studio-footer"><span>${icon("circle-dot")} Changes apply to the whole site and are saved in this browser.</span><span class="studio-links"><button data-design-reset>Reset tokens</button><a href="?page=theming">Theming guide ${icon("arrow-up-right")}</a></span></div></section>` +
    directory()
  );
}
export function installation() {
  return (
    heading(
      "Getting started",
      "Installation",
      "Add the component source to a ReactiveScript app and load the Glaze stylesheet once.",
    ) +
    `<article class="guide"><h2>Install the package</h2><p>From the Glaze checkout, create a package tarball with <code translate="no">pnpm tarball</code>. In your application, install that file along with the runtime and build tools.</p>` +
    codeBlock(installCommands, "Terminal") +
    `<h2>Configure Vite</h2>` +
    codeBlock(viteConfig, "vite.config.ts") +
    `<p>Import your stylesheet from the app entry. In the tsconfig used by <code translate="no">rx-tsc</code>, exclude <code translate="no">**/*.d.rx</code>. Date and time components use the browser’s Temporal API, which Safari has since 27.3. For older versions, load a polyfill such as <code translate="no">temporal-polyfill/full/global</code>.</p>` +
    codeBlock(appStylesheet, "app.css") +
    `<h2>Use a component</h2>` +
    codeBlock(appComponent, "src/app.rx") +
    `<p>Both Glaze and Bisque live in <code translate="no">src/ui</code> so relative ReactiveScript imports resolve. To upgrade, copy a new version to a fresh directory and merge your changes.</p><p>Keep the three Solid packages at 2.0.4. ReactiveScript 0.4.0 doesn’t recognise the stores of later versions, and effects over lists and objects stop running.</p></article>`
  );
}
export function theming() {
  return (
    heading(
      "Getting started",
      "Theming",
      "Change a few semantic tokens to update controls, overlays, and focus states together.",
    ) +
    `<article class="guide"><h2>Choose a palette</h2><p>A palette is a primary color, an accent and three glow hues. Porcelain is the library default. The docs open in Celadon. Pick a swatch to apply a preset, try the finish, radius, font, elevation and density in the <a href="?#studio">theme studio</a>, or use Theme in the header to change them from any page.</p><div class="palette-options">${Object.entries(
      themes,
    )
      .map(
        ([id, v]) =>
          `<button data-pick="${id}" class="palette-choice sample-${id}"><i></i>${v.name}</button>`,
      )
      .join("")}</div>` +
    codeBlock(themeAttribute, "HTML") +
    `<h2>Choose a finish</h2><p>The finish is a second choice, independent of the palette: how much color and glass the surfaces carry. <strong>Matte</strong>, the default, keeps every surface solid. <strong>Satin</strong> turns what floats (menus, popovers, dialogs, toasts) into glass you can see through, adds a soft wash of the palette behind the page and a light sheen on the primary action. <strong>Gloss</strong> lets controls and panels show the page too, and gives primary actions a glow. Under reduced transparency, increased contrast or forced colors, every finish is solid, including numbers of your own.</p><p>A finish is four numbers. Set <code translate="no">data-glaze-finish</code> for a preset, or set the numbers yourself. One of them, <code translate="no">--translucency</code>, is a dial from 0 to 1 for how see-through the surfaces are, and works with any finish: matte with a little glass is <code translate="no">--translucency: 0.3</code>. The glass thins and blurs together as it rises, and past 0.6 controls and panels start to show the page. Try it with Translucency in the <a href="?#studio">theme studio</a>. The <code translate="no">glaze-glass</code> class gives your own floating surfaces the same treatment, and <code translate="no">glaze-wash</code> paints the ambient color on the element that holds the page background.</p>` +
    codeBlock(finishAttribute, "app.css") +
    `<h2>Define your own theme</h2><p>Apply a theme attribute to the page or a containing element. Define both appearances with CSS <code translate="no">light-dark()</code>. A palette that sets only <code translate="no">--primary</code> works: the accent, the glow hues and the tint of the neutrals follow it until you set them. That holds for a rule on <code translate="no">data-glaze-theme</code>. A page with no theme attribute is Porcelain, so changing <code translate="no">--primary</code> on a bare <code translate="no">:root</code> keeps Porcelain's blue accent and glow: name your theme, or set those too.</p>` +
    codeBlock(plumTheme, "app.css") +
    `<h2>Turn the dials</h2><p>Four numbers reshape the whole app, because the rest of the theme is worked out from them. Everything they move can also be set on its own: <code translate="no">--radius</code> rounds every corner, <code translate="no">--radius-panel</code> only those of panels.</p>` +
    codeBlock(dials, "app.css") +
    `<h2>Theme variables</h2><dl class="tokens">${Object.entries({
      "--primary, --primary-foreground": "Selected controls and primary actions.",
      "--accent, --accent-foreground":
        "A second hue for status and secondary marks: a meter, today in a calendar. Defaults to the primary.",
      "--chart-1 … --chart-6, --chart-ramp":
        "The colors of a chart’s series, in their order, and the hue of a bar that shows an amount or a scale.",
      "--glow-1, --glow-2, --glow-3":
        "The hues of the thinking orb, the voice ring and glow, and the wash. They default to the primary and the accent.",
      "--tint, --tint-strength":
        "The hue the neutrals lean toward, and how far: 0 is grey, 12 is the gloss finish.",
      "--background, --foreground": "Page surface and body text.",
      "--card, --border, --input": "Solid surfaces, dividers, and input borders.",
      "--muted, --muted-foreground": "Secondary surfaces and supporting text.",
      "--translucency":
        "How see-through the surfaces are, from 0 to 1. Matte is 0, satin 0.6, gloss 1. The opacities and the blur below follow it.",
      "--surface, --surface-opacity":
        "What controls and panels are filled with: the card, as see-through as the finish says.",
      "--glass, --glass-opacity, --glass-blur":
        "What floating layers are made of: the card at an opacity, blurring what is behind it.",
      "--wash, --sheen":
        "The strength of the page's ambient color, and of the highlight on the primary action.",
      "--ring, --ring-width, --ring-offset": "The color, width and distance of the focus ring.",
      "--field-ring-width, --field-ring-opacity":
        "The halo around a focused text field, in the color of the ring.",
      "--destructive, --success, --warning, --info":
        "Status. Each has a -foreground for text on it and a -soft fill for text in it.",
      "--primary-hover, --destructive-hover": "The color of a filled control under the pointer.",
      "--primary-gradient, --primary-shadow": "The sheen on the primary action, and its glow.",
      "--radius": "The corner of a control. The next three follow it.",
      "--radius-control, --radius-panel, --radius-mark, --radius-full":
        "Controls, panels and popups, checkboxes, and pills.",
      "--spacing": "The unit of density. Every size and gap below is a multiple of it.",
      "--control-height, --control-padding, --control-gap":
        "Buttons and fields. The first two also come as -xs, -sm and -lg.",
      "--item-height, --item-padding, --list-padding":
        "Items of menus and lists, and the room around them.",
      "--row-height, --cell-padding": "Table rows and cells.",
      "--panel-padding, --popup-padding":
        "Inside a panel in the page, and inside a layer above it.",
      "--field-gap, --form-gap, --footer-gap":
        "Between a label and its field, between fields, and above a row of actions.",
      "--border-width, --icon-size":
        "The line around a control or a panel, and the size of an icon.",
      "--font, --font-mono": "The font stacks.",
      "--text-xs, --text-sm, --text-base": "Type sizes. Each has a --leading- to match.",
      "--weight-medium, --weight-semibold": "Font weights.",
      "--shadow, --shadow-raised":
        "The shadow under what floats, and under a control raised from its track.",
      "--backdrop, --backdrop-blur": "What a dialog or a drawer puts over the page.",
      "--disabled-opacity": "How far a disabled control fades.",
      "--motion": "Speed. 0 is still, 2 takes twice as long. The durations follow it.",
      "--duration-exit, --duration-fast, --duration-base, --duration-slow":
        "A layer leaving, a change of color, a small move, and a dialog or a drawer.",
      "--ease-enter, --ease-exit, --ease-move": "How an entrance, an exit and a move ease.",
      "--ease-spring, --ease-shake": "How a mark lands, and how a wrong answer’s shakes its head.",
      "--enter-scale, --enter-blur, --enter-distance, --enter-slide":
        "What an entering layer comes from.",
      "--press-scale": "The size of a mark while it is pressed.",
      "--scrollbar-thumb, --scrollbar-track": "Scrollbar colors.",
      "--icon-check, --icon-chevron-down, …":
        "An image per icon. Set one to replace an icon everywhere.",
    })
      .map(([name, desc]) => `<dt><code translate="no">${name}</code></dt><dd>${desc}</dd>`)
      .join(
        "",
      )}</dl><p>The neutrals, the surface and the glass are mixed from the palette and the finish, so set palette tokens on <code translate="no">:root</code> or an element with <code translate="no">data-glaze-theme</code>, and finish tokens on <code translate="no">:root</code> or an element with <code translate="no">data-glaze-finish</code>. To take one out of the mix, set it directly: <code translate="no">--background: white</code>.</p><h2>Adjust one component</h2><p>A measure only one component has, such as <code translate="no">--dialog-width</code>, is listed on that component’s page. Set it on the part or on any element around it. For anything else, pass the part a <code translate="no">class</code>, or select it by its own: every part has one, such as <code translate="no">glaze-dialog-popup</code>. Glaze’s rules are in a cascade layer, so any rule of yours outside a layer wins.</p>` +
    codeBlock(adjustPart, "app.css") +
    "</article>"
  );
}
