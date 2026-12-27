// Generated from src/glaze/question.rx: change that.

import { Show, createMemo, omit, useContext } from "solid-js";
import styles from "./question.module.css";
import {
  QuestionRoot as BaseQuestionRoot,
  QuestionChoice as BaseQuestionChoice,
  QuestionControl as BaseQuestionControl,
  QuestionLabel as BaseQuestionLabel,
  QuestionRuleOut as BaseQuestionRuleOut,
  QuestionVerdict as BaseQuestionVerdict,
  question,
} from "bisque-ui/solid/question/question";
import { createSafeProps, guardProps, isEmptyView } from "bisque-ui/solid/functions";
import { type ButtonStyle, buttonStyles } from "./button.tsx";
import { Icon } from "./icon.tsx";
import { checkboxStyles, checkStyles, radioStyles } from "./internal/check.tsx";

export type QuestionRootProps = {
  // What is in front of an answer: a radio or a checkbox, or its letter.
  marks?: "controls" | "letters";
  // `horizontal` puts short answers, such as yes and no, beside each other.
  orientation?: "vertical" | "horizontal";
} & Parameters<typeof BaseQuestionRoot>[0];

export function QuestionRoot(props: QuestionRootProps) {
  // As in RadioGroup: the part guards the props that can fail.
  const safe: Parameters<typeof BaseQuestionRoot>[0] = createSafeProps();
  guardProps(
    () => safe,
    () => props,
    [],
    [],
  );
  return (
    <BaseQuestionRoot
      {...safe}
      class={[styles["glaze-question-root"], props.class]}
      data-marks={props.marks ?? "controls"}
      data-orientation={props.orientation ?? "vertical"}
    >
      {props.children}
    </BaseQuestionRoot>
  );
}

export function QuestionChoice(props: Parameters<typeof BaseQuestionChoice>[0]) {
  return (
    <BaseQuestionChoice {...props} class={[styles["glaze-question-choice"], props.class]}>
      {props.children}
    </BaseQuestionChoice>
  );
}

export function QuestionControl(props: Parameters<typeof BaseQuestionControl>[0]) {
  const q = useContext(question);
  const kind = createMemo(() =>
    q().multiple ? checkboxStyles["glaze-checkbox-root"] : radioStyles["glaze-radio-root"],
  );
  return (
    <BaseQuestionControl
      {...props}
      class={[checkStyles["glaze-check"], kind(), styles["glaze-question-control"], props.class]}
    >
      {props.children}
    </BaseQuestionControl>
  );
}

export function QuestionLabel(props: Parameters<typeof BaseQuestionLabel>[0]) {
  return (
    <BaseQuestionLabel {...props} class={[styles["glaze-question-label"], props.class]}>
      {props.children}
    </BaseQuestionLabel>
  );
}

// Has an icon of its own unless it is given children.
export function QuestionRuleOut(props: Parameters<typeof BaseQuestionRuleOut>[0] & ButtonStyle) {
  const children = createMemo(() => props.children);
  const rest = omit(props, "variant", "tone", "size", "children");
  return (
    <BaseQuestionRuleOut
      {...rest}
      class={[buttonStyles["glaze-button"], styles["glaze-question-rule-out"], rest.class]}
      data-variant={props.variant === undefined ? "ghost" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "icon-sm" : props.size}
    >
      <Show when={isEmptyView(children())} fallback={<>{children()}</>}>
        <Icon name="strikethrough" />
      </Show>
    </BaseQuestionRuleOut>
  );
}

export function QuestionVerdict(props: Parameters<typeof BaseQuestionVerdict>[0]) {
  return <BaseQuestionVerdict {...props} class={[styles["glaze-question-verdict"], props.class]} />;
}
