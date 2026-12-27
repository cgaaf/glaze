// Generated from src/glaze/carousel.rx: change that.

import { omit } from "solid-js";
import styles from "./carousel.module.css";
import {
  CarouselRoot as BaseCarouselRoot,
  CarouselViewport as BaseCarouselViewport,
  CarouselItem as BaseCarouselItem,
  CarouselPrevious as BaseCarouselPrevious,
  CarouselNext as BaseCarouselNext,
  CarouselIndicator as BaseCarouselIndicator,
  CarouselStatus as BaseCarouselStatus,
  CarouselPlayToggle as BaseCarouselPlayToggle,
} from "bisque-ui/solid/carousel/carousel";
import { type DivProps } from "bisque-ui/solid/types";
import { buttonStyles, type ButtonStyle } from "./button.tsx";

export function CarouselRoot(props: Parameters<typeof BaseCarouselRoot>[0]) {
  return (
    <BaseCarouselRoot {...props} class={[styles["glaze-carousel-root"], props.class]}>
      {props.children}
    </BaseCarouselRoot>
  );
}

export function CarouselViewport(props: Parameters<typeof BaseCarouselViewport>[0]) {
  return (
    <BaseCarouselViewport {...props} class={[styles["glaze-carousel-viewport"], props.class]}>
      {props.children}
    </BaseCarouselViewport>
  );
}

export function CarouselItem(props: Parameters<typeof BaseCarouselItem>[0]) {
  return (
    <BaseCarouselItem {...props} class={[styles["glaze-carousel-item"], props.class]}>
      {props.children}
    </BaseCarouselItem>
  );
}

// A Glaze addition with no Bisque part: the row of buttons, indicators and status under the slides.
export function CarouselControls(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-carousel-controls"], rest.class]}>
      {props.children}
    </div>
  );
}

export function CarouselPrevious(props: Parameters<typeof BaseCarouselPrevious>[0] & ButtonStyle) {
  const rest = omit(props, "variant", "tone", "size");
  return (
    <BaseCarouselPrevious
      {...rest}
      class={[
        "glaze-glyph",
        buttonStyles["glaze-button"],
        styles["glaze-carousel-previous"],
        rest.class,
      ]}
      data-variant={props.variant === undefined ? "outline" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "icon" : props.size}
    >
      {rest.children}
    </BaseCarouselPrevious>
  );
}

export function CarouselNext(props: Parameters<typeof BaseCarouselNext>[0] & ButtonStyle) {
  const rest = omit(props, "variant", "tone", "size");
  return (
    <BaseCarouselNext
      {...rest}
      class={[
        "glaze-glyph",
        buttonStyles["glaze-button"],
        styles["glaze-carousel-next"],
        rest.class,
      ]}
      data-variant={props.variant === undefined ? "outline" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "icon" : props.size}
    >
      {rest.children}
    </BaseCarouselNext>
  );
}

export function CarouselIndicator(props: Parameters<typeof BaseCarouselIndicator>[0]) {
  return (
    <BaseCarouselIndicator {...props} class={[styles["glaze-carousel-indicator"], props.class]}>
      {props.children}
    </BaseCarouselIndicator>
  );
}

export function CarouselStatus(props: Parameters<typeof BaseCarouselStatus>[0]) {
  return <BaseCarouselStatus {...props} class={[styles["glaze-carousel-status"], props.class]} />;
}

export function CarouselPlayToggle(
  props: Parameters<typeof BaseCarouselPlayToggle>[0] & ButtonStyle,
) {
  const rest = omit(props, "variant", "tone", "size");
  return (
    <BaseCarouselPlayToggle
      {...rest}
      class={[
        "glaze-glyph",
        buttonStyles["glaze-button"],
        styles["glaze-carousel-play-toggle"],
        rest.class,
      ]}
      data-variant={props.variant === undefined ? "outline" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "icon" : props.size}
    >
      {rest.children}
    </BaseCarouselPlayToggle>
  );
}
