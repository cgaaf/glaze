// Generated from src/glaze/internal/tone.rx: change that.

// What a status means. Its colors are the theme's variables of the same name.
import toneStyles from "./tone.module.css";

export type Tone = "default" | "success" | "warning" | "info" | "destructive";

// The colors of a tone, for a part that carries `data-tone`: --tone and --on-tone to fill with, --tone-soft,
// --tone-text and --tone-border for the quiet forms. What is in it and carries `data-tone` has them too, so a part with
// hundreds of items has the class once.
export { toneStyles };
