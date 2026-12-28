// Generated from src/glaze/conversation.rx: change that.

import { omit } from "solid-js";
import styles from "./conversation.module.css";
import {
  ConversationRoot as BaseConversationRoot,
  ConversationViewport as BaseConversationViewport,
  ConversationTurn as BaseConversationTurn,
  ConversationScrollButton as BaseConversationScrollButton,
} from "bisque-ui/solid/conversation/conversation";
import { buttonStyles, type ButtonStyle } from "./button.tsx";

export function ConversationRoot(props: Parameters<typeof BaseConversationRoot>[0]) {
  return (
    <BaseConversationRoot {...props} class={[styles["glaze-conversation-root"], props.class]}>
      {props.children}
    </BaseConversationRoot>
  );
}

export function ConversationViewport(props: Parameters<typeof BaseConversationViewport>[0]) {
  return (
    <BaseConversationViewport
      {...props}
      class={[styles["glaze-conversation-viewport"], props.class]}
    >
      {props.children}
    </BaseConversationViewport>
  );
}

export function ConversationTurn(props: Parameters<typeof BaseConversationTurn>[0]) {
  return (
    <BaseConversationTurn {...props} class={[styles["glaze-conversation-turn"], props.class]}>
      {props.children}
    </BaseConversationTurn>
  );
}

export function ConversationScrollButton(
  props: Parameters<typeof BaseConversationScrollButton>[0] & ButtonStyle,
) {
  const rest = omit(props, "variant", "tone", "size", "children");
  return (
    <BaseConversationScrollButton
      aria-label="Go to the end"
      {...rest}
      class={[
        "glaze-glyph",
        buttonStyles["glaze-button"],
        styles["glaze-conversation-scroll-button"],
        rest.class,
      ]}
      data-variant={props.variant === undefined ? "outline" : props.variant}
      data-tone={props.tone === undefined ? "default" : props.tone}
      data-size={props.size === undefined ? "icon-sm" : props.size}
    >
      {props.children}
    </BaseConversationScrollButton>
  );
}
