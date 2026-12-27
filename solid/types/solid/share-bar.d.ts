// Generated from src/glaze: change that.

import { type ListProps } from "bisque-ui/solid/types";
export type SharePart = {
    key: string;
    label: string;
    value: number;
    color?: string;
};
export type ShareBarProps = {
    parts: SharePart[];
} & Omit<ListProps, "children">;
export declare function ShareBar(props: ShareBarProps): import("@solidjs/web").JSX.Element;
export declare function ShareBarLegend(props: ShareBarProps): import("@solidjs/web").JSX.Element;
