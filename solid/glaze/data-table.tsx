// The table with something to sort, filter, select or scroll through. Bisque's `createTable` (from
// ../bisque/functions.js) holds its state and works out its rows; the parts here show it. DataTable is the whole
// table in one element, and the others are what it is made of, for a table laid out by hand.
import { For, Show, createMemo, omit } from "solid-js";
import styles from "./data-table.module.css";
import {
  TableRoot as BaseTableRoot,
  TableColumnGroup as BaseTableColumnGroup,
  TableHeader as BaseTableHeader,
  TableSortTrigger as BaseTableSortTrigger,
  TableColumnResizer as BaseTableColumnResizer,
  TableBody as BaseTableBody,
  TableRow as BaseTableRow,
  TableSelectRow as BaseTableSelectRow,
  TableSelectAll as BaseTableSelectAll,
  TableExpandTrigger as BaseTableExpandTrigger,
  TableColumnFilter as BaseTableColumnFilter,
  TableSearch as BaseTableSearch,
  TableColumnToggle as BaseTableColumnToggle,
  tableCell,
  tableRow,
  type TableInstance,
  type TableRowInstance,
  type TableColumnInstance,
  type TableWindowInstance,
} from "../bisque/table/table.tsx";
import { type TableProps, type TableSectionProps } from "../bisque/types.tsx";
import { isEmptyView, mergeProps } from "../../src/bisque/functions.js";
import { checkStyles, checkboxStyles } from "./internal/check.tsx";
import { inputStyles } from "./internal/input.tsx";
import { tableStyles, type TableStyle } from "./table.tsx";

export type TableRootProps = Parameters<typeof BaseTableRoot>[0] &
  TableStyle & {
    // How columns get their widths. "auto": from what is in them, as a table does. "fixed": from the table's state, with a
    // TableColumnGroup, which resizing, pinning and rows that are rendered as they scroll into view need. A column
    // without a width then shares what the others leave; when all of them have one, the table is as wide as they are.
    // Default: "auto".
    layout?: "auto" | "fixed";
  };

function pinnedWidth(table: TableInstance, side: "start" | "end"): number {
  return table.columns.reduce(
    (sum, column) => (column.pinned === side ? sum + (column.width ?? 0) : sum),
    0,
  );
}

// The `<table>`, inside the frame that scrolls it. Attributes go to the `<table>`.
export function TableRoot(props: TableRootProps) {
  const layout = createMemo(() => (props.layout === undefined ? "auto" : props.layout));
  const rest = omit(props, "size", "layout", "children");
  const fixed = createMemo(() => layout() === "fixed");
  const free = createMemo(() => rest.table.columns.filter((column) => column.width === undefined));
  // Columns without a width share the room evenly, so each has what the one that needs most does.
  const share = createMemo(() =>
    free().reduce((most, column) => (column.minWidth > most ? column.minWidth : most), 120),
  );
  const least = createMemo(() =>
    rest.table.columns.reduce((sum, column) => sum + (column.width ?? share()), 0),
  );
  const own = createMemo(() =>
    rest.table.width === undefined
      ? { "min-inline-size": `max(100%, ${least()}px)` }
      : { "inline-size": `${least()}px` },
  );
  return (
    <div
      class={[tableStyles["glaze-table-frame"], styles["glaze-data-table-frame"]]}
      data-size={props.size === undefined ? "default" : props.size}
      data-windowed={rest.table.rowCount === undefined ? undefined : ""}
      style={{
        "--table-header-lines": rest.table.headers.length,
        "--table-top-rows": rest.table.topRows.length,
        "--table-bottom-rows": rest.table.bottomRows.length,
        "--table-pinned-start": `${pinnedWidth(rest.table, "start")}px`,
        "--table-pinned-end": `${pinnedWidth(rest.table, "end")}px`,
        "inline-size": fixed() && rest.table.width !== undefined ? "fit-content" : undefined,
      }}
    >
      <BaseTableRoot
        {...mergeProps({ style: fixed() ? own() : undefined }, rest)}
        class={[tableStyles["glaze-table"], styles["glaze-table-root"], rest.class]}
        data-layout={layout()}
      >
        {props.children}
      </BaseTableRoot>
    </div>
  );
}

