// Generated from src/glaze/fieldset.rx: change that.

import styles from "./fieldset.module.css";
import {
  FieldsetRoot as BaseFieldsetRoot,
  FieldsetLegend as BaseFieldsetLegend,
} from "bisque-ui/solid/fieldset/fieldset";

export function FieldsetRoot(props: Parameters<typeof BaseFieldsetRoot>[0]) {
  return (
    <BaseFieldsetRoot {...props} class={[styles["glaze-fieldset-root"], props.class]}>
      {props.children}
    </BaseFieldsetRoot>
  );
}

export function FieldsetLegend(props: Parameters<typeof BaseFieldsetLegend>[0]) {
  return (
    <BaseFieldsetLegend {...props} class={[styles["glaze-fieldset-legend"], props.class]}>
      {props.children}
    </BaseFieldsetLegend>
  );
}
