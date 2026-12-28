# Glaze

Styled components for ReactiveScript (`.rx`), built on [Bisque](https://github.com/cgaaf/bisque)'s headless parts.
README.md has the design rules; `styles/theme.css` has every theme variable.

## The SolidJS version

`solid/` is the library as plain SolidJS, for apps that can't use ReactiveScript yet. `.rx` is the only source: change it
there, run `pnpm gen:solid` and commit both. Never edit `solid/`. Bisque's `scripts/solid` makes it, so a form it can't
convert is added there. It imports `bisque-ui/solid/…`, and is type-checked on the Solid in `scripts/solid`.

A function an app calls is exported from `src/glaze/functions.js`. A helper is TypeScript in `src/glaze/internal/impl`,
with a `.js`, a `.d.rx` and a `.d.ts` that let `.rx` import it.

## Styling

Vanilla CSS only: no Tailwind, no other CSS tool. `src/glaze/button.rx` is the component to copy from.

- **A component's CSS is a class map in its own `.rx` file**, at the module's top level. The compiler scopes it, and
  Vite loads it with the component.

  ```rx
  styles = <style>
    @layer glaze {
      .glaze-badge {
        padding-inline: var(--item-padding);
        border-radius: var(--radius-full);
        &[data-variant="success"] { background-color: var(--success-soft); color: var(--success) }
        > :global(svg) { width: 1em }
      }
    }
  </style>

  export component Badge({ children, ...rest }: SpanProps) {
    <span {...rest} class={[styles["glaze-badge"], rest.class]}>{children}</span>
  }
  ```

- **Every part has one class, `glaze-<part>`**: `glaze-dialog-popup`. It is also what an app, a test or another
  component selects it by. A part with no styles of its own still gets it, as a plain string. There is no
  `data-glaze` attribute.
- **Pass the caller's class on**, as above. Styles outside a layer beat every layer, so an app's class always wins.
- **Layers nest, so load order never matters**: a part's own rules go straight in `glaze`, a recipe several parts
  share in `glaze.base`, and the first always wins. A part that uses a recipe lists both classes:
  `[buttonStyles["glaze-button"], styles["glaze-select-trigger"], rest.class]`. Shared recipes are exported by the
  module that owns them (`buttonStyles` in `button.rx`) or live in `src/glaze/internal/*.rx`. Never repeat a recipe's
  declarations.
- **No literal that a theme could want to change.** Colors, corners, sizes, gaps, type, shadows, durations, easings
  and opacities come from `styles/theme.css`. A measure only one component has is read with a fallback,
  `width: var(--dialog-width, 26rem)`, named after the part and never declared by Glaze: the docs list it from there.
- **Select by class, then by state**: `&[data-active]`, `&:hover`. A rule whose last part is an attribute, a tag or
  a list in `:is()` is tried against far more elements. Between parts of one file, nest the classes.
- **Transition as few properties as possible** on what repeats in a list or table, and animate `transform`,
  `translate`, `scale` and `opacity` where you can. Under reduced motion the `--duration-*` are already 0, so only
  an endless animation needs its own media query.
- **Forced colors take every background away.** What only a background shows (a selected state, a bar) needs a
  `@media (forced-colors: active)` rule: `forced-color-adjust: none` with `Highlight` and `HighlightText`, as in
  `toggle.rx`. A mask of `currentColor` needs the two lines of `styles/icons.css`.
- Use what the current Chrome, Firefox and Safari all ship, with no fallback for older ones. In Bisque's repository
  `pnpm baseline <feature>` answers whether they do.

### What the 0.4 compiler does to a class map

It drops, without a word, a selector it can't match to the map, so `pnpm lint` compiles every component and fails
on one. What works:

- Only a rule for a class alone (`.glaze-x { … }`) puts the class in the map. Write everything else nested in it.
- Inside `:is()`, `:where()`, `:not()` and `:has()`, wrap the whole pseudo-class: `&:global(:not(:disabled))`.
- Wrap what is not a class of the same map: `> :global(svg)`, `:global([data-ending-style]) &`.
- `@keyframes` names are scoped too.
- A component with a `<style>` of its own drops the `class` that a spread brings to an element. So a function whose
  attributes an app spreads can't bring one: style those elements from the part around them, as `schedule.rx` does.

### Contexts

Write a `provide`, and the markup after it, inside `{if true { … }}` (`src/glaze/section.rx`): without it, a production
build of ReactiveScript 0.4 lets the component's later siblings read the context too.
