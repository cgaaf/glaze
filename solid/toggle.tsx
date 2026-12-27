// Generated from src/glaze/toggle.rx: change that.

import styles from "./toggle.module.css";
import { Toggle as BaseToggle } from "bisque-ui/solid/toggle/toggle";
import { buttonStyles } from "./button.tsx";

export function Toggle(props: Parameters<typeof BaseToggle>[0]) {
  return (
    <BaseToggle
      {...props}
      class={[buttonStyles["glaze-button"], styles["glaze-toggle"], props.class]}
    >
      {props.children}
    </BaseToggle>
  );
}
