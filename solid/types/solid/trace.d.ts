// Generated from src/glaze: change that.

import { TraceRoot as BaseTraceRoot, TraceTrigger as BaseTraceTrigger, TracePanel as BaseTracePanel, TraceList as BaseTraceList, TraceStep as BaseTraceStep, type TraceStatusKind as StatusKind } from "bisque-ui/solid/trace/trace";
import { type DivProps } from "bisque-ui/solid/types";
import { type IconName } from "./icon.tsx";
import type { JSX } from "@solidjs/web";
export type TraceStatusKind = StatusKind;
export type TraceRootProps = {
    variant?: "plain" | "card";
} & Parameters<typeof BaseTraceRoot>[0];
export declare function TraceRoot(props: TraceRootProps): JSX.Element;
export type TraceTitleProps = {
    icon?: IconName;
    statusLabel?: string;
};
export declare function TraceTrigger(props: TraceTitleProps & Parameters<typeof BaseTraceTrigger>[0]): JSX.Element;
export declare function TracePanel(props: Parameters<typeof BaseTracePanel>[0]): JSX.Element;
export type TraceListProps = {
    variant?: "plain" | "line";
    numbered?: boolean;
} & Parameters<typeof BaseTraceList>[0];
export declare function TraceList(props: TraceListProps): JSX.Element;
export type TraceStepProps = {
    icon?: IconName;
} & Parameters<typeof BaseTraceStep>[0];
export declare function TraceStep(props: TraceStepProps): JSX.Element;
export declare function TraceTitle(props: Omit<TraceTitleProps, "icon"> & DivProps): JSX.Element;
export declare function TraceNote(props: DivProps): JSX.Element;
export declare function TraceActions(props: DivProps): JSX.Element;