export function TableColumnGroup(props: Parameters<typeof BaseTableColumnGroup>[0]) {
  return <BaseTableColumnGroup {...props} />;
}

export function TableHeader(props: Parameters<typeof BaseTableHeader>[0]) {
  return (
    <BaseTableHeader {...props} class={[styles["glaze-table-header"], props.class]}>
      {props.children}
    </BaseTableHeader>
  );
}

// Draws the arrow itself, so a header needs only its text.
export function TableSortTrigger(props: Parameters<typeof BaseTableSortTrigger>[0]) {
  return (
    <BaseTableSortTrigger {...props} class={[styles["glaze-table-sort-trigger"], props.class]}>
      <span class={styles["glaze-table-label"]}>{props.children}</span>
    </BaseTableSortTrigger>
  );
}

export function TableColumnResizer(props: Parameters<typeof BaseTableColumnResizer>[0]) {
  return (
    <BaseTableColumnResizer {...props} class={[styles["glaze-table-column-resizer"], props.class]}>
      {props.children}
    </BaseTableColumnResizer>
  );
}

export function TableBody(props: Parameters<typeof BaseTableBody>[0]) {
  const rest = omit(props, "children");
  return (
    <BaseTableBody {...rest} class={["glaze-table-body", props.class]}>
      {props.children}
    </BaseTableBody>
  );
}

export function TableRow(props: Parameters<typeof BaseTableRow>[0]) {
  return (
    <BaseTableRow
      {...mergeProps(
        { style: props.row.depth > 0 ? { "--row-depth": props.row.depth } : undefined },
        props,
      )}
      class={[styles["glaze-table-row"], props.class]}
    >
      {props.children}
    </BaseTableRow>
  );
}

// The three checkboxes are Glaze checkboxes: the same shell and box as CheckboxRoot.
export function TableSelectRow(props: Parameters<typeof BaseTableSelectRow>[0]) {
  return (
    <span class={[checkStyles["glaze-check-shell"], "glaze-checkbox-shell"]}>
      <BaseTableSelectRow
        {...props}
        class={[checkStyles["glaze-check"], checkboxStyles["glaze-checkbox-root"], props.class]}
      />
    </span>
  );
}

export function TableSelectAll(props: Parameters<typeof BaseTableSelectAll>[0]) {
  return (
    <span class={[checkStyles["glaze-check-shell"], "glaze-checkbox-shell"]}>
      <BaseTableSelectAll
        {...props}
        class={[checkStyles["glaze-check"], checkboxStyles["glaze-checkbox-root"], props.class]}
      />
    </span>
  );
}

export function TableColumnToggle(props: Parameters<typeof BaseTableColumnToggle>[0]) {
  return (
    <span class={[checkStyles["glaze-check-shell"], "glaze-checkbox-shell"]}>
      <BaseTableColumnToggle
        {...props}
        class={[checkStyles["glaze-check"], checkboxStyles["glaze-checkbox-root"], props.class]}
      />
    </span>
  );
}

// Draws the chevron, which turns when the row opens. A row with nothing under it keeps the chevron's space, so the
// labels of a tree line up.
export function TableExpandTrigger(props: Parameters<typeof BaseTableExpandTrigger>[0]) {
  return (
    <BaseTableExpandTrigger {...props} class={[styles["glaze-table-expand-trigger"], props.class]}>
      <span class={styles["glaze-table-label"]}>{props.children}</span>
    </BaseTableExpandTrigger>
  );
}

export function TableColumnFilter(props: Parameters<typeof BaseTableColumnFilter>[0]) {
  return (
    <BaseTableColumnFilter
      {...props}
      class={[inputStyles["glaze-input"], styles["glaze-table-column-filter"], props.class]}
    />
  );
}

