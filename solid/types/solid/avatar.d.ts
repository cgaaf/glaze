// Generated from src/glaze: change that.

import { AvatarRoot as BaseAvatarRoot, AvatarImage as BaseAvatarImage, AvatarFallback as BaseAvatarFallback } from "bisque-ui/solid/avatar/avatar";
import { type SpanProps } from "bisque-ui/solid/types";
export type AvatarRootProps = {
    size?: "default" | "sm" | "lg";
} & Parameters<typeof BaseAvatarRoot>[0];
export declare function AvatarRoot(props: AvatarRootProps): import("@solidjs/web").JSX.Element;
export declare function AvatarImage(props: Parameters<typeof BaseAvatarImage>[0]): import("@solidjs/web").JSX.Element;
export declare function AvatarFallback(props: Parameters<typeof BaseAvatarFallback>[0]): import("@solidjs/web").JSX.Element;
export declare function AvatarGroup(props: SpanProps): import("@solidjs/web").JSX.Element;
