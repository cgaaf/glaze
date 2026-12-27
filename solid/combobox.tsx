// Generated from src/glaze/combobox.rx: change that.

import styles from "./combobox.module.css";
import {
  InputListRoot as BaseInputListRoot,
  ComboboxRoot as BaseComboboxRoot,
  ComboboxInput as BaseComboboxInput,
  ComboboxTrigger as BaseComboboxTrigger,
  ComboboxClear as BaseComboboxClear,
  ComboboxValue as BaseComboboxValue,
  ComboboxPopup as BaseComboboxPopup,
  ComboboxList as BaseComboboxList,
  ComboboxItem as BaseComboboxItem,
  ComboboxItemIndicator as BaseComboboxItemIndicator,
  ComboboxGroup as BaseComboboxGroup,
  ComboboxGroupLabel as BaseComboboxGroupLabel,
  ComboboxEmpty as BaseComboboxEmpty,
  ComboboxStatus as BaseComboboxStatus,
  ComboboxSeparator as BaseComboboxSeparator,
  ComboboxChips as BaseComboboxChips,
  ComboboxChip as BaseComboboxChip,
  ComboboxChipRemove as BaseComboboxChipRemove,
  ComboboxArrow as BaseComboboxArrow,
} from "bisque-ui/solid/combobox/combobox";
import { iconButtonStyles } from "./internal/icon-button.tsx";
import { inputStyles } from "./internal/input.tsx";
import { itemStyles } from "./internal/item.tsx";
import { popupStyles } from "./internal/popup.tsx";
import { tagStyles } from "./internal/tag.tsx";

export function InputListRoot(props: Parameters<typeof BaseInputListRoot>[0]) {
  return (
    <BaseInputListRoot
      kind={props.kind}
      mode={props.mode}
      value={props.value}
      defaultValue={props.defaultValue}
      onValueChange={props.onValueChange}
      multiple={props.multiple}
      values={props.values}
      defaultValues={props.defaultValues}
      onValuesChange={props.onValuesChange}
      inputValue={props.inputValue}
      defaultInputValue={props.defaultInputValue}
      onInputValueChange={props.onInputValueChange}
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
      name={props.name}
      items={props.items}
      loading={props.loading}
    >
      {props.children}
    </BaseInputListRoot>
  );
}

export function ComboboxRoot(props: Parameters<typeof BaseComboboxRoot>[0]) {
  return (
    <BaseComboboxRoot
      value={props.value}
      defaultValue={props.defaultValue}
      onValueChange={props.onValueChange}
      multiple={props.multiple}
      values={props.values}
      defaultValues={props.defaultValues}
      onValuesChange={props.onValuesChange}
      inputValue={props.inputValue}
      defaultInputValue={props.defaultInputValue}
      onInputValueChange={props.onInputValueChange}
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
      name={props.name}
      items={props.items}
      loading={props.loading}
    >
      {props.children}
    </BaseComboboxRoot>
  );
}

export function ComboboxInput(props: Parameters<typeof BaseComboboxInput>[0]) {
  return (
    <BaseComboboxInput
      {...props}
      class={[inputStyles["glaze-input"], styles["glaze-combobox-input"], props.class]}
    />
  );
}

export function ComboboxTrigger(props: Parameters<typeof BaseComboboxTrigger>[0]) {
  return (
    <BaseComboboxTrigger
      {...props}
      class={[
        "glaze-glyph",
        iconButtonStyles["glaze-icon-button"],
        iconButtonStyles["glaze-icon-button-chevron"],
        "glaze-combobox-trigger",
        props.class,
      ]}
    >
      {props.children}
    </BaseComboboxTrigger>
  );
}

export function ComboboxClear(props: Parameters<typeof BaseComboboxClear>[0]) {
  return (
    <BaseComboboxClear
      {...props}
      class={[
        "glaze-glyph",
        iconButtonStyles["glaze-icon-button"],
        "glaze-combobox-clear",
        props.class,
      ]}
    >
      {props.children}
    </BaseComboboxClear>
  );
}

export function ComboboxValue(props: Parameters<typeof BaseComboboxValue>[0]) {
  return (
    <BaseComboboxValue {...props} class={[styles["glaze-combobox-value"], props.class]}>
      {props.children}
    </BaseComboboxValue>
  );
}

