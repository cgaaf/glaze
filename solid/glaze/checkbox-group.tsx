import styles from "./checkbox-group.module.css";
import { CheckboxGroup as BaseCheckboxGroup } from "../bisque/checkbox-group/checkbox-group.tsx";

export function CheckboxGroup(props: Parameters<typeof BaseCheckboxGroup>[0]) {
  return (
    <BaseCheckboxGroup {...props} class={[styles["glaze-checkbox-group"], props.class]}>
      {props.children}
    </BaseCheckboxGroup>
  );
}
