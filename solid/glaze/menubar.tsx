import { MenubarRoot as BaseMenubarRoot } from "../bisque/menubar/menubar.tsx";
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
