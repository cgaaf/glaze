// Generated from src/glaze/pagination.rx: change that.

import paginationStyles from "./pagination.module.css";
import {
  PaginationRoot as BasePaginationRoot,
  PaginationItem as BasePaginationItem,
  PaginationEllipsis as BasePaginationEllipsis,
  PaginationPrevious as BasePaginationPrevious,
  PaginationNext as BasePaginationNext,
} from "bisque-ui/solid/pagination/pagination";
import { barStyles } from "./internal/bar.tsx";
import { buttonStyles } from "./button.tsx";

export function PaginationRoot(props: Parameters<typeof BasePaginationRoot>[0]) {
  return (
    <BasePaginationRoot
      {...props}
      class={[barStyles["glaze-bar"], "glaze-pagination-root", props.class]}
    >
      {props.children}
    </BasePaginationRoot>
  );
}

export function PaginationItem(props: Parameters<typeof BasePaginationItem>[0]) {
  return (
    <BasePaginationItem
      {...props}
      class={[buttonStyles["glaze-button"], paginationStyles["glaze-pagination-item"], props.class]}
    >
      {props.children}
    </BasePaginationItem>
  );
}

export function PaginationEllipsis(props: Parameters<typeof BasePaginationEllipsis>[0]) {
  return (
    <BasePaginationEllipsis
      {...props}
      class={[paginationStyles["glaze-pagination-ellipsis"], props.class]}
    >
      {props.children}
    </BasePaginationEllipsis>
  );
}

export function PaginationPrevious(props: Parameters<typeof BasePaginationPrevious>[0]) {
  return (
    <BasePaginationPrevious
      {...props}
      class={[buttonStyles["glaze-button"], "glaze-pagination-previous", props.class]}
    >
      {props.children}
    </BasePaginationPrevious>
  );
}

export function PaginationNext(props: Parameters<typeof BasePaginationNext>[0]) {
  return (
    <BasePaginationNext
      {...props}
      class={[buttonStyles["glaze-button"], "glaze-pagination-next", props.class]}
    >
      {props.children}
    </BasePaginationNext>
  );
}

export { paginationStyles };
