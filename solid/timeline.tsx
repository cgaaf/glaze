// Generated from src/glaze/timeline.rx: change that.

import styles from "./timeline.module.css";
import {
  TimelineRoot as BaseTimelineRoot,
  TimelineItem as BaseTimelineItem,
  TimelineTitle as BaseTimelineTitle,
  TimelineTime as BaseTimelineTime,
  TimelineDescription as BaseTimelineDescription,
} from "bisque-ui/solid/timeline/timeline";

export function TimelineRoot(props: Parameters<typeof BaseTimelineRoot>[0]) {
  return (
    <BaseTimelineRoot {...props} class={[styles["glaze-timeline-root"], props.class]}>
      {props.children}
    </BaseTimelineRoot>
  );
}

// An event, with its marker and the line to the next one. Only sighted people see the marker, so say a status that
// matters in the title or the description too.
export function TimelineItem(props: Parameters<typeof BaseTimelineItem>[0]) {
  return (
    <BaseTimelineItem {...props} class={[styles["glaze-timeline-item"], props.class]}>
      {props.children}
    </BaseTimelineItem>
  );
}

export function TimelineTitle(props: Parameters<typeof BaseTimelineTitle>[0]) {
  return (
    <BaseTimelineTitle {...props} class={[styles["glaze-timeline-title"], props.class]}>
      {props.children}
    </BaseTimelineTitle>
  );
}

export function TimelineTime(props: Parameters<typeof BaseTimelineTime>[0]) {
  return (
    <BaseTimelineTime {...props} class={[styles["glaze-timeline-time"], props.class]}>
      {props.children}
    </BaseTimelineTime>
  );
}

export function TimelineDescription(props: Parameters<typeof BaseTimelineDescription>[0]) {
  return (
    <BaseTimelineDescription {...props} class={[styles["glaze-timeline-description"], props.class]}>
      {props.children}
    </BaseTimelineDescription>
  );
}
