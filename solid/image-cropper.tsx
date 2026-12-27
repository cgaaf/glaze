// Generated from src/glaze/image-cropper.rx: change that.

import { For, createMemo, omit } from "solid-js";
import styles from "./image-cropper.module.css";
import {
  ImageCropperRoot as BaseImageCropperRoot,
  ImageCropperViewport as BaseImageCropperViewport,
  ImageCropperImage as BaseImageCropperImage,
  ImageCropperSelection as BaseImageCropperSelection,
  ImageCropperHandle as BaseImageCropperHandle,
  ImageCropperZoom as BaseImageCropperZoom,
  ImageCropperRotate as BaseImageCropperRotate,
  ImageCropperFlip as BaseImageCropperFlip,
} from "bisque-ui/solid/image-cropper/image-cropper";
import { type CropHandlePosition, type DivProps } from "bisque-ui/solid/types";
import { buttonStyles, type ButtonStyle } from "./button.tsx";
import { rangeStyles } from "./internal/range.tsx";

export function ImageCropperRoot(props: Parameters<typeof BaseImageCropperRoot>[0]) {
  return (
    <BaseImageCropperRoot {...props} class={[styles["glaze-image-cropper-root"], props.class]}>
      {props.children}
    </BaseImageCropperRoot>
  );
}

export function ImageCropperViewport(props: Parameters<typeof BaseImageCropperViewport>[0]) {
  return (
    <BaseImageCropperViewport
      {...props}
      class={[styles["glaze-image-cropper-viewport"], props.class]}
    >
      {props.children}
    </BaseImageCropperViewport>
  );
}

export function ImageCropperImage(props: Parameters<typeof BaseImageCropperImage>[0]) {
  return <BaseImageCropperImage {...props} class={["glaze-image-cropper-image", props.class]} />;
}

export type ImageCropperSelectionProps = {
  // `round` is for a picture that is shown in a circle. It changes how the crop looks: pass `round` to `cropImage` too.
  shape?: "rectangle" | "round";
} & Parameters<typeof BaseImageCropperSelection>[0];

export function ImageCropperSelection(props: ImageCropperSelectionProps) {
  const rest = omit(props, "shape");
  return (
    <BaseImageCropperSelection
      {...rest}
      class={[styles["glaze-image-cropper-selection"], rest.class]}
      data-shape={props.shape === undefined ? "rectangle" : props.shape}
    >
      {rest.children}
    </BaseImageCropperSelection>
  );
}

export function ImageCropperHandle(props: Parameters<typeof BaseImageCropperHandle>[0]) {
  return (
    <BaseImageCropperHandle {...props} class={[styles["glaze-image-cropper-handle"], props.class]}>
      {props.children}
    </BaseImageCropperHandle>
  );
}

// A Glaze addition with no Bisque part: a handle on every edge and corner.
export function ImageCropperHandles() {
  return <For each={positions()}>{(position) => <ImageCropperHandle position={position} />}</For>;
}

// A Glaze addition with no Bisque part: the row of the zoom slider and the buttons under the image.
export function ImageCropperTools(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-image-cropper-tools"], rest.class]}>
      {props.children}
    </div>
  );
}

export function ImageCropperZoom(props: Parameters<typeof BaseImageCropperZoom>[0]) {
  return (
    <BaseImageCropperZoom
      {...props}
      class={[rangeStyles["glaze-range"], styles["glaze-image-cropper-zoom"], props.class]}
    />
  );
}

// An arrow that turns, named "Rotate". Pass `aria-label` for another name, and children for another symbol.
export function ImageCropperRotate(
  props: Parameters<typeof BaseImageCropperRotate>[0] & ButtonStyle,
) {
  const rest = omit(props, "variant", "tone", "size");
  return (
    <BaseImageCropperRotate
      aria-label="Rotate"
      {...rest}
      class={[
        "glaze-glyph",
        buttonStyles["glaze-button"],
        styles["glaze-image-cropper-rotate"],
        rest.class,
      ]}
      data-variant={props.variant === undefined ? "outline" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "icon" : props.size}
    >
      {rest.children}
    </BaseImageCropperRotate>
  );
}

// The same, named "Flip".
export function ImageCropperFlip(props: Parameters<typeof BaseImageCropperFlip>[0] & ButtonStyle) {
  const rest = omit(props, "variant", "tone", "size");
  return (
    <BaseImageCropperFlip
      aria-label="Flip"
      {...rest}
      class={[
        "glaze-glyph",
        buttonStyles["glaze-button"],
        styles["glaze-image-cropper-flip"],
        rest.class,
      ]}
      data-variant={props.variant === undefined ? "outline" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "icon" : props.size}
    >
      {rest.children}
    </BaseImageCropperFlip>
  );
}

const positions = createMemo<CropHandlePosition[]>(() => [
  "nw",
  "n",
  "ne",
  "e",
  "se",
  "s",
  "sw",
  "w",
]);
