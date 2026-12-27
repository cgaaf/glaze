// Generated from src/glaze/scroll-area.rx: change that.

import styles from "./scroll-area.module.css";
import {
  ScrollAreaRoot as BaseScrollAreaRoot,
  ScrollAreaViewport as BaseScrollAreaViewport,
  ScrollAreaContent as BaseScrollAreaContent,
  ScrollAreaScrollbar as BaseScrollAreaScrollbar,
  ScrollAreaThumb as BaseScrollAreaThumb,
  ScrollAreaCorner as BaseScrollAreaCorner,
} from "bisque-ui/solid/scroll-area/scroll-area";

export function ScrollAreaRoot(props: Parameters<typeof BaseScrollAreaRoot>[0]) {
  return (
    <BaseScrollAreaRoot {...props} class={[styles["glaze-scroll-area-root"], props.class]}>
      {props.children}
    </BaseScrollAreaRoot>
  );
}

export function ScrollAreaViewport(props: Parameters<typeof BaseScrollAreaViewport>[0]) {
  return (
    <BaseScrollAreaViewport {...props} class={[styles["glaze-scroll-area-viewport"], props.class]}>
      {props.children}
    </BaseScrollAreaViewport>
  );
}

export function ScrollAreaContent(props: Parameters<typeof BaseScrollAreaContent>[0]) {
  return (
    <BaseScrollAreaContent {...props} class={[styles["glaze-scroll-area-content"], props.class]}>
      {props.children}
    </BaseScrollAreaContent>
  );
}

export function ScrollAreaScrollbar(props: Parameters<typeof BaseScrollAreaScrollbar>[0]) {
  return (
    <BaseScrollAreaScrollbar
      {...props}
      keepMounted={props.keepMounted ?? true}
      class={[styles["glaze-scroll-area-scrollbar"], props.class]}
    >
      {props.children}
    </BaseScrollAreaScrollbar>
  );
}

export function ScrollAreaThumb(props: Parameters<typeof BaseScrollAreaThumb>[0]) {
  return (
    <BaseScrollAreaThumb {...props} class={[styles["glaze-scroll-area-thumb"], props.class]} />
  );
}

export function ScrollAreaCorner(props: Parameters<typeof BaseScrollAreaCorner>[0]) {
  return (
    <BaseScrollAreaCorner {...props} class={[styles["glaze-scroll-area-corner"], props.class]} />
  );
}
