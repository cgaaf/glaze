// Generated from src/glaze: change that.

import { type Accessor } from "solid-js";
export type MicrophoneStatus = "off" | "asking" | "live" | "blocked";
/**
 * The microphone's level, from 0 to 1, while `active` is true. The browser asks for permission the first time.
 * `status` says where that stands: "off", "asking", "live", or "blocked" when the microphone was refused or
 * there is none. Turning `active` off releases the microphone.
 */
export declare function createMicrophoneLevel(active: Accessor<boolean>): [level: Accessor<number>, status: Accessor<MicrophoneStatus>];
