// Generated from src/glaze/preview-card.rx: change that.

import styles from "./preview-card.module.css";
import {
  PreviewCardRoot as BasePreviewCardRoot,
  PreviewCardTrigger as BasePreviewCardTrigger,
  PreviewCardPopup as BasePreviewCardPopup,
  PreviewCardArrow as BasePreviewCardArrow,
} from "bisque-ui/solid/preview-card/preview-card";
import { popupStyles } from "./internal/popup.tsx";

export function PreviewCardRoot(props: Parameters<typeof BasePreviewCardRoot>[0]) {
  return <BasePreviewCardRoot {...props}>{props.children}</BasePreviewCardRoot>;
}

export function PreviewCardTrigger(props: Parameters<typeof BasePreviewCardTrigger>[0]) {
  return (
    <BasePreviewCardTrigger {...props} class={[styles["glaze-preview-card-trigger"], props.class]}>
      {props.children}
    </BasePreviewCardTrigger>
  );
}

export function PreviewCardPopup(props: Parameters<typeof BasePreviewCardPopup>[0]) {
  return (
    <BasePreviewCardPopup
      {...props}
      class={[
        "glaze-floating",
        popupStyles["glaze-popup"],
        popupStyles["glaze-anchored"],
        styles["glaze-preview-card-popup"],
        props.class,
      ]}
    >
      {props.children}
    </BasePreviewCardPopup>
  );
}

export function PreviewCardArrow(props: Parameters<typeof BasePreviewCardArrow>[0]) {
  return (
    <BasePreviewCardArrow
      {...props}
      class={[popupStyles["glaze-arrow"], "glaze-preview-card-arrow", props.class]}
    >
      {props.children}
    </BasePreviewCardArrow>
  );
}
