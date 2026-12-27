// Generated from src/glaze/section.rx: change that.

import {
  action,
  createContext,
  createMemo,
  createSignal,
  omit,
  useContext,
  type Accessor,
} from "solid-js";
import { watch } from "bisque-ui/solid/watch";
import styles from "./section.module.css";
import { createId } from "bisque-ui/solid/functions";
import {
  type DivProps,
  type HeadingProps,
  type SectionElementProps,
  type SpanProps,
} from "bisque-ui/solid/types";

// No alias for <section> in Bisque's types.rx.
export type SectionProps = SectionElementProps;

export const section =
  createContext<Accessor<{ titleId: string; setTitleId: (id: string | undefined) => void }>>();

// A part of a page under its own heading, which names it for assistive technology.
export function SectionRoot(props: SectionProps) {
  const setTitleId = action(function* (id: string | undefined): Generator<unknown, void, any> {
    setOwn(id);
  });
  const generated = createId("section-title");
  const [own, setOwn] = createSignal<string | undefined>(undefined);
  const titleId = createMemo(() => own() ?? generated);
  const rest = omit(props, "children");
  return (
    <SectionProvider value={createMemo(() => ({ titleId: titleId(), setTitleId: setTitleId }))}>
      <section
        aria-labelledby={titleId()}
        {...rest}
        class={[styles["glaze-section-root"], rest.class]}
      >
        {props.children}
      </section>
    </SectionProvider>
  );
}

// The heading, with its count and help beside it and SectionActions at the end of the row.
export function SectionHeader(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-section-header"], rest.class]}>
      {props.children}
    </div>
  );
}

export type SectionTitleProps = {
  // Its place in the page's outline.
  level?: 2 | 3 | 4 | 5 | 6;
} & HeadingProps;

export function SectionTitle(props: SectionTitleProps) {
  const level = createMemo(() => (props.level === undefined ? 2 : props.level));
  const rest = omit(props, "level", "children");
  const s = useContext(section);
  const own = createMemo(() => rest.id || undefined);
  // A title with an id of its own, for a link to the section, still names the section.
  watch(
    () => [own()] as const,
    ([$0]) => {
      return s().setTitleId($0);
    },
  );
  return (
    <h2
      id={s().titleId}
      {...rest}
      class={[styles["glaze-section-title"], rest.class]}
      aria-level={level() === 2 ? undefined : level()}
    >
      {props.children}
    </h2>
  );
}

// How many there are, beside the heading they are under.
export function SectionCount(props: SpanProps) {
  const rest = omit(props, "children");
  return (
    <span {...rest} class={[styles["glaze-section-count"], rest.class]}>
      {props.children}
    </span>
  );
}

export function SectionActions(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-section-actions"], rest.class]}>
      {props.children}
    </div>
  );
}

// A context is its own provider. These are names JSX takes for a component.
const SectionProvider = section;
