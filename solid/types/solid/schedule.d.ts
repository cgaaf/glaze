// Generated from src/glaze: change that.

import { ScheduleRoot as BaseScheduleRoot, ScheduleHeader as BaseScheduleHeader, ScheduleBody as BaseScheduleBody } from "bisque-ui/solid/schedule/schedule";
export declare function ScheduleRoot(props: Parameters<typeof BaseScheduleRoot>[0]): import("@solidjs/web").JSX.Element;
export declare function ScheduleHeader(props: Parameters<typeof BaseScheduleHeader>[0]): import("@solidjs/web").JSX.Element;
export type ScheduleBodyProps = Parameters<typeof BaseScheduleBody>[0] & {
    size?: "default" | "sm";
};
export declare function ScheduleBody(props: ScheduleBodyProps): import("@solidjs/web").JSX.Element;
