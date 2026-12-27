import styles from "./toggle.module.css";
import { Toggle as BaseToggle } from "../bisque/toggle/toggle.tsx";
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
