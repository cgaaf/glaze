// Generated from src/glaze: change that.

import { type DdProps, type DivProps, type DlProps, type DtProps } from "bisque-ui/solid/types";
import { type Tone } from "./internal/tone.tsx";
export declare function StatRoot(props: DlProps): import("@solidjs/web").JSX.Element;
export declare function StatItem(props: DivProps): import("@solidjs/web").JSX.Element;
export declare function StatLabel(props: DtProps): import("@solidjs/web").JSX.Element;
export declare function StatValue(props: DdProps): import("@solidjs/web").JSX.Element;
export type StatNoteProps = {
    tone?: Tone;
} & DdProps;
export declare function StatNote(props: StatNoteProps): import("@solidjs/web").JSX.Element;
