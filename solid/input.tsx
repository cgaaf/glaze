// Generated from src/glaze/input.rx: change that.

import { Input as BaseInput } from "bisque-ui/solid/input/input";
import { inputStyles } from "./internal/input.tsx";

export function Input(props: Parameters<typeof BaseInput>[0]) {
  return (
    <BaseInput {...props} class={[inputStyles["glaze-input"], props.class]}>
      {props.children}
    </BaseInput>
  );
}
