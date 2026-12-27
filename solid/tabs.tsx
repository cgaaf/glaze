// Generated from src/glaze/tabs.rx: change that.

import styles from "./tabs.module.css";
import {
  TabsRoot as BaseTabsRoot,
  TabsList as BaseTabsList,
  TabsTab as BaseTabsTab,
  TabsPanel as BaseTabsPanel,
  TabsIndicator as BaseTabsIndicator,
} from "bisque-ui/solid/tabs/tabs";

export function TabsRoot(props: Parameters<typeof BaseTabsRoot>[0]) {
  return (
    <BaseTabsRoot {...props} class={["glaze-tabs-root", props.class]}>
      {props.children}
    </BaseTabsRoot>
  );
}

export function TabsList(props: Parameters<typeof BaseTabsList>[0]) {
  return (
    <BaseTabsList {...props} class={[styles["glaze-tabs-list"], props.class]}>
      {props.children}
    </BaseTabsList>
  );
}

export function TabsTab(props: Parameters<typeof BaseTabsTab>[0]) {
  return (
    <BaseTabsTab {...props} class={[styles["glaze-tabs-tab"], props.class]}>
      {props.children}
    </BaseTabsTab>
  );
}

export function TabsPanel(props: Parameters<typeof BaseTabsPanel>[0]) {
  return (
    <BaseTabsPanel {...props} class={[styles["glaze-tabs-panel"], props.class]}>
      {props.children}
    </BaseTabsPanel>
  );
}

export function TabsIndicator(props: Parameters<typeof BaseTabsIndicator>[0]) {
  return <BaseTabsIndicator {...props} class={[styles["glaze-tabs-indicator"], props.class]} />;
}
