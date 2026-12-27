// Generated from src/glaze: change that.

import { type TableInstance } from "bisque-ui/solid/table/table";
import { type DivProps } from "bisque-ui/solid/types";
import { MenuTrigger } from "./menu.tsx";
export declare function TableToolbar(props: DivProps): import("@solidjs/web").JSX.Element;
export type TableColumnMenuProps = {
    table: TableInstance;
    label?: string;
} & Omit<Parameters<typeof MenuTrigger>[0], "children">;
export declare function TableColumnMenu(props: TableColumnMenuProps): import("@solidjs/web").JSX.Element;
export type TablePaginationProps = {
    table: TableInstance;
    summary?: string;
} & DivProps;
export declare function TablePagination(props: TablePaginationProps): import("@solidjs/web").JSX.Element;
