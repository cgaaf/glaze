// Generated from src/glaze/splitter.rx: change that.

import styles from "./splitter.module.css";
import {
  SplitterRoot as BaseSplitterRoot,
  SplitterPanel as BaseSplitterPanel,
  SplitterHandle as BaseSplitterHandle,
} from "bisque-ui/solid/splitter/splitter";

export function SplitterRoot(props: Parameters<typeof BaseSplitterRoot>[0]) {
  return (
    <BaseSplitterRoot {...props} class={[styles["glaze-splitter-root"], props.class]}>
      {props.children}
    </BaseSplitterRoot>
  );
}

export function SplitterPanel(props: Parameters<typeof BaseSplitterPanel>[0]) {
  return (
    <BaseSplitterPanel {...props} class={[styles["glaze-splitter-panel"], props.class]}>
      {props.children}
    </BaseSplitterPanel>
  );
}

export function SplitterHandle(props: Parameters<typeof BaseSplitterHandle>[0]) {
  return (
    <BaseSplitterHandle {...props} class={[styles["glaze-splitter-handle"], props.class]}>
      {props.children}
    </BaseSplitterHandle>
  );
}
