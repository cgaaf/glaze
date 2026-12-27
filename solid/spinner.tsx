// Generated from src/glaze/spinner.rx: change that.

import { Show, createMemo, omit } from "solid-js";
import spinnerStyles from "./spinner.module.css";
import { type SpanProps } from "bisque-ui/solid/types";

export type SpinnerProps = {
  // Says what is awaited to assistive technology. Leave it out when text beside the spinner says the same thing. To
  // have it announced as the wait begins, put the spinner in a `role="status"` element that is always on the page.
  label?: string;
} & SpanProps;

// A ring that turns while something is awaited. It is the size of the text around it and takes its color.
export function Spinner(props: SpinnerProps) {
  const label = createMemo(() => props.label);
  const rest = omit(props, "label");
  return (
    <span
      {...rest}
      class={[spinnerStyles["glaze-ring"], "glaze-spinner", rest.class]}
      role={label() === undefined ? undefined : "status"}
      aria-hidden={label() === undefined ? "true" : undefined}
    >
      <Show when={label() !== undefined}>
        <span class="glaze-sr-only">{label()}</span>
      </Show>
    </span>
  );
}

// A turning ring: a Spinner, or on a button with `data-pending`, in place of its content, which keeps its room and
// its name.
export { spinnerStyles };