export function TableSearch(props: Parameters<typeof BaseTableSearch>[0]) {
  return (
    <BaseTableSearch
      {...props}
      class={[inputStyles["glaze-input"], styles["glaze-table-search"], props.class]}
    />
  );
}

export type TableHeadProps = {
  table: TableInstance;
  // Whether each column that can be resized gets a handle. The table's layout is then "fixed". Default: false.
  resizable?: boolean;
  // What the box of a column with the id "select" stands for. Default: "all".
  selectAll?: "all" | "page";
} & TableSectionProps;

// The table's whole `<thead>`: a line for each level of headings, a sort trigger for each column that can be sorted, and
// a select-all box in a column with the id "select".
export function TableHead(props: TableHeadProps) {
  const table = createMemo(() => props.table);
  const resizable = createMemo(() => props.resizable);
  const selectAll = createMemo(() => props.selectAll);
  const rest = omit(props, "table", "resizable", "selectAll", "children");
  return (
    <thead {...rest}>
      <For each={table().headers}>
        {(line) => (
          <tr>
            <For each={line.cells}>
              {(cell) => {
                const column = createMemo(() => cell.column);
                return (
                  <TableHeader cell={cell}>
                    <Show
                      when={column() === undefined}
                      fallback={
                        <>
                          <Show
                            when={column()!.id === "select"}
                            fallback={
                              <Show when={column()!.canSort} fallback={<>{cell.header}</>}>
                                <TableSortTrigger column={column()!}>
                                  {cell.header}
                                </TableSortTrigger>
                              </Show>
                            }
                          >
                            <TableSelectAll table={table()} scope={selectAll()} />
                          </Show>
                          <Show
                            when={resizable() && column()!.canResize && column()!.id !== "select"}
                          >
                            <TableColumnResizer
                              column={column()!}
                              aria-label={`Resize ${cell.header ?? column()!.id}`}
                            />
                          </Show>
                        </>
                      }
                    >
                      {cell.header}
                    </Show>
                  </TableHeader>
                );
              }}
            </For>
          </tr>
        )}
      </For>
      {props.children}
    </thead>
  );
}

function isShown(table: TableInstance, id: string): boolean {
  return table.columns.some((column) => column.id === id);
}

// The first column with something to read, leaving out those that the rows are grouped by.
function firstColumn(table: TableInstance, except: string[]): TableColumnInstance | undefined {
  return table.columns.find((column) => column.id !== "select" && !except.includes(column.id));
}

// The column that opens a row. A group is opened where its column is, or in the first one while that is hidden; a row of
// a tree, or one with details, in the first that the rows aren't grouped by.
function openedIn(table: TableInstance, row: TableRowInstance): string | undefined {
  return row.group === undefined
    ? table.nested
      ? firstColumn(table, table.groupedBy)?.id
      : undefined
    : isShown(table, row.group.column)
      ? row.group.column
      : firstColumn(table, [])?.id;
}

// What is in a column that opens some of the rows. One that the rows are grouped by is empty in the others.
function Opener(props: { row: TableRowInstance; column: TableColumnInstance }) {
  const row = createMemo(() => props.row);
  const column = createMemo(() => props.column);
  return (
    <Show
      when={openedIn(row().table, row()) === column().id}
      fallback={
        <Show when={!row().table.groupedBy.includes(column().id)}>{column().text(row())}</Show>
      }
    >
      <TableExpandTrigger row={row()}>
        {(row().group === undefined ? column() : row().table.column(row().group!.column)).text(
          row(),
        )}
      </TableExpandTrigger>
    </Show>
  );
}

type CellKind = "select" | "open" | "header" | "text";

function cellKind(
  table: TableInstance,
  rowHeader: string | undefined,
  column: TableColumnInstance,
): CellKind {
  return column.id === "select"
    ? "select"
    : opensSome(table, column)
      ? "open"
      : column.id === rowHeader
        ? "header"
        : "text";
}

