// Generated from src/glaze/toggle-group.rx: change that.

import { ToggleGroup as BaseToggleGroup } from "bisque-ui/solid/toggle-group/toggle-group";
import { barStyles } from "./internal/bar.tsx";

export function ToggleGroup(props: Parameters<typeof BaseToggleGroup>[0]) {
  return (
    <BaseToggleGroup
      {...props}
      class={[
        barStyles["glaze-bar"],
        barStyles["glaze-bar-frame"],
        "glaze-toggle-group",
        props.class,
      ]}
    >
      {props.children}
    </BaseToggleGroup>
  );
}
