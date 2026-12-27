// Generated from src/glaze: change that.

import { CommandRoot as BaseCommandRoot, CommandInput as BaseCommandInput, CommandList as BaseCommandList, CommandPage as BaseCommandPage, CommandItem as BaseCommandItem, CommandShortcut as BaseCommandShortcut, CommandGroup as BaseCommandGroup, CommandGroupLabel as BaseCommandGroupLabel, CommandSeparator as BaseCommandSeparator, CommandEmpty as BaseCommandEmpty, CommandStatus as BaseCommandStatus } from "bisque-ui/solid/command/command";
export declare function CommandRoot(props: Parameters<typeof BaseCommandRoot>[0]): import("@solidjs/web").JSX.Element;
export declare function CommandInput(props: Parameters<typeof BaseCommandInput>[0]): import("@solidjs/web").JSX.Element;
export declare function CommandList(props: Parameters<typeof BaseCommandList>[0]): import("@solidjs/web").JSX.Element;
export declare function CommandPage(props: Parameters<typeof BaseCommandPage>[0]): import("@solidjs/web").JSX.Element;
export type CommandItemProps = {
    variant?: "default" | "destructive";
} & Parameters<typeof BaseCommandItem>[0];
export declare function CommandItem(props: CommandItemProps): import("@solidjs/web").JSX.Element;
export declare function CommandShortcut(props: Parameters<typeof BaseCommandShortcut>[0]): import("@solidjs/web").JSX.Element;
export declare function CommandGroup(props: Parameters<typeof BaseCommandGroup>[0]): import("@solidjs/web").JSX.Element;
export declare function CommandGroupLabel(props: Parameters<typeof BaseCommandGroupLabel>[0]): import("@solidjs/web").JSX.Element;
export declare function CommandSeparator(props: Parameters<typeof BaseCommandSeparator>[0]): import("@solidjs/web").JSX.Element;
export declare function CommandEmpty(props: Parameters<typeof BaseCommandEmpty>[0]): import("@solidjs/web").JSX.Element;
export declare function CommandStatus(props: Parameters<typeof BaseCommandStatus>[0]): import("@solidjs/web").JSX.Element;
