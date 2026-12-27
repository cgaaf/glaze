// Generated from src/glaze/internal/disclosure.rx: change that.

// The panel an accordion item or a collapsible opens. Bisque writes its measured height to a variable, which the
// part passes on as --panel-height, so that one inside another keeps its own: px while
// it moves, `auto` once open. Opening starts from 0, which Safari reads from the closed rule and Chrome from
// @starting-style. Closing goes to 0 under [data-ending-style], and the <details> stays open until it ends.
import disclosureStyles from "./disclosure.module.css";

export { disclosureStyles };
