// Generated from src/glaze/textarea.rx: change that.

import textareaStyles from "./textarea.module.css";
import { Textarea as BaseTextarea } from "bisque-ui/solid/textarea/textarea";
import { inputStyles } from "./internal/input.tsx";

// Its text is `value` or `defaultValue`, not children.
export function Textarea(props: Omit<Parameters<typeof BaseTextarea>[0], "children">) {
  return (
    <BaseTextarea
      {...props}
      class={[inputStyles["glaze-input"], textareaStyles["glaze-textarea"], props.class]}
    />
  );
}

export { textareaStyles };