function opensSome(table: TableInstance, column: TableColumnInstance): boolean {
  return (
    table.groupedBy.includes(column.id) ||
    (table.nested && column.id === firstColumn(table, table.groupedBy)?.id) ||
    (column.id === firstColumn(table, [])?.id && !table.groupedBy.every((id) => isShown(table, id)))
  );
}

// What names a row: a group's value, or the text of the column `rowHeader`.
function rowName(row: TableRowInstance, rowHeader: string): string {
  return row.table.column(row.group === undefined ? rowHeader : row.group.column).text(row);
}

type Cells = { kind: CellKind; columns: TableColumnInstance[] };

function cells(kind: CellKind, columns: TableColumnInstance[]): Cells {
  return { kind: kind, columns: columns };
}

function withCell(
  runs: Cells[],
  last: Cells | undefined,
  kind: CellKind,
  column: TableColumnInstance,
): Cells[] {
  return kind === "text" && last?.kind === "text"
    ? [...runs.slice(0, -1), cells("text", [...last.columns, column])]
    : [...runs, cells(kind, [column])];
}

// The rows, for an app that hasn't its own. Most of a table is text, and what costs time is asking of each cell what it
// is. So that is asked of each column once, and columns of text beside each other are one run in every row.
function Rows(props: {
  table: TableInstance;
  rows: TableRowInstance[];
  rowHeader: string | undefined;
}) {
  const table = createMemo(() => props.table);
  const rowHeader = createMemo(() => props.rowHeader);
  const none = createMemo<Cells[]>(() => []);
  const runs = createMemo(() =>
    table().columns.reduce(
      (runs, column) => withCell(runs, runs.at(-1), cellKind(table(), rowHeader(), column), column),
      none(),
    ),
  );
  return (
    <For each={props.rows}>
      {(row) => (
        <tr
          {...tableRow(row)}
          class={styles["glaze-table-row"]}
          style={row.depth > 0 ? { "--row-depth": row.depth } : undefined}
        >
          <For each={runs()}>
            {(run) => (
              <Show
                when={run.kind === "text"}
                fallback={
                  <Show
                    when={run.kind === "select"}
                    fallback={
                      <Show
                        when={run.columns[0].id === rowHeader()}
                        fallback={
                          <td {...tableCell(run.columns[0])}>
                            <Opener row={row} column={run.columns[0]} />
                          </td>
                        }
                      >
                        <th scope="row" {...tableCell(run.columns[0])}>
                          <Show
                            when={run.kind === "open"}
                            fallback={<>{run.columns[0].text(row)}</>}
                          >
                            <Opener row={row} column={run.columns[0]} />
                          </Show>
                        </th>
                      </Show>
                    }
                  >
                    <td {...tableCell(run.columns[0])}>
                      <TableSelectRow
                        row={row}
                        aria-label={
                          rowHeader() === undefined
                            ? undefined
                            : `Select ${rowName(row, rowHeader()!)}`
                        }
                      />
                    </td>
                  </Show>
                }
              >
                <For each={run.columns}>
                  {(column) => <td {...tableCell(column)}>{column.text(row)}</td>}
                </For>
              </Show>
            )}
          </For>
        </tr>
      )}
    </For>
  );
}

export type DataTableProps = {
  // From `createTable`.
  table: TableInstance;
  // From `createTableWindow`: only the rows in view are rendered. The table scrolls at its `--table-height`; for the
  // page to scroll it instead, set `--table-height: none` and `--table-overflow: clip`. Both are set around the table.
  window?: TableWindowInstance;
  // Whether columns can be resized. Default: false.
  resizable?: boolean;
  // The id of the column that names each row: its cells are row headers, and the row's checkbox is labelled by it.
  rowHeader?: string;
  // What the box in the header of a column with the id "select" stands for. Default: "all".
  selectAll?: "all" | "page";
  // Shown when there are no rows. Default: "No rows".
  empty?: string;
} & TableStyle &
  TableProps;

