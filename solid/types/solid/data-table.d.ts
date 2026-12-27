// Generated from src/glaze: change that.

import { TableRoot as BaseTableRoot, TableColumnGroup as BaseTableColumnGroup, TableHeader as BaseTableHeader, TableSortTrigger as BaseTableSortTrigger, TableColumnResizer as BaseTableColumnResizer, TableBody as BaseTableBody, TableRow as BaseTableRow, TableSelectRow as BaseTableSelectRow, TableSelectAll as BaseTableSelectAll, TableExpandTrigger as BaseTableExpandTrigger, TableColumnFilter as BaseTableColumnFilter, TableSearch as BaseTableSearch, TableColumnToggle as BaseTableColumnToggle, type TableInstance, type TableWindowInstance } from "bisque-ui/solid/table/table";
import { type TableProps, type TableSectionProps } from "bisque-ui/solid/types";
import { type TableStyle } from "./table.tsx";
export type TableRootProps = Parameters<typeof BaseTableRoot>[0] & TableStyle & {
    layout?: "auto" | "fixed";
};
export declare function TableRoot(props: TableRootProps): import("@solidjs/web").JSX.Element;
export declare function TableColumnGroup(props: Parameters<typeof BaseTableColumnGroup>[0]): import("@solidjs/web").JSX.Element;
export declare function TableHeader(props: Parameters<typeof BaseTableHeader>[0]): import("@solidjs/web").JSX.Element;
export declare function TableSortTrigger(props: Parameters<typeof BaseTableSortTrigger>[0]): import("@solidjs/web").JSX.Element;
export declare function TableColumnResizer(props: Parameters<typeof BaseTableColumnResizer>[0]): import("@solidjs/web").JSX.Element;
export declare function TableBody(props: Parameters<typeof BaseTableBody>[0]): import("@solidjs/web").JSX.Element;
export declare function TableRow(props: Parameters<typeof BaseTableRow>[0]): import("@solidjs/web").JSX.Element;
export declare function TableSelectRow(props: Parameters<typeof BaseTableSelectRow>[0]): import("@solidjs/web").JSX.Element;
export declare function TableSelectAll(props: Parameters<typeof BaseTableSelectAll>[0]): import("@solidjs/web").JSX.Element;
export declare function TableColumnToggle(props: Parameters<typeof BaseTableColumnToggle>[0]): import("@solidjs/web").JSX.Element;
export declare function TableExpandTrigger(props: Parameters<typeof BaseTableExpandTrigger>[0]): import("@solidjs/web").JSX.Element;
export declare function TableColumnFilter(props: Parameters<typeof BaseTableColumnFilter>[0]): import("@solidjs/web").JSX.Element;
export declare function TableSearch(props: Parameters<typeof BaseTableSearch>[0]): import("@solidjs/web").JSX.Element;
export type TableHeadProps = {
    table: TableInstance;
    resizable?: boolean;
    selectAll?: "all" | "page";
} & TableSectionProps;
export declare function TableHead(props: TableHeadProps): import("@solidjs/web").JSX.Element;
export type DataTableProps = {
    table: TableInstance;
    window?: TableWindowInstance;
    resizable?: boolean;
    rowHeader?: string;
    selectAll?: "all" | "page";
    empty?: string;
} & TableStyle & TableProps;
export declare function DataTable(props: DataTableProps): import("@solidjs/web").JSX.Element;
