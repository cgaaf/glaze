// Generated from src/glaze: change that.

import { type Accessor } from "solid-js";
import { type DivProps, type HeadingProps, type SectionElementProps, type SpanProps } from "bisque-ui/solid/types";
export type SectionProps = SectionElementProps;
export declare const section: import("solid-js").Context<Accessor<{
    titleId: string;
    setTitleId: (id: string | undefined) => void;
}>>;
export declare function SectionRoot(props: SectionProps): import("@solidjs/web").JSX.Element;
export declare function SectionHeader(props: DivProps): import("@solidjs/web").JSX.Element;
export type SectionTitleProps = {
    level?: 2 | 3 | 4 | 5 | 6;
} & HeadingProps;
export declare function SectionTitle(props: SectionTitleProps): import("@solidjs/web").JSX.Element;
export declare function SectionCount(props: SpanProps): import("@solidjs/web").JSX.Element;
export declare function SectionActions(props: DivProps): import("@solidjs/web").JSX.Element;
