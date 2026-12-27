// Generated from src/glaze/menubar.rx: change that.

import { MenubarRoot as BaseMenubarRoot } from "bisque-ui/solid/menubar/menubar";
import { barStyles } from "./internal/bar.tsx";

export function MenubarRoot(props: Parameters<typeof BaseMenubarRoot>[0]) {
  return (
    <BaseMenubarRoot
      {...props}
      class={[
        barStyles["glaze-bar"],
        barStyles["glaze-bar-frame"],
        "glaze-menubar-root",
        props.class,
      ]}
    >
      {props.children}
    </BaseMenubarRoot>
  );
}
