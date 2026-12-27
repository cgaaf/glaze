// Generated from src/glaze: change that.

import { type DivProps } from "bisque-ui/solid/types";
import { type IconName } from "./icon.tsx";
import { type Tone } from "./internal/tone.tsx";
export type AlertRootProps = {
    tone?: Tone;
    icon?: IconName;
} & DivProps;
export declare function AlertRoot(props: AlertRootProps): import("@solidjs/web").JSX.Element;
export declare function AlertTitle(props: DivProps): import("@solidjs/web").JSX.Element;
export declare function AlertDescription(props: DivProps): import("@solidjs/web").JSX.Element;
export declare function AlertActions(props: DivProps): import("@solidjs/web").JSX.Element;
