// Generated from src/glaze/info-tip.rx: change that.

import styles from "./info-tip.module.css";
import { PopoverRoot, PopoverTrigger, PopoverPopup, PopoverTitle } from "./popover.tsx";
import { Icon } from "./icon.tsx";
import type { JSX } from "@solidjs/web";

export type InfoTipProps = {
  // What is explained, as it is written on the screen. The button is named "About" and this.
  about: string;
  // The button's whole name, for another language.
  label?: string;
  // The explanation: a sentence or two. What a person must know before acting stays on the screen instead.
  children: JSX.Element;
};

// Help that isn't needed at every visit, one press away: a quiet button beside the heading, label or control it
// explains. It opens on a press and not on hover, so it works by touch and can hold a link.
export function InfoTip(props: InfoTipProps) {
  return (
    <PopoverRoot>
      <PopoverTrigger
        variant="ghost"
        size="icon-sm"
        aria-label={props.label ?? `About ${props.about}`}
      >
        <Icon name="info" />
      </PopoverTrigger>
      <PopoverPopup>
        <PopoverTitle>{props.about}</PopoverTitle>
        <div class={styles["glaze-info-tip-text"]}>{props.children}</div>
      </PopoverPopup>
    </PopoverRoot>
  );
}
