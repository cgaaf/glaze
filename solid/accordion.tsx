// Generated from src/glaze/accordion.rx: change that.

import styles from "./accordion.module.css";
import {
  AccordionRoot as BaseAccordionRoot,
  AccordionItem as BaseAccordionItem,
  AccordionTrigger as BaseAccordionTrigger,
  AccordionPanel as BaseAccordionPanel,
} from "bisque-ui/solid/accordion/accordion";
import { disclosureStyles } from "./internal/disclosure.tsx";

export function AccordionRoot(props: Parameters<typeof BaseAccordionRoot>[0]) {
  return (
    <BaseAccordionRoot {...props} class={[styles["glaze-accordion-root"], props.class]}>
      {props.children}
    </BaseAccordionRoot>
  );
}

export function AccordionItem(props: Parameters<typeof BaseAccordionItem>[0]) {
  return (
    <BaseAccordionItem {...props} class={[styles["glaze-accordion-item"], props.class]}>
      {props.children}
    </BaseAccordionItem>
  );
}

export function AccordionTrigger(props: Parameters<typeof BaseAccordionTrigger>[0]) {
  return (
    <BaseAccordionTrigger
      {...props}
      class={[
        disclosureStyles["glaze-disclosure-trigger"],
        styles["glaze-accordion-trigger"],
        props.class,
      ]}
    >
      {props.children}
    </BaseAccordionTrigger>
  );
}

export function AccordionPanel(props: Parameters<typeof BaseAccordionPanel>[0]) {
  return (
    <BaseAccordionPanel
      {...props}
      class={[
        disclosureStyles["glaze-disclosure-panel"],
        styles["glaze-accordion-panel"],
        props.class,
      ]}
    >
      {props.children}
    </BaseAccordionPanel>
  );
}
