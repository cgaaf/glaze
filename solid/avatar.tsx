// Generated from src/glaze/avatar.rx: change that.

import { omit } from "solid-js";
import styles from "./avatar.module.css";
import {
  AvatarRoot as BaseAvatarRoot,
  AvatarImage as BaseAvatarImage,
  AvatarFallback as BaseAvatarFallback,
} from "bisque-ui/solid/avatar/avatar";
import { type SpanProps } from "bisque-ui/solid/types";

export type AvatarRootProps = {
  // `sm` stands in a row of text or a table, `lg` heads a page. `--avatar-size` sets any other.
  size?: "default" | "sm" | "lg";
} & Parameters<typeof BaseAvatarRoot>[0];

export function AvatarRoot(props: AvatarRootProps) {
  const rest = omit(props, "size");
  return (
    <BaseAvatarRoot
      {...rest}
      data-size={props.size === undefined ? "default" : props.size}
      class={[styles["glaze-avatar-root"], rest.class]}
    >
      {props.children}
    </BaseAvatarRoot>
  );
}

export function AvatarImage(props: Parameters<typeof BaseAvatarImage>[0]) {
  return <BaseAvatarImage {...props} class={[styles["glaze-avatar-image"], props.class]} />;
}

export function AvatarFallback(props: Parameters<typeof BaseAvatarFallback>[0]) {
  return (
    <BaseAvatarFallback {...props} class={[styles["glaze-avatar-fallback"], props.class]}>
      {props.children}
    </BaseAvatarFallback>
  );
}

// Several avatars, overlapping. A last AvatarRoot can say how many more there are.
export function AvatarGroup(props: SpanProps) {
  const rest = omit(props, "children");
  return (
    <span {...rest} class={[styles["glaze-avatar-group"], rest.class]}>
      {props.children}
    </span>
  );
}
