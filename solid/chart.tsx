// Generated from src/glaze/chart.rx: change that.

import { For, Show, createMemo, omit, useContext } from "solid-js";
import styles from "./chart.module.css";
import {
  ChartRoot as BaseChartRoot,
  ChartPlot as BaseChartPlot,
  ChartGrid as BaseChartGrid,
  ChartYAxis as BaseChartYAxis,
  ChartXAxis as BaseChartXAxis,
  ChartLine as BaseChartLine,
  ChartArea as BaseChartArea,
  ChartDot as BaseChartDot,
  ChartColumns as BaseChartColumns,
  ChartCursor as BaseChartCursor,
  ChartTooltip as BaseChartTooltip,
  ChartSlider as BaseChartSlider,
  ChartTable as BaseChartTable,
  chart,
} from "bisque-ui/solid/chart/chart";
import { isEmptyView } from "bisque-ui/solid/functions";
import { type ListProps } from "bisque-ui/solid/types";

// A series without a color takes the theme's, by its place: `--chart-1` to `--chart-6`, and then the muted text's.
export function ChartRoot(props: Parameters<typeof BaseChartRoot>[0]) {
  const series = createMemo(() =>
    props.series.map((each, index) => ({
      ...each,
      color: each.color ?? `var(--chart-${index + 1}, var(--muted-foreground))`,
    })),
  );
  return (
    <BaseChartRoot {...props} series={series()} class={[styles["glaze-chart-root"], props.class]}>
      {props.children}
    </BaseChartRoot>
  );
}

export function ChartPlot(props: Parameters<typeof BaseChartPlot>[0]) {
  return (
    <BaseChartPlot {...props} class={[styles["glaze-chart-plot"], props.class]}>
      {props.children}
    </BaseChartPlot>
  );
}

export function ChartGrid(props: Parameters<typeof BaseChartGrid>[0]) {
  return <BaseChartGrid {...props} class={[styles["glaze-chart-grid"], props.class]} />;
}

export function ChartYAxis(props: Parameters<typeof BaseChartYAxis>[0]) {
  return <BaseChartYAxis {...props} class={[styles["glaze-chart-y-axis"], props.class]} />;
}

export function ChartXAxis(props: Parameters<typeof BaseChartXAxis>[0]) {
  return <BaseChartXAxis {...props} class={[styles["glaze-chart-x-axis"], props.class]} />;
}

export function ChartLine(props: Parameters<typeof BaseChartLine>[0]) {
  return <BaseChartLine {...props} class={[styles["glaze-chart-line"], props.class]} />;
}

export function ChartArea(props: Parameters<typeof BaseChartArea>[0]) {
  return <BaseChartArea {...props} class={[styles["glaze-chart-area"], props.class]} />;
}

export function ChartDot(props: Parameters<typeof BaseChartDot>[0]) {
  return <BaseChartDot {...props} class={[styles["glaze-chart-dot"], props.class]} />;
}

export function ChartColumns(props: Parameters<typeof BaseChartColumns>[0]) {
  return <BaseChartColumns {...props} class={[styles["glaze-chart-columns"], props.class]} />;
}

export type ChartCursorProps = {
  // A band behind columns, or a hairline for lines. Put it before the marks.
  variant?: "band" | "line";
} & Parameters<typeof BaseChartCursor>[0];

export function ChartCursor(props: ChartCursorProps) {
  const rest = omit(props, "variant");
  return (
    <BaseChartCursor
      {...rest}
      class={[styles["glaze-chart-cursor"], rest.class]}
      data-variant={props.variant === undefined ? "band" : props.variant}
    />
  );
}

function Reading() {
  const c = useContext(chart);
  return (
    <>
      <span class={styles["glaze-chart-when"]}>{c().reading?.label}</span>
      <For each={c().reading?.items ?? []}>
        {(item) => (
          <>
            <span class={styles["glaze-chart-key"]} style={{ "--chart-color": item.color }} />
            <span class={styles["glaze-chart-value"]}>{item.text}</span>
            <span>{item.label}</span>
          </>
        )}
      </For>
    </>
  );
}

// Says the label and the value of each series, unless it is given children.
export function ChartTooltip(props: Parameters<typeof BaseChartTooltip>[0]) {
  return (
    <BaseChartTooltip
      {...props}
      class={["glaze-floating", styles["glaze-chart-tooltip"], props.class]}
    >
      <Show when={isEmptyView(props.children)} fallback={<>{props.children}</>}>
        <Reading />
      </Show>
    </BaseChartTooltip>
  );
}

export function ChartSlider(props: Parameters<typeof BaseChartSlider>[0]) {
  return <BaseChartSlider {...props} class={["glaze-chart-slider", props.class]} />;
}

export function ChartTable(props: Parameters<typeof BaseChartTable>[0]) {
  return <BaseChartTable {...props} class={[styles["glaze-chart-table"], props.class]} />;
}

// What the colors mean: a list of the chart's series. Leave it away with one series, whose name is the chart's title.
export function ChartLegend(props: Omit<ListProps, "children">) {
  const c = useContext(chart);
  return (
    <ul {...props} class={[styles["glaze-chart-legend"], props.class]}>
      <For each={c().series}>
        {(each) => (
          <li>
            <span class={styles["glaze-chart-key"]} style={{ "--chart-color": each.color }} />
            {each.label}
          </li>
        )}
      </For>
    </ul>
  );
}
