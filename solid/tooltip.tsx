// Generated from src/glaze/tooltip.rx: change that.

import styles from "./tooltip.module.css";
import {
  TooltipProvider as BaseTooltipProvider,
  TooltipRoot as BaseTooltipRoot,
  TooltipTrigger as BaseTooltipTrigger,
  TooltipTriggerGroup as BaseTooltipTriggerGroup,
  TooltipPopup as BaseTooltipPopup,
  TooltipArrow as BaseTooltipArrow,
} from "bisque-ui/solid/tooltip/tooltip";
import { buttonStyles } from "./button.tsx";
import { popupStyles } from "./internal/popup.tsx";

export function TooltipProvider(props: Parameters<typeof BaseTooltipProvider>[0]) {
  return <BaseTooltipProvider {...props}>{props.children}</BaseTooltipProvider>;
}

export function TooltipRoot(props: Parameters<typeof BaseTooltipRoot>[0]) {
  return <BaseTooltipRoot {...props}>{props.children}</BaseTooltipRoot>;
}

export function TooltipTrigger(props: Parameters<typeof BaseTooltipTrigger>[0]) {
  return (
    <BaseTooltipTrigger
      {...props}
      class={[buttonStyles["glaze-button"], "glaze-tooltip-trigger", props.class]}
    >
      {props.children}
    </BaseTooltipTrigger>
  );
}

// One tooltip for many plain elements, each with `{...tooltipGroupTrigger(value)}` of ../bisque/tooltip/tooltip.rx.
export function TooltipTriggerGroup(props: Parameters<typeof BaseTooltipTriggerGroup>[0]) {
  return (
    <BaseTooltipTriggerGroup {...props} class={["glaze-tooltip-trigger-group", props.class]}>
      {props.children}
    </BaseTooltipTriggerGroup>
  );
}

export function TooltipPopup(props: Parameters<typeof BaseTooltipPopup>[0]) {
  return (
    <BaseTooltipPopup
      {...props}
      class={[popupStyles["glaze-anchored"], styles["glaze-tooltip-popup"], props.class]}
    >
      {props.children}
    </BaseTooltipPopup>
  );
}

export function TooltipArrow(props: Parameters<typeof BaseTooltipArrow>[0]) {
  return (
    <BaseTooltipArrow
      {...props}
      class={[popupStyles["glaze-arrow"], styles["glaze-tooltip-arrow"], props.class]}
    >
      {props.children}
    </BaseTooltipArrow>
  );
}
