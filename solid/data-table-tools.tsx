// Generated from src/glaze/data-table-tools.rx: change that.

// What stands around a data table: a line of controls above it and its pages below. A file of its own, so that a table
// without them doesn't bring the menu and the pagination along.
import { For, Show, createMemo, omit, useContext } from "solid-js";
import styles from "./data-table-tools.module.css";
import { type TableInstance } from "bisque-ui/solid/table/table";
import { pagination } from "bisque-ui/solid/pagination/pagination";
import { type DivProps } from "bisque-ui/solid/types";
import {
  PaginationRoot,
  PaginationItem,
  PaginationEllipsis,
  PaginationPrevious,
  PaginationNext,
} from "./pagination.tsx";
import { MenuRoot, MenuTrigger, MenuPopup, MenuCheckboxItem } from "./menu.tsx";
import { Icon } from "./icon.tsx";

// A Glaze addition with no Bisque part: the line above a table, for its search, its filters and its actions.
export function TableToolbar(props: DivProps) {
  const rest = omit(props, "children");
  return (
    <div {...rest} class={[styles["glaze-table-toolbar"], rest.class]}>
      {props.children}
    </div>
  );
}

export type TableColumnMenuProps = {
  table: TableInstance;
  // The button's text. Default: "Columns".
  label?: string;
} & Omit<Parameters<typeof MenuTrigger>[0], "children">;

// A Glaze addition with no Bisque part: a menu of the columns, to show and hide them. A column that can't be hidden isn't
// in it.
export function TableColumnMenu(props: TableColumnMenuProps) {
  const rest = omit(props, "table", "label");
  return (
    <MenuRoot>
      <MenuTrigger {...rest}>
        <Icon name="sliders-horizontal" />
        {props.label === undefined ? "Columns" : props.label}
      </MenuTrigger>
      <MenuPopup>
        <For each={props.table.allColumns.filter((column) => column.canHide)}>
          {(column) => (
            <MenuCheckboxItem
              checked={column.visible}
              onCheckedChange={(on) => {
                column.toggle(on);
              }}
            >
              {column.header}
            </MenuCheckboxItem>
          )}
        </For>
      </MenuPopup>
    </MenuRoot>
  );
}

function Pages() {
  const c = useContext(pagination);
  return (
    <For each={c().items}>
      {(item) => (
        <>
          {item.type === "page" ? (
            <PaginationItem value={item.value}>{item.value}</PaginationItem>
          ) : (
            <PaginationEllipsis>…</PaginationEllipsis>
          )}
        </>
      )}
    </For>
  );
}

export type TablePaginationProps = {
  table: TableInstance;
  // What the line says, read out when it changes. Default: how many rows there are, and how many are selected.
  summary?: string;
} & DivProps;

// A Glaze addition with no Bisque part: the line under a table, with how many rows it has and its pages. Children go
// between the two: a choice of how many rows a page has, say.
export function TablePagination(props: TablePaginationProps) {
  const table = createMemo(() => props.table);
  const rest = omit(props, "table", "summary", "children");
  const selected = createMemo(() => table().state.selected.length);
  const count = createMemo(
    () => `${table().filteredCount} ${table().filteredCount === 1 ? "row" : "rows"}`,
  );
  return (
    <div {...rest} class={[styles["glaze-table-toolbar"], rest.class]}>
      <output class={styles["glaze-table-summary"]}>
        {props.summary ?? (selected() > 0 ? `${count()}, ${selected()} selected` : count())}
      </output>
      {props.children}
      <Show when={table().pageCount > 1}>
        <PaginationRoot
          page={table().page}
          pageCount={table().pageCount}
          onPageChange={(page) => {
            table().set("page", page);
          }}
        >
          <PaginationPrevious aria-label="Previous page">
            <Icon name="chevron-left" />
          </PaginationPrevious>
          <Pages />
          <PaginationNext aria-label="Next page">
            <Icon name="chevron-right" />
          </PaginationNext>
        </PaginationRoot>
      </Show>
    </div>
  );
}
