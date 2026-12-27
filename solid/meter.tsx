// Generated from src/glaze/meter.rx: change that.

import styles from "./meter.module.css";
import {
  MeterRoot as BaseMeterRoot,
  MeterTrack as BaseMeterTrack,
  MeterIndicator as BaseMeterIndicator,
  MeterValue as BaseMeterValue,
  MeterLabel as BaseMeterLabel,
} from "bisque-ui/solid/meter/meter";
import { gaugeStyles } from "./internal/gauge.tsx";

export function MeterRoot(props: Parameters<typeof BaseMeterRoot>[0]) {
  return (
    <BaseMeterRoot {...props} class={[gaugeStyles["glaze-gauge"], "glaze-meter-root", props.class]}>
      {props.children}
    </BaseMeterRoot>
  );
}

export function MeterTrack(props: Parameters<typeof BaseMeterTrack>[0]) {
  return (
    <BaseMeterTrack
      {...props}
      class={[gaugeStyles["glaze-gauge-track"], styles["glaze-meter-track"], props.class]}
    >
      {props.children}
    </BaseMeterTrack>
  );
}

export function MeterIndicator(props: Parameters<typeof BaseMeterIndicator>[0]) {
  return (
    <BaseMeterIndicator
      {...props}
      class={[gaugeStyles["glaze-gauge-fill"], styles["glaze-meter-indicator"], props.class]}
    >
      {props.children}
    </BaseMeterIndicator>
  );
}

export function MeterValue(props: Parameters<typeof BaseMeterValue>[0]) {
  return (
    <BaseMeterValue
      {...props}
      class={[gaugeStyles["glaze-gauge-value"], "glaze-meter-value", props.class]}
    />
  );
}

export function MeterLabel(props: Parameters<typeof BaseMeterLabel>[0]) {
  return (
    <BaseMeterLabel {...props} class={[styles["glaze-meter-label"], props.class]}>
      {props.children}
    </BaseMeterLabel>
  );
}
