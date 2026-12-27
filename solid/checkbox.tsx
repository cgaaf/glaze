// Generated from src/glaze/checkbox.rx: change that.

import {
  CheckboxRoot as BaseCheckboxRoot,
  CheckboxIndicator as BaseCheckboxIndicator,
} from "bisque-ui/solid/checkbox/checkbox";
import { createSafeProps, guardProps } from "bisque-ui/solid/functions";
import { checkStyles, checkboxStyles } from "./internal/check.tsx";

export function CheckboxRoot(props: Parameters<typeof BaseCheckboxRoot>[0]) {
  // The part guards the props that can fail. This passes them on as they are, without the compiler asking for a `catch`.
  const safe: Parameters<typeof BaseCheckboxRoot>[0] = createSafeProps();
  guardProps(
    () => safe,
    () => props,
    [],
    [],
  );
  return (
    <span class={[checkStyles["glaze-check-shell"], "glaze-checkbox-shell"]}>
      <BaseCheckboxRoot
        {...safe}
        class={[checkStyles["glaze-check"], checkboxStyles["glaze-checkbox-root"], props.class]}
      >
        {props.children}
      </BaseCheckboxRoot>
    </span>
  );
}

export function CheckboxIndicator(props: Parameters<typeof BaseCheckboxIndicator>[0]) {
  return (
    <BaseCheckboxIndicator
      {...props}
      class={[
        checkStyles["glaze-check-indicator"],
        checkboxStyles["glaze-checkbox-indicator"],
        props.class,
      ]}
    >
      {props.children}
    </BaseCheckboxIndicator>
  );
}
