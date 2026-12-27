// Generated from src/glaze: change that.

import buttonStyles from "./button.module.css";
import { Button as BaseButton } from "bisque-ui/solid/button/button";
export type ButtonStyle = {
    variant?: "default" | "secondary" | "outline" | "ghost" | "destructive" | "link";
    tone?: "default" | "destructive";
    size?: "default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg";
};
export type ButtonProps = {
    pending?: boolean;
} & Parameters<typeof BaseButton>[0] & ButtonStyle;
export declare function Button(props: ButtonProps): import("@solidjs/web").JSX.Element;
export { buttonStyles };
