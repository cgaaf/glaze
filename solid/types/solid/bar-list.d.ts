// Generated from src/glaze: change that.

import { type ListItemProps, type ListProps } from "bisque-ui/solid/types";
export declare function BarListRoot(props: ListProps): import("@solidjs/web").JSX.Element;
export type BarListItemProps = {
    share: number;
    value?: string;
    detail?: string;
    mark?: number;
} & Omit<ListItemProps, "value">;
export declare function BarListItem(props: BarListItemProps): import("@solidjs/web").JSX.Element;
