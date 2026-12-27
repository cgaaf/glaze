import styles from "./segmented-control.module.css";
import {
  SegmentedControlRoot as BaseSegmentedControlRoot,
  SegmentedControlItem as BaseSegmentedControlItem,
  SegmentedControlIndicator as BaseSegmentedControlIndicator,
} from "../bisque/segmented-control/segmented-control.tsx";

// A row of segments of which one is chosen. It picks a value; to switch between panels of content, use Tabs. The arrow
// keys move and select, and it submits its value with a form. It draws its own SegmentedControlIndicator.
export function SegmentedControlRoot(props: Parameters<typeof BaseSegmentedControlRoot>[0]) {
  return (
    <BaseSegmentedControlRoot
      {...props}
      class={[styles["glaze-segmented-control-root"], props.class]}
    >
      <BaseSegmentedControlIndicator class={styles["glaze-segmented-control-indicator"]} />
      {props.children}
    </BaseSegmentedControlRoot>
  );
}

export function SegmentedControlItem(props: Parameters<typeof BaseSegmentedControlItem>[0]) {
  return (
    <BaseSegmentedControlItem
      {...props}
      class={[styles["glaze-segmented-control-item"], props.class]}
    >
      {props.children}
    </BaseSegmentedControlItem>
  );
}
