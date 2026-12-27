// Generated from src/glaze/collapsible.rx: change that.

import styles from "./collapsible.module.css";
import {
  CollapsibleRoot as BaseCollapsibleRoot,
  CollapsibleTrigger as BaseCollapsibleTrigger,
  CollapsiblePanel as BaseCollapsiblePanel,
} from "bisque-ui/solid/collapsible/collapsible";
import { buttonStyles } from "./button.tsx";
import { disclosureStyles } from "./internal/disclosure.tsx";

export function CollapsibleRoot(props: Parameters<typeof BaseCollapsibleRoot>[0]) {
  return (
    <BaseCollapsibleRoot {...props} class={["glaze-collapsible-root", props.class]}>
      {props.children}
    </BaseCollapsibleRoot>
  );
}

export function CollapsibleTrigger(props: Parameters<typeof BaseCollapsibleTrigger>[0]) {
  return (
    <BaseCollapsibleTrigger
      {...props}
      class={[
        buttonStyles["glaze-button"],
        disclosureStyles["glaze-disclosure-trigger"],
        "glaze-collapsible-trigger",
        props.class,
      ]}
    >
      {props.children}
    </BaseCollapsibleTrigger>
  );
}

export function CollapsiblePanel(props: Parameters<typeof BaseCollapsiblePanel>[0]) {
  return (
    <BaseCollapsiblePanel
      {...props}
      class={[
        disclosureStyles["glaze-disclosure-panel"],
        styles["glaze-collapsible-panel"],
        props.class,
      ]}
    >
      {props.children}
    </BaseCollapsiblePanel>
  );
}
