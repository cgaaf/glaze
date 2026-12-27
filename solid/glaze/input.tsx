import { Input as BaseInput } from "../bisque/input/input.tsx";
import { inputStyles } from "./internal/input.tsx";

export function Input(props: Parameters<typeof BaseInput>[0]) {
  return (
    <BaseInput {...props} class={[inputStyles["glaze-input"], props.class]}>
      {props.children}
    </BaseInput>
  );
}
