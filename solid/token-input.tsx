// Generated from src/glaze/token-input.rx: change that.

import tokenInputStyles from "./token-input.module.css";
import { TokenInput as BaseTokenInput } from "bisque-ui/solid/token-input/token-input";
import { inputStyles } from "./internal/input.tsx";
import { textareaStyles } from "./textarea.tsx";

// Text with tokens in it. A mention has its @ and the primary color; style another type by `[data-token="file"]`.
export function TokenInput(props: Parameters<typeof BaseTokenInput>[0]) {
  return (
    <BaseTokenInput
      {...props}
      class={[
        inputStyles["glaze-input"],
        textareaStyles["glaze-textarea"],
        tokenInputStyles["glaze-token-input"],
        props.class,
      ]}
    />
  );
}

export { tokenInputStyles };
