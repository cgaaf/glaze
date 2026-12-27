// Generated from src/glaze: change that.

import { RadioGroup as BaseRadioGroup } from "bisque-ui/solid/radio/radio";
import { type DivProps } from "bisque-ui/solid/types";
export type ScaleStep = {
    value: string;
    label?: string;
    apart?: boolean;
};
type ScaleLook = {
    steps?: ScaleStep[];
    low?: string;
    high?: string;
};
export type ScaleProps = ScaleLook & Omit<Parameters<typeof BaseRadioGroup>[0], "children">;
export declare function Scale(props: ScaleProps): import("@solidjs/web").JSX.Element;
export type ScaleGridRootProps = ScaleLook & DivProps;
export declare function ScaleGridRoot(props: ScaleGridRootProps): import("@solidjs/web").JSX.Element;
export type ScaleGridRowProps = {
    label: string;
} & Omit<Parameters<typeof BaseRadioGroup>[0], "children">;
export declare function ScaleGridRow(props: ScaleGridRowProps): import("@solidjs/web").JSX.Element;
export {};
