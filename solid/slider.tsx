// Generated from src/glaze/slider.rx: change that.

import styles from "./slider.module.css";
import {
  SliderRoot as BaseSliderRoot,
  SliderControl as BaseSliderControl,
  SliderTrack as BaseSliderTrack,
  SliderIndicator as BaseSliderIndicator,
  SliderValue as BaseSliderValue,
  SliderThumb as BaseSliderThumb,
} from "bisque-ui/solid/slider/slider";
import { createSafeProps, guardProps } from "bisque-ui/solid/functions";
import { gaugeStyles } from "./internal/gauge.tsx";

export function SliderRoot(props: Parameters<typeof BaseSliderRoot>[0]) {
  // The part guards the props that can fail. This passes them on as they are, without the compiler asking for a `catch`.
  const safe: Parameters<typeof BaseSliderRoot>[0] = createSafeProps();
  guardProps(
    () => safe,
    () => props,
    [],
    [],
  );
  return (
    <BaseSliderRoot {...safe} class={[styles["glaze-slider-root"], props.class]}>
      {props.children}
    </BaseSliderRoot>
  );
}

export function SliderControl(props: Parameters<typeof BaseSliderControl>[0]) {
  return (
    <BaseSliderControl {...props} class={[styles["glaze-slider-control"], props.class]}>
      {props.children}
    </BaseSliderControl>
  );
}

export function SliderTrack(props: Parameters<typeof BaseSliderTrack>[0]) {
  return (
    <BaseSliderTrack
      {...props}
      class={[gaugeStyles["glaze-gauge-track"], styles["glaze-slider-track"], props.class]}
    >
      {props.children}
    </BaseSliderTrack>
  );
}

export function SliderIndicator(props: Parameters<typeof BaseSliderIndicator>[0]) {
  return (
    <BaseSliderIndicator
      {...props}
      class={[gaugeStyles["glaze-gauge-fill"], "glaze-slider-indicator", props.class]}
    >
      {props.children}
    </BaseSliderIndicator>
  );
}

export function SliderValue(props: Parameters<typeof BaseSliderValue>[0]) {
  return (
    <BaseSliderValue
      {...props}
      class={[gaugeStyles["glaze-gauge-value"], "glaze-slider-value", props.class]}
    />
  );
}

export function SliderThumb(props: Parameters<typeof BaseSliderThumb>[0]) {
  return (
    <BaseSliderThumb {...props} class={[styles["glaze-slider-thumb"], props.class]}>
      {props.children}
    </BaseSliderThumb>
  );
}
