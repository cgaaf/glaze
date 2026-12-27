// Generated from src/glaze/progress.rx: change that.

import styles from "./progress.module.css";
import {
  ProgressRoot as BaseProgressRoot,
  ProgressTrack as BaseProgressTrack,
  ProgressIndicator as BaseProgressIndicator,
  ProgressValue as BaseProgressValue,
  ProgressLabel as BaseProgressLabel,
} from "bisque-ui/solid/progress/progress";
import { gaugeStyles } from "./internal/gauge.tsx";

export function ProgressRoot(props: Parameters<typeof BaseProgressRoot>[0]) {
  return (
    <BaseProgressRoot
      {...props}
      class={[gaugeStyles["glaze-gauge"], "glaze-progress-root", props.class]}
    >
      {props.children}
    </BaseProgressRoot>
  );
}

export function ProgressTrack(props: Parameters<typeof BaseProgressTrack>[0]) {
  return (
    <BaseProgressTrack
      {...props}
      class={[gaugeStyles["glaze-gauge-track"], styles["glaze-progress-track"], props.class]}
    >
      {props.children}
    </BaseProgressTrack>
  );
}

export function ProgressIndicator(props: Parameters<typeof BaseProgressIndicator>[0]) {
  return (
    <BaseProgressIndicator
      {...props}
      class={[gaugeStyles["glaze-gauge-fill"], styles["glaze-progress-indicator"], props.class]}
    >
      {props.children}
    </BaseProgressIndicator>
  );
}

export function ProgressValue(props: Parameters<typeof BaseProgressValue>[0]) {
  return (
    <BaseProgressValue
      {...props}
      class={[gaugeStyles["glaze-gauge-value"], "glaze-progress-value", props.class]}
    />
  );
}

export function ProgressLabel(props: Parameters<typeof BaseProgressLabel>[0]) {
  return (
    <BaseProgressLabel {...props} class={[styles["glaze-progress-label"], props.class]}>
      {props.children}
    </BaseProgressLabel>
  );
}
