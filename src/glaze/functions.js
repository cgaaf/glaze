// The functions an app calls, beside the parts. ./functions.d.rx says how `.rx` may call them.

// A microphone's loudness, for a voice ring, a voice glow or a thinking orb to follow.
export { createMicrophoneLevel } from "./internal/impl/voice.ts";
