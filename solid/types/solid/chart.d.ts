// Generated from src/glaze: change that.

import { ChartRoot as BaseChartRoot, ChartPlot as BaseChartPlot, ChartGrid as BaseChartGrid, ChartYAxis as BaseChartYAxis, ChartXAxis as BaseChartXAxis, ChartLine as BaseChartLine, ChartArea as BaseChartArea, ChartDot as BaseChartDot, ChartColumns as BaseChartColumns, ChartCursor as BaseChartCursor, ChartTooltip as BaseChartTooltip, ChartSlider as BaseChartSlider, ChartTable as BaseChartTable } from "bisque-ui/solid/chart/chart";
import { type ListProps } from "bisque-ui/solid/types";
export declare function ChartRoot(props: Parameters<typeof BaseChartRoot>[0]): import("@solidjs/web").JSX.Element;
export declare function ChartPlot(props: Parameters<typeof BaseChartPlot>[0]): import("@solidjs/web").JSX.Element;
export declare function ChartGrid(props: Parameters<typeof BaseChartGrid>[0]): import("@solidjs/web").JSX.Element;
export declare function ChartYAxis(props: Parameters<typeof BaseChartYAxis>[0]): import("@solidjs/web").JSX.Element;
export declare function ChartXAxis(props: Parameters<typeof BaseChartXAxis>[0]): import("@solidjs/web").JSX.Element;
export declare function ChartLine(props: Parameters<typeof BaseChartLine>[0]): import("@solidjs/web").JSX.Element;
export declare function ChartArea(props: Parameters<typeof BaseChartArea>[0]): import("@solidjs/web").JSX.Element;
export declare function ChartDot(props: Parameters<typeof BaseChartDot>[0]): import("@solidjs/web").JSX.Element;
export declare function ChartColumns(props: Parameters<typeof BaseChartColumns>[0]): import("@solidjs/web").JSX.Element;
export type ChartCursorProps = {
    variant?: "band" | "line";
} & Parameters<typeof BaseChartCursor>[0];
export declare function ChartCursor(props: ChartCursorProps): import("@solidjs/web").JSX.Element;
export declare function ChartTooltip(props: Parameters<typeof BaseChartTooltip>[0]): import("@solidjs/web").JSX.Element;
export declare function ChartSlider(props: Parameters<typeof BaseChartSlider>[0]): import("@solidjs/web").JSX.Element;
export declare function ChartTable(props: Parameters<typeof BaseChartTable>[0]): import("@solidjs/web").JSX.Element;
export declare function ChartLegend(props: Omit<ListProps, "children">): import("@solidjs/web").JSX.Element;
