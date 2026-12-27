// Generated from src/glaze/internal/check.rx: change that.

// The native control that a checkbox, a radio and a switch each are, stripped to a box, and the mark in it.
import checkStyles from "./check.module.css";

export { checkStyles };

// A checkbox's mark. Here, so that a table's checkboxes don't bring the form behaviour of CheckboxRoot along.
export const checkboxStyles = checkStyles;

// A radio's dot, for RadioRoot and the choices of a question.
export const radioStyles = checkStyles;
