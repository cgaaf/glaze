// Generated from src/glaze/separator.rx: change that.

import { Separator as BaseSeparator } from "bisque-ui/solid/separator/separator";

export function Separator(props: Parameters<typeof BaseSeparator>[0]) {
  return <BaseSeparator {...props} class={["glaze-separator", props.class]} />;
}
