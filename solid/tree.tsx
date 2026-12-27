// Generated from src/glaze/tree.rx: change that.

import treeStyles from "./tree.module.css";
import {
  TreeRoot as BaseTreeRoot,
  TreeItem as BaseTreeItem,
  TreeItemToggle as BaseTreeItemToggle,
} from "bisque-ui/solid/tree/tree";
import { itemStyles } from "./internal/item.tsx";

export function TreeRoot(props: Parameters<typeof BaseTreeRoot>[0]) {
  return (
    <BaseTreeRoot
      {...props}
      class={[itemStyles["glaze-list"], treeStyles["glaze-tree-root"], props.class]}
    >
      {props.children}
    </BaseTreeRoot>
  );
}

export function TreeItem(props: Parameters<typeof BaseTreeItem>[0]) {
  return (
    <BaseTreeItem
      {...props}
      class={[itemStyles["glaze-item"], treeStyles["glaze-tree-item"], props.class]}
    >
      {props.children}
    </BaseTreeItem>
  );
}

export function TreeItemToggle(props: Parameters<typeof BaseTreeItemToggle>[0]) {
  return (
    <BaseTreeItemToggle
      {...props}
      class={["glaze-glyph", treeStyles["glaze-tree-item-toggle"], props.class]}
    >
      {props.children}
    </BaseTreeItemToggle>
  );
}

export { treeStyles };
