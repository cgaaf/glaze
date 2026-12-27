// Generated from src/glaze/otp-field.rx: change that.

import styles from "./otp-field.module.css";
import {
  OTPFieldRoot as BaseOTPFieldRoot,
  OTPFieldInput as BaseOTPFieldInput,
  OTPFieldSeparator as BaseOTPFieldSeparator,
} from "bisque-ui/solid/otp-field/otp-field";
import { inputStyles } from "./internal/input.tsx";

export function OTPFieldRoot(props: Parameters<typeof BaseOTPFieldRoot>[0]) {
  return (
    <BaseOTPFieldRoot {...props} class={[styles["glaze-otp-field-root"], props.class]}>
      {props.children}
    </BaseOTPFieldRoot>
  );
}

export function OTPFieldInput(props: Parameters<typeof BaseOTPFieldInput>[0]) {
  return (
    <BaseOTPFieldInput
      {...props}
      class={[inputStyles["glaze-input"], styles["glaze-otp-field-input"], props.class]}
    />
  );
}

export function OTPFieldSeparator(props: Parameters<typeof BaseOTPFieldSeparator>[0]) {
  return (
    <BaseOTPFieldSeparator {...props} class={[styles["glaze-otp-field-separator"], props.class]} />
  );
}
