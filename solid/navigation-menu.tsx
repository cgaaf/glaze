// Generated from src/glaze/navigation-menu.rx: change that.

import styles from "./navigation-menu.module.css";
import {
  NavigationMenuRoot as BaseNavigationMenuRoot,
  NavigationMenuList as BaseNavigationMenuList,
  NavigationMenuItem as BaseNavigationMenuItem,
  NavigationMenuTrigger as BaseNavigationMenuTrigger,
  NavigationMenuIcon as BaseNavigationMenuIcon,
  NavigationMenuContent as BaseNavigationMenuContent,
  NavigationMenuLink as BaseNavigationMenuLink,
  NavigationMenuArrow as BaseNavigationMenuArrow,
} from "bisque-ui/solid/navigation-menu/navigation-menu";
import { barStyles } from "./internal/bar.tsx";
import { popupStyles } from "./internal/popup.tsx";

export function NavigationMenuRoot(props: Parameters<typeof BaseNavigationMenuRoot>[0]) {
  return (
    <BaseNavigationMenuRoot {...props} class={["glaze-navigation-menu-root", props.class]}>
      {props.children}
    </BaseNavigationMenuRoot>
  );
}

export function NavigationMenuList(props: Parameters<typeof BaseNavigationMenuList>[0]) {
  return (
    <BaseNavigationMenuList
      {...props}
      class={[barStyles["glaze-bar"], "glaze-navigation-menu-list", props.class]}
    >
      {props.children}
    </BaseNavigationMenuList>
  );
}

export function NavigationMenuItem(props: Parameters<typeof BaseNavigationMenuItem>[0]) {
  return (
    <BaseNavigationMenuItem {...props} class={["glaze-navigation-menu-item", props.class]}>
      {props.children}
    </BaseNavigationMenuItem>
  );
}

export function NavigationMenuTrigger(props: Parameters<typeof BaseNavigationMenuTrigger>[0]) {
  return (
    <BaseNavigationMenuTrigger
      {...props}
      class={[styles["glaze-navigation-menu-trigger"], props.class]}
    >
      {props.children}
    </BaseNavigationMenuTrigger>
  );
}

export function NavigationMenuIcon(props: Parameters<typeof BaseNavigationMenuIcon>[0]) {
  return (
    <BaseNavigationMenuIcon
      {...props}
      class={["glaze-glyph", styles["glaze-navigation-menu-icon"], props.class]}
    >
      {props.children}
    </BaseNavigationMenuIcon>
  );
}

export function NavigationMenuContent(props: Parameters<typeof BaseNavigationMenuContent>[0]) {
  return (
    <BaseNavigationMenuContent
      {...props}
      class={[
        "glaze-floating",
        popupStyles["glaze-anchored"],
        styles["glaze-navigation-menu-content"],
        props.class,
      ]}
    >
      {props.children}
    </BaseNavigationMenuContent>
  );
}

export function NavigationMenuLink(props: Parameters<typeof BaseNavigationMenuLink>[0]) {
  return (
    <BaseNavigationMenuLink {...props} class={[styles["glaze-navigation-menu-link"], props.class]}>
      {props.children}
    </BaseNavigationMenuLink>
  );
}

export function NavigationMenuArrow(props: Parameters<typeof BaseNavigationMenuArrow>[0]) {
  return (
    <BaseNavigationMenuArrow
      {...props}
      class={[popupStyles["glaze-arrow"], "glaze-navigation-menu-arrow", props.class]}
    >
      {props.children}
    </BaseNavigationMenuArrow>
  );
}
