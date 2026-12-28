// Generated from src/glaze: change that.

import { PromptInputRoot as BasePromptInputRoot, PromptInputField as BasePromptInputField, PromptInputSend as BasePromptInputSend } from "bisque-ui/solid/prompt-input/prompt-input";
import { type DivProps } from "bisque-ui/solid/types";
import { type ButtonStyle } from "./button.tsx";
import type { JSX } from "@solidjs/web";
export declare function PromptInputRoot(props: Parameters<typeof BasePromptInputRoot>[0]): JSX.Element;
export declare function PromptInputField(props: Parameters<typeof BasePromptInputField>[0]): JSX.Element;
export type PromptInputSendProps = {
    sendLabel?: string;
    stopLabel?: string;
} & Parameters<typeof BasePromptInputSend>[0] & ButtonStyle;
export declare function PromptInputSend(props: PromptInputSendProps): JSX.Element;
export declare function PromptInputHeader(props: DivProps): JSX.Element;
export declare function PromptInputFooter(props: DivProps): JSX.Element;
export type PromptInputTagProps = {
    onRemove?: () => void;
    removeLabel?: string;
    children: JSX.Element;
    class?: string;
    id?: string;
};
export declare function PromptInputTag(props: PromptInputTagProps): JSX.Element;
