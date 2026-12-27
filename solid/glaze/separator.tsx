import { Separator as BaseSeparator } from "../bisque/separator/separator.tsx";

export function Separator(props: Parameters<typeof BaseSeparator>[0]) {
  return <BaseSeparator {...props} class={["glaze-separator", props.class]} />;
}
