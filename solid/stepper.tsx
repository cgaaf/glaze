// Generated from src/glaze/stepper.rx: change that.

import { omit } from "solid-js";
import styles from "./stepper.module.css";
import {
  StepperRoot as BaseStepperRoot,
  StepperList as BaseStepperList,
  StepperItem as BaseStepperItem,
  StepperTrigger as BaseStepperTrigger,
  StepperTitle as BaseStepperTitle,
  StepperDescription as BaseStepperDescription,
  StepperPanel as BaseStepperPanel,
  StepperPrevious as BaseStepperPrevious,
  StepperNext as BaseStepperNext,
} from "bisque-ui/solid/stepper/stepper";
import { type ButtonStyle, buttonStyles } from "./button.tsx";

export function StepperRoot(props: Parameters<typeof BaseStepperRoot>[0]) {
  return (
    <BaseStepperRoot {...props} class={[styles["glaze-stepper-root"], props.class]}>
      {props.children}
    </BaseStepperRoot>
  );
}

export function StepperList(props: Parameters<typeof BaseStepperList>[0]) {
  return (
    <BaseStepperList {...props} class={[styles["glaze-stepper-list"], props.class]}>
      {props.children}
    </BaseStepperList>
  );
}

export function StepperItem(props: Parameters<typeof BaseStepperItem>[0]) {
  return (
    <BaseStepperItem {...props} class={[styles["glaze-stepper-item"], props.class]}>
      {props.children}
    </BaseStepperItem>
  );
}

// The step's number, which it draws itself, and its StepperTitle.
export function StepperTrigger(props: Parameters<typeof BaseStepperTrigger>[0]) {
  return (
    <BaseStepperTrigger {...props} class={[styles["glaze-stepper-trigger"], props.class]}>
      {props.children}
    </BaseStepperTrigger>
  );
}

export function StepperTitle(props: Parameters<typeof BaseStepperTitle>[0]) {
  return (
    <BaseStepperTitle {...props} class={[styles["glaze-stepper-title"], props.class]}>
      {props.children}
    </BaseStepperTitle>
  );
}

export function StepperDescription(props: Parameters<typeof BaseStepperDescription>[0]) {
  return (
    <BaseStepperDescription {...props} class={[styles["glaze-stepper-description"], props.class]}>
      {props.children}
    </BaseStepperDescription>
  );
}

export function StepperPanel(props: Parameters<typeof BaseStepperPanel>[0]) {
  return (
    <BaseStepperPanel {...props} class={["glaze-stepper-panel", props.class]}>
      {props.children}
    </BaseStepperPanel>
  );
}

export function StepperPrevious(props: Parameters<typeof BaseStepperPrevious>[0] & ButtonStyle) {
  const rest = omit(props, "variant", "tone", "size");
  return (
    <BaseStepperPrevious
      {...rest}
      class={[buttonStyles["glaze-button"], "glaze-stepper-previous", rest.class]}
      data-variant={props.variant === undefined ? "ghost" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "default" : props.size}
    >
      {rest.children}
    </BaseStepperPrevious>
  );
}

export function StepperNext(props: Parameters<typeof BaseStepperNext>[0] & ButtonStyle) {
  const rest = omit(props, "variant", "tone", "size");
  return (
    <BaseStepperNext
      {...rest}
      class={[buttonStyles["glaze-button"], "glaze-stepper-next", rest.class]}
      data-variant={props.variant === undefined ? "default" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "default" : props.size}
    >
      {rest.children}
    </BaseStepperNext>
  );
}
