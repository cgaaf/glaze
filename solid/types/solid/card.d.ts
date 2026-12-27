// Generated from src/glaze: change that.

import { type DivProps, type HeadingProps, type ParagraphProps } from "bisque-ui/solid/types";
export type CardRootProps = {
    size?: "default" | "sm";
} & DivProps;
export declare function CardRoot(props: CardRootProps): import("@solidjs/web").JSX.Element;
export declare function CardHeader(props: DivProps): import("@solidjs/web").JSX.Element;
export type CardTitleProps = {
    level?: 2 | 3 | 4 | 5 | 6;
} & HeadingProps;
export declare function CardTitle(props: CardTitleProps): import("@solidjs/web").JSX.Element;
export declare function CardDescription(props: ParagraphProps): import("@solidjs/web").JSX.Element;
export declare function CardAction(props: DivProps): import("@solidjs/web").JSX.Element;
export declare function CardContent(props: DivProps): import("@solidjs/web").JSX.Element;
export declare function CardFooter(props: DivProps): import("@solidjs/web").JSX.Element;
