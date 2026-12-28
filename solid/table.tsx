// Generated from src/glaze/table.rx: change that.

// The look of every table, simple or not. It styles the elements inside by their names, so an app writes plain
// `<thead>`, `<tr>`, `<th>` and `<td>`, and a table of a thousand rows has no component around each cell.
import { omit } from "solid-js";
import tableStyles from "./table.module.css";
import { type TableProps } from "bisque-ui/solid/types";

export type TableStyle = {
  // How much room the rows have. Default: "default". For anything between, set `--row-height` and `--cell-padding`.
  size?: "default" | "sm";
};

export type TableVariant = {
  // `card` draws the table as a panel. `plain` leaves it on what is behind, such as a card or a message. Default: "card".
  variant?: "card" | "plain";
};

// A Glaze addition with no Bisque part: a simple table, for rows that are only read. Write the elements in it:
// `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, with a `<th scope="row">` for the cell that names a row and
// `data-align="end"` on a column of numbers. Give it an `aria-label`, or the id of its `<caption>` as `aria-labelledby`:
// a keyboard scrolls it by its frame, which carries the label too. `class`, `style` and the rest go on the `<table>`; the
// frame's own `--table-height` and `--table-overflow` are set around it.
export function Table(props: TableStyle & TableVariant & TableProps) {
  const rest = omit(props, "size", "variant", "children");
  return (
    <div
      class={tableStyles["glaze-table-frame"]}
      data-size={props.size === undefined ? "default" : props.size}
      data-variant={props.variant === undefined ? "card" : props.variant}
      role="region"
      tabindex="0"
      aria-label={rest["aria-label"]}
      aria-labelledby={rest["aria-labelledby"]}
    >
      <table {...rest} class={[tableStyles["glaze-table"], rest.class]}>
        {props.children}
      </table>
    </div>
  );
}

export { tableStyles };