export function ComboboxPopup(props: Parameters<typeof BaseComboboxPopup>[0]) {
  return (
    <BaseComboboxPopup
      {...props}
      sideOffset={props.sideOffset ?? 6}
      class={[
        "glaze-floating",
        itemStyles["glaze-list"],
        popupStyles["glaze-anchored"],
        "glaze-combobox-popup",
        props.class,
      ]}
    >
      {props.children}
    </BaseComboboxPopup>
  );
}

export function ComboboxList(props: Parameters<typeof BaseComboboxList>[0]) {
  return (
    <BaseComboboxList {...props} class={["glaze-combobox-list", props.class]}>
      {props.children}
    </BaseComboboxList>
  );
}

export function ComboboxItem(props: Parameters<typeof BaseComboboxItem>[0]) {
  return (
    <BaseComboboxItem
      {...props}
      class={[
        itemStyles["glaze-item"],
        itemStyles["glaze-item-option"],
        itemStyles["glaze-item-result"],
        "glaze-combobox-item",
        props.class,
      ]}
    >
      {props.children}
    </BaseComboboxItem>
  );
}

export function ComboboxItemIndicator(props: Parameters<typeof BaseComboboxItemIndicator>[0]) {
  return (
    <BaseComboboxItemIndicator
      {...props}
      class={[
        "glaze-glyph",
        itemStyles["glaze-item-indicator"],
        "glaze-combobox-item-indicator",
        props.class,
      ]}
    >
      {props.children}
    </BaseComboboxItemIndicator>
  );
}

export function ComboboxGroup(props: Parameters<typeof BaseComboboxGroup>[0]) {
  return (
    <BaseComboboxGroup {...props} class={["glaze-combobox-group", props.class]}>
      {props.children}
    </BaseComboboxGroup>
  );
}

export function ComboboxGroupLabel(props: Parameters<typeof BaseComboboxGroupLabel>[0]) {
  return (
    <BaseComboboxGroupLabel
      {...props}
      class={[itemStyles["glaze-group-label"], "glaze-combobox-group-label", props.class]}
    >
      {props.children}
    </BaseComboboxGroupLabel>
  );
}

export function ComboboxEmpty(props: Parameters<typeof BaseComboboxEmpty>[0]) {
  return (
    <BaseComboboxEmpty
      {...props}
      class={[itemStyles["glaze-list-empty"], "glaze-combobox-empty", props.class]}
    >
      {props.children}
    </BaseComboboxEmpty>
  );
}

export function ComboboxStatus(props: Parameters<typeof BaseComboboxStatus>[0]) {
  return (
    <BaseComboboxStatus {...props} class={["glaze-sr-only", "glaze-combobox-status", props.class]}>
      {props.children}
    </BaseComboboxStatus>
  );
}

export function ComboboxSeparator(props: Parameters<typeof BaseComboboxSeparator>[0]) {
  return (
    <BaseComboboxSeparator
      {...props}
      class={["glaze-separator", "glaze-combobox-separator", props.class]}
    />
  );
}

export function ComboboxChips(props: Parameters<typeof BaseComboboxChips>[0]) {
  return (
    <BaseComboboxChips
      {...props}
      class={[
        inputStyles["glaze-input-frame"],
        tagStyles["glaze-tag-frame"],
        styles["glaze-combobox-chips"],
        props.class,
      ]}
    >
      {props.children}
    </BaseComboboxChips>
  );
}

export function ComboboxChip(props: Parameters<typeof BaseComboboxChip>[0]) {
  return (
    <BaseComboboxChip
      {...props}
      class={[tagStyles["glaze-tag"], styles["glaze-combobox-chip"], props.class]}
    >
      {props.children}
    </BaseComboboxChip>
  );
}

export function ComboboxChipRemove(props: Parameters<typeof BaseComboboxChipRemove>[0]) {
  return (
    <BaseComboboxChipRemove
      {...props}
      class={[
        "glaze-glyph",
        iconButtonStyles["glaze-icon-button"],
        "glaze-combobox-chip-remove",
        props.class,
      ]}
    >
      {props.children}
    </BaseComboboxChipRemove>
  );
}

export function ComboboxArrow(props: Parameters<typeof BaseComboboxArrow>[0]) {
  return (
    <BaseComboboxArrow
      {...props}
      class={[popupStyles["glaze-arrow"], "glaze-combobox-arrow", props.class]}
    >
      {props.children}
    </BaseComboboxArrow>
  );
}
