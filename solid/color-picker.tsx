// Generated from src/glaze/color-picker.rx: change that.

import { omit } from "solid-js";
import styles from "./color-picker.module.css";
import {
  ColorPickerRoot as BaseColorPickerRoot,
  ColorPickerArea as BaseColorPickerArea,
  ColorPickerAreaCanvas as BaseColorPickerAreaCanvas,
  ColorPickerAreaThumb as BaseColorPickerAreaThumb,
  ColorPickerSlider as BaseColorPickerSlider,
  ColorPickerChannelInput as BaseColorPickerChannelInput,
  ColorPickerInput as BaseColorPickerInput,
  ColorPickerSwatch as BaseColorPickerSwatch,
  ColorPickerSwatches as BaseColorPickerSwatches,
  ColorPickerSwatchItem as BaseColorPickerSwatchItem,
  ColorPickerEyeDropper as BaseColorPickerEyeDropper,
} from "bisque-ui/solid/color-picker/color-picker";
import { type DivProps } from "bisque-ui/solid/types";
import { buttonStyles, type ButtonStyle } from "./button.tsx";
import { inputStyles } from "./internal/input.tsx";
import { rangeStyles } from "./internal/range.tsx";

// It lays out the parts in it, one above the other.
export function ColorPickerRoot(props: Parameters<typeof BaseColorPickerRoot>[0]) {
  return (
    <BaseColorPickerRoot {...props} class={[styles["glaze-color-picker-root"], props.class]}>
      {props.children}
    </BaseColorPickerRoot>
  );
}

// A Glaze addition with no Bisque part: the same layout for parts that aren't straight in the root, such as those in a
// PopoverPopup.
export function ColorPickerPanel(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-color-picker-panel"], rest.class]}>
      {props.children}
    </div>
  );
}

export function ColorPickerArea(props: Parameters<typeof BaseColorPickerArea>[0]) {
  return (
    <BaseColorPickerArea {...props} class={[styles["glaze-color-picker-area"], props.class]}>
      {props.children}
    </BaseColorPickerArea>
  );
}

export function ColorPickerAreaCanvas(props: Parameters<typeof BaseColorPickerAreaCanvas>[0]) {
  return (
    <BaseColorPickerAreaCanvas
      {...props}
      class={[styles["glaze-color-picker-area-canvas"], props.class]}
    />
  );
}

export function ColorPickerAreaThumb(props: Parameters<typeof BaseColorPickerAreaThumb>[0]) {
  return (
    <BaseColorPickerAreaThumb
      {...props}
      class={[styles["glaze-color-picker-area-thumb"], props.class]}
    >
      {props.children}
    </BaseColorPickerAreaThumb>
  );
}

export function ColorPickerSlider(props: Parameters<typeof BaseColorPickerSlider>[0]) {
  return (
    <BaseColorPickerSlider
      {...props}
      class={[rangeStyles["glaze-range"], styles["glaze-color-picker-slider"], props.class]}
    />
  );
}

export function ColorPickerChannelInput(props: Parameters<typeof BaseColorPickerChannelInput>[0]) {
  return (
    <BaseColorPickerChannelInput
      {...props}
      class={[inputStyles["glaze-input"], styles["glaze-color-picker-channel-input"], props.class]}
    />
  );
}

export function ColorPickerInput(props: Parameters<typeof BaseColorPickerInput>[0]) {
  return (
    <BaseColorPickerInput
      {...props}
      class={[inputStyles["glaze-input"], styles["glaze-color-picker-input"], props.class]}
    />
  );
}

export function ColorPickerSwatch(props: Parameters<typeof BaseColorPickerSwatch>[0]) {
  return (
    <BaseColorPickerSwatch {...props} class={[styles["glaze-color-picker-swatch"], props.class]}>
      {props.children}
    </BaseColorPickerSwatch>
  );
}

export function ColorPickerSwatches(props: Parameters<typeof BaseColorPickerSwatches>[0]) {
  return (
    <BaseColorPickerSwatches
      {...props}
      class={[styles["glaze-color-picker-swatches"], props.class]}
    >
      {props.children}
    </BaseColorPickerSwatches>
  );
}

export function ColorPickerSwatchItem(props: Parameters<typeof BaseColorPickerSwatchItem>[0]) {
  return (
    <BaseColorPickerSwatchItem
      {...props}
      class={[styles["glaze-color-picker-swatch-item"], props.class]}
    />
  );
}

// A pipette, named "Pick a color from the screen". Pass `aria-label` for another language, and children for another symbol.
export function ColorPickerEyeDropper(
  props: Parameters<typeof BaseColorPickerEyeDropper>[0] & ButtonStyle,
) {
  const rest = omit(props, "variant", "tone", "size");
  return (
    <BaseColorPickerEyeDropper
      aria-label="Pick a color from the screen"
      {...rest}
      class={[
        "glaze-glyph",
        buttonStyles["glaze-button"],
        styles["glaze-color-picker-eye-dropper"],
        rest.class,
      ]}
      data-variant={props.variant === undefined ? "outline" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "icon" : props.size}
    >
      {rest.children}
    </BaseColorPickerEyeDropper>
  );
}
