// Generated from src/glaze/rating.rx: change that.

import styles from "./rating.module.css";
import {
  RatingRoot as BaseRatingRoot,
  RatingItem as BaseRatingItem,
} from "bisque-ui/solid/rating/rating";

export function RatingRoot(props: Parameters<typeof BaseRatingRoot>[0]) {
  return (
    <BaseRatingRoot {...props} class={[styles["glaze-rating-root"], props.class]}>
      {props.children}
    </BaseRatingRoot>
  );
}

export type RatingItemProps = Omit<Parameters<typeof BaseRatingItem>[0], "children">;

// One star, drawn by the theme. For another shape set `--rating-icon` on the RatingRoot to an image such as
// `var(--icon-heart)`.
export function RatingItem(props: RatingItemProps) {
  return <BaseRatingItem {...props} class={[styles["glaze-rating-item"], props.class]} />;
}