// A Glaze addition with no Bisque part: the whole data table. It writes the header, the rows, the pinned rows, a footer
// when a column has a `footer`, and a line for no rows. A column with the id "select" holds checkboxes. For cells
// with markup of your own, write the rows as its children. Pinned rows stay text: for markup in those too, lay the table
// out by hand.
//
//   <DataTable table={table} aria-label="Orders">
//     {for row in table.rows {
//       <TableRow row={row}>
//         {for column in table.columns { <td {...tableCell(column)}>…</td> }}
//       </TableRow>
//     }}
//   </DataTable>
export function DataTable(props: DataTableProps) {
  const table = createMemo(() => props.table);
  const window = createMemo(() => props.window);
  const resizable = createMemo(() => (props.resizable === undefined ? false : props.resizable));
  const rowHeader = createMemo(() => props.rowHeader);
  const empty = createMemo(() => (props.empty === undefined ? "No rows" : props.empty));
  const children = createMemo(() => props.children);
  const rest = omit(
    props,
    "table",
    "window",
    "resizable",
    "rowHeader",
    "selectAll",
    "empty",
    "children",
  );
  const fixed = createMemo(
    () =>
      resizable() ||
      window() !== undefined ||
      table().columns.some((column) => column.pinned !== undefined),
  );
  const rows = createMemo(() => (window() === undefined ? table().rows : window()!.rows));
  const hasFooter = createMemo(() =>
    table().columns.some((column) => column.def.footer !== undefined),
  );
  return (
    <TableRoot {...rest} table={table()} layout={fixed() ? "fixed" : "auto"}>
      <Show when={fixed()}>
        <TableColumnGroup table={table()} />
      </Show>
      <TableHead table={table()} resizable={resizable()} selectAll={props.selectAll} />
      <Show when={table().topRows.length > 0}>
        <tbody class={styles["glaze-table-pinned-rows"]} data-side="top">
          <Rows table={table()} rows={table().topRows} rowHeader={rowHeader()} />
        </tbody>
      </Show>
      <Show
        when={window() === undefined}
        fallback={
          <TableBody window={window()!}>
            <Show when={isEmptyView(children())} fallback={<>{children()}</>}>
              <Rows table={table()} rows={rows()} rowHeader={rowHeader()} />
            </Show>
            <Show when={table().count === 0}>
              <tr>
                <td class={styles["glaze-table-empty"]} colspan={table().columns.length}>
                  {empty()}
                </td>
              </tr>
            </Show>
          </TableBody>
        }
      >
        <tbody>
          <Show when={isEmptyView(children())} fallback={<>{children()}</>}>
            <Rows table={table()} rows={rows()} rowHeader={rowHeader()} />
          </Show>
          <Show when={rows().length === 0}>
            <tr>
              <td class={styles["glaze-table-empty"]} colspan={table().columns.length}>
                {empty()}
              </td>
            </tr>
          </Show>
        </tbody>
      </Show>
      <Show when={table().bottomRows.length > 0}>
        <tbody class={styles["glaze-table-pinned-rows"]} data-side="bottom">
          <Rows table={table()} rows={table().bottomRows} rowHeader={rowHeader()} />
        </tbody>
      </Show>
      <Show when={hasFooter()}>
        <tfoot>
          <tr>
            <For each={table().columns}>
              {(column) => <td {...tableCell(column)}>{footerText(column)}</td>}
            </For>
          </tr>
        </tfoot>
      </Show>
    </TableRoot>
  );
}

// `footer: true` shows the column's total; anything else is shown as it is.
function footerText(column: TableColumnInstance): string {
  return column.def.footer !== true
    ? `${column.def.footer ?? ""}`
    : column.def.text === undefined || column.total === undefined
      ? `${column.total ?? ""}`
      : column.def.text(column.total, undefined);
}
