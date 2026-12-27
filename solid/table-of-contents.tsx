// Generated from src/glaze/table-of-contents.rx: change that.

import styles from "./table-of-contents.module.css";
import {
  TableOfContentsRoot as BaseTableOfContentsRoot,
  TableOfContentsLink as BaseTableOfContentsLink,
  TableOfContentsIndicator as BaseTableOfContentsIndicator,
} from "bisque-ui/solid/table-of-contents/table-of-contents";

export function TableOfContentsRoot(props: Parameters<typeof BaseTableOfContentsRoot>[0]) {
  return (
    <BaseTableOfContentsRoot
      {...props}
      class={[styles["glaze-table-of-contents-root"], props.class]}
    >
      {props.children}
    </BaseTableOfContentsRoot>
  );
}

export function TableOfContentsLink(props: Parameters<typeof BaseTableOfContentsLink>[0]) {
  return (
    <BaseTableOfContentsLink
      {...props}
      class={[styles["glaze-table-of-contents-link"], props.class]}
    >
      {props.children}
    </BaseTableOfContentsLink>
  );
}

export function TableOfContentsIndicator(
  props: Parameters<typeof BaseTableOfContentsIndicator>[0],
) {
  return (
    <BaseTableOfContentsIndicator
      {...props}
      class={[styles["glaze-table-of-contents-indicator"], props.class]}
    />
  );
}
