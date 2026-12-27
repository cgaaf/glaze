// Generated from src/glaze/file-upload.rx: change that.

import { omit } from "solid-js";
import styles from "./file-upload.module.css";
import {
  FileUploadRoot as BaseFileUploadRoot,
  FileUploadInput as BaseFileUploadInput,
  FileUploadTrigger as BaseFileUploadTrigger,
  FileUploadDropZone as BaseFileUploadDropZone,
  FileUploadItem as BaseFileUploadItem,
  FileUploadItemRemove as BaseFileUploadItemRemove,
  FileUploadItemPreview as BaseFileUploadItemPreview,
} from "bisque-ui/solid/file-upload/file-upload";
import { buttonStyles, type ButtonStyle } from "./button.tsx";
import { iconButtonStyles } from "./internal/icon-button.tsx";

export function FileUploadRoot(props: Parameters<typeof BaseFileUploadRoot>[0]) {
  return (
    <BaseFileUploadRoot {...props} class={[styles["glaze-file-upload-root"], props.class]}>
      {props.children}
    </BaseFileUploadRoot>
  );
}

export function FileUploadInput(props: Parameters<typeof BaseFileUploadInput>[0]) {
  return (
    <BaseFileUploadInput
      {...props}
      class={["glaze-sr-only", "glaze-file-upload-input", props.class]}
    />
  );
}

export function FileUploadTrigger(
  props: Parameters<typeof BaseFileUploadTrigger>[0] & ButtonStyle,
) {
  const rest = omit(props, "variant", "tone", "size", "children");
  return (
    <BaseFileUploadTrigger
      {...rest}
      class={[buttonStyles["glaze-button"], styles["glaze-file-upload-trigger"], rest.class]}
      data-variant={props.variant === undefined ? "outline" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "default" : props.size}
    >
      {props.children}
    </BaseFileUploadTrigger>
  );
}

export function FileUploadDropZone(props: Parameters<typeof BaseFileUploadDropZone>[0]) {
  return (
    <BaseFileUploadDropZone {...props} class={[styles["glaze-file-upload-drop-zone"], props.class]}>
      {props.children}
    </BaseFileUploadDropZone>
  );
}

export function FileUploadItem(props: Parameters<typeof BaseFileUploadItem>[0]) {
  return (
    <BaseFileUploadItem {...props} class={[styles["glaze-file-upload-item"], props.class]}>
      {props.children}
    </BaseFileUploadItem>
  );
}

export function FileUploadItemRemove(props: Parameters<typeof BaseFileUploadItemRemove>[0]) {
  return (
    <BaseFileUploadItemRemove
      {...props}
      class={[
        "glaze-glyph",
        iconButtonStyles["glaze-icon-button"],
        iconButtonStyles["glaze-icon-button-label"],
        "glaze-file-upload-item-remove",
        props.class,
      ]}
    >
      {props.children}
    </BaseFileUploadItemRemove>
  );
}

export function FileUploadItemPreview(props: Parameters<typeof BaseFileUploadItemPreview>[0]) {
  return (
    <BaseFileUploadItemPreview
      {...props}
      class={[styles["glaze-file-upload-item-preview"], props.class]}
    />
  );
}
