// Generated from src/glaze: change that.

import { type DivProps } from "bisque-ui/solid/types";
export type MessageRootProps = {
    from: "user" | "assistant";
    label?: string;
} & DivProps;
export declare function MessageRoot(props: MessageRootProps): import("@solidjs/web").JSX.Element;
export declare function MessageContent(props: DivProps): import("@solidjs/web").JSX.Element;
export declare function MessageFooter(props: DivProps): import("@solidjs/web").JSX.Element;
