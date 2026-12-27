import styles from "./form.module.css";
import { Form as BaseForm } from "../bisque/form/form.tsx";

export function Form(props: Parameters<typeof BaseForm>[0]) {
  return (
    <BaseForm {...props} class={[styles["glaze-form"], props.class]}>
      {props.children}
    </BaseForm>
  );
}
