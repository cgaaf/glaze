// Generated from src/glaze/checkbox-group.rx: change that.

import styles from "./checkbox-group.module.css";
import { CheckboxGroup as BaseCheckboxGroup } from "bisque-ui/solid/checkbox-group/checkbox-group";

export function CheckboxGroup(props: Parameters<typeof BaseCheckboxGroup>[0]) {
  return (
    <BaseCheckboxGroup {...props} class={[styles["glaze-checkbox-group"], props.class]}>
      {props.children}
    </BaseCheckboxGroup>
  );
}
