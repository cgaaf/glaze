// Generated from src/glaze/tags-input.rx: change that.

import styles from "./tags-input.module.css";
import {
  TagsInputRoot as BaseTagsInputRoot,
  TagsInputControl as BaseTagsInputControl,
  TagsInputTag as BaseTagsInputTag,
  TagsInputTagText as BaseTagsInputTagText,
  TagsInputTagRemove as BaseTagsInputTagRemove,
  TagsInputInput as BaseTagsInputInput,
  TagsInputClear as BaseTagsInputClear,
} from "bisque-ui/solid/tags-input/tags-input";
import { iconButtonStyles } from "./internal/icon-button.tsx";
import { inputStyles } from "./internal/input.tsx";
import { tagStyles } from "./internal/tag.tsx";

export function TagsInputRoot(props: Parameters<typeof BaseTagsInputRoot>[0]) {
  return (
    <BaseTagsInputRoot {...props} class={["glaze-tags-input-root", props.class]}>
      {props.children}
    </BaseTagsInputRoot>
  );
}

export function TagsInputControl(props: Parameters<typeof BaseTagsInputControl>[0]) {
  return (
    <BaseTagsInputControl
      {...props}
      class={[
        inputStyles["glaze-input-frame"],
        tagStyles["glaze-tag-frame"],
        "glaze-tags-input-control",
        props.class,
      ]}
    >
      {props.children}
    </BaseTagsInputControl>
  );
}

export function TagsInputTag(props: Parameters<typeof BaseTagsInputTag>[0]) {
  return (
    <BaseTagsInputTag
      {...props}
      class={[tagStyles["glaze-tag"], "glaze-tags-input-tag", props.class]}
    >
      {props.children}
    </BaseTagsInputTag>
  );
}

export function TagsInputTagText(props: Parameters<typeof BaseTagsInputTagText>[0]) {
  return (
    <BaseTagsInputTagText {...props} class={[styles["glaze-tags-input-tag-text"], props.class]}>
      {props.children}
    </BaseTagsInputTagText>
  );
}

export function TagsInputTagRemove(props: Parameters<typeof BaseTagsInputTagRemove>[0]) {
  return (
    <BaseTagsInputTagRemove
      {...props}
      class={[
        "glaze-glyph",
        iconButtonStyles["glaze-icon-button"],
        "glaze-tags-input-tag-remove",
        props.class,
      ]}
    >
      {props.children}
    </BaseTagsInputTagRemove>
  );
}

export function TagsInputInput(props: Parameters<typeof BaseTagsInputInput>[0]) {
  return <BaseTagsInputInput {...props} class={[styles["glaze-tags-input-input"], props.class]} />;
}

export function TagsInputClear(props: Parameters<typeof BaseTagsInputClear>[0]) {
  return (
    <BaseTagsInputClear
      {...props}
      class={[
        "glaze-glyph",
        iconButtonStyles["glaze-icon-button"],
        "glaze-tags-input-clear",
        props.class,
      ]}
    >
      {props.children}
    </BaseTagsInputClear>
  );
}
