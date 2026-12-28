// Generated from src/glaze: change that.

import tableStyles from "./table.module.css";
import { type TableProps } from "bisque-ui/solid/types";
export type TableStyle = {
    size?: "default" | "sm";
};
export type TableVariant = {
    variant?: "card" | "plain";
};
export declare function Table(props: TableStyle & TableVariant & TableProps): import("@solidjs/web").JSX.Element;
export { tableStyles };
