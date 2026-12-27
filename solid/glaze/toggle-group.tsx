import { ToggleGroup as BaseToggleGroup } from "../bisque/toggle-group/toggle-group.tsx";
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
