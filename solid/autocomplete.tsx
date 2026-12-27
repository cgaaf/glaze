// Generated from src/glaze/autocomplete.rx: change that.

import styles from "./autocomplete.module.css";
import {
  AutocompleteRoot as BaseAutocompleteRoot,
  AutocompleteInput as BaseAutocompleteInput,
  AutocompleteTrigger as BaseAutocompleteTrigger,
  AutocompleteClear as BaseAutocompleteClear,
  AutocompleteValue as BaseAutocompleteValue,
  AutocompletePopup as BaseAutocompletePopup,
  AutocompleteList as BaseAutocompleteList,
  AutocompleteItem as BaseAutocompleteItem,
  AutocompleteGroup as BaseAutocompleteGroup,
  AutocompleteGroupLabel as BaseAutocompleteGroupLabel,
  AutocompleteEmpty as BaseAutocompleteEmpty,
  AutocompleteStatus as BaseAutocompleteStatus,
  AutocompleteSeparator as BaseAutocompleteSeparator,
  AutocompleteArrow as BaseAutocompleteArrow,
} from "bisque-ui/solid/autocomplete/autocomplete";
import { iconButtonStyles } from "./internal/icon-button.tsx";
import { inputStyles } from "./internal/input.tsx";
import { itemStyles } from "./internal/item.tsx";
import { popupStyles } from "./internal/popup.tsx";

export function AutocompleteRoot(props: Parameters<typeof BaseAutocompleteRoot>[0]) {
  return (
    <BaseAutocompleteRoot
      value={props.value}
      defaultValue={props.defaultValue}
      onValueChange={props.onValueChange}
      mode={props.mode}
      open={props.open}
      defaultOpen={props.defaultOpen}
      onOpenChange={props.onOpenChange}
      filter={props.filter}
      autoHighlight={props.autoHighlight}
      loopFocus={props.loopFocus}
      openOnInputClick={props.openOnInputClick}
      disabled={props.disabled}
      readOnly={props.readOnly}
      required={props.required}
      loading={props.loading}
    >
      {props.children}
    </BaseAutocompleteRoot>
  );
}

export function AutocompleteInput(props: Parameters<typeof BaseAutocompleteInput>[0]) {
  return (
    <BaseAutocompleteInput
      {...props}
      class={[inputStyles["glaze-input"], styles["glaze-autocomplete-input"], props.class]}
    >
      {props.children}
    </BaseAutocompleteInput>
  );
}

export function AutocompleteTrigger(props: Parameters<typeof BaseAutocompleteTrigger>[0]) {
  return (
    <BaseAutocompleteTrigger
      {...props}
      class={[
        "glaze-glyph",
        iconButtonStyles["glaze-icon-button"],
        iconButtonStyles["glaze-icon-button-chevron"],
        "glaze-autocomplete-trigger",
        props.class,
      ]}
    >
      {props.children}
    </BaseAutocompleteTrigger>
  );
}

export function AutocompleteClear(props: Parameters<typeof BaseAutocompleteClear>[0]) {
  return (
    <BaseAutocompleteClear
      {...props}
      class={[
        "glaze-glyph",
        iconButtonStyles["glaze-icon-button"],
        "glaze-autocomplete-clear",
        props.class,
      ]}
    >
      {props.children}
    </BaseAutocompleteClear>
  );
}

export function AutocompleteValue(props: Parameters<typeof BaseAutocompleteValue>[0]) {
  return (
    <BaseAutocompleteValue {...props} class={[styles["glaze-autocomplete-value"], props.class]}>
      {props.children}
    </BaseAutocompleteValue>
  );
}

export function AutocompletePopup(props: Parameters<typeof BaseAutocompletePopup>[0]) {
  return (
    <BaseAutocompletePopup
      {...props}
      sideOffset={props.sideOffset ?? 6}
      class={[
        "glaze-floating",
        itemStyles["glaze-list"],
        popupStyles["glaze-anchored"],
        "glaze-autocomplete-popup",
        props.class,
      ]}
    >
      {props.children}
    </BaseAutocompletePopup>
  );
}

export function AutocompleteList(props: Parameters<typeof BaseAutocompleteList>[0]) {
  return (
    <BaseAutocompleteList {...props} class={["glaze-autocomplete-list", props.class]}>
      {props.children}
    </BaseAutocompleteList>
  );
}

export function AutocompleteItem(props: Parameters<typeof BaseAutocompleteItem>[0]) {
  return (
    <BaseAutocompleteItem
      {...props}
      class={[
        itemStyles["glaze-item"],
        itemStyles["glaze-item-result"],
        "glaze-autocomplete-item",
        props.class,
      ]}
    >
      {props.children}
    </BaseAutocompleteItem>
  );
}

export function AutocompleteGroup(props: Parameters<typeof BaseAutocompleteGroup>[0]) {
  return (
    <BaseAutocompleteGroup {...props} class={["glaze-autocomplete-group", props.class]}>
      {props.children}
    </BaseAutocompleteGroup>
  );
}

export function AutocompleteGroupLabel(props: Parameters<typeof BaseAutocompleteGroupLabel>[0]) {
  return (
    <BaseAutocompleteGroupLabel
      {...props}
      class={[itemStyles["glaze-group-label"], "glaze-autocomplete-group-label", props.class]}
    >
      {props.children}
    </BaseAutocompleteGroupLabel>
  );
}

export function AutocompleteEmpty(props: Parameters<typeof BaseAutocompleteEmpty>[0]) {
  return (
    <BaseAutocompleteEmpty
      {...props}
      class={[itemStyles["glaze-list-empty"], "glaze-autocomplete-empty", props.class]}
    >
      {props.children}
    </BaseAutocompleteEmpty>
  );
}

export function AutocompleteStatus(props: Parameters<typeof BaseAutocompleteStatus>[0]) {
  return (
    <BaseAutocompleteStatus
      {...props}
      class={["glaze-sr-only", "glaze-autocomplete-status", props.class]}
    >
      {props.children}
    </BaseAutocompleteStatus>
  );
}

export function AutocompleteSeparator(props: Parameters<typeof BaseAutocompleteSeparator>[0]) {
  return (
    <BaseAutocompleteSeparator
      {...props}
      class={["glaze-separator", "glaze-autocomplete-separator", props.class]}
    >
      {props.children}
    </BaseAutocompleteSeparator>
  );
}

export function AutocompleteArrow(props: Parameters<typeof BaseAutocompleteArrow>[0]) {
  return (
    <BaseAutocompleteArrow
      {...props}
      class={[popupStyles["glaze-arrow"], "glaze-autocomplete-arrow", props.class]}
    >
      {props.children}
    </BaseAutocompleteArrow>
  );
}
