// Generated from src/glaze: change that.

import { ImageCropperRoot as BaseImageCropperRoot, ImageCropperViewport as BaseImageCropperViewport, ImageCropperImage as BaseImageCropperImage, ImageCropperSelection as BaseImageCropperSelection, ImageCropperHandle as BaseImageCropperHandle, ImageCropperZoom as BaseImageCropperZoom, ImageCropperRotate as BaseImageCropperRotate, ImageCropperFlip as BaseImageCropperFlip } from "bisque-ui/solid/image-cropper/image-cropper";
import { type DivProps } from "bisque-ui/solid/types";
import { type ButtonStyle } from "./button.tsx";
export declare function ImageCropperRoot(props: Parameters<typeof BaseImageCropperRoot>[0]): import("@solidjs/web").JSX.Element;
export declare function ImageCropperViewport(props: Parameters<typeof BaseImageCropperViewport>[0]): import("@solidjs/web").JSX.Element;
export declare function ImageCropperImage(props: Parameters<typeof BaseImageCropperImage>[0]): import("@solidjs/web").JSX.Element;
export type ImageCropperSelectionProps = {
    shape?: "rectangle" | "round";
} & Parameters<typeof BaseImageCropperSelection>[0];
export declare function ImageCropperSelection(props: ImageCropperSelectionProps): import("@solidjs/web").JSX.Element;
export declare function ImageCropperHandle(props: Parameters<typeof BaseImageCropperHandle>[0]): import("@solidjs/web").JSX.Element;
export declare function ImageCropperHandles(): import("@solidjs/web").JSX.Element;
export declare function ImageCropperTools(props: DivProps): import("@solidjs/web").JSX.Element;
export declare function ImageCropperZoom(props: Parameters<typeof BaseImageCropperZoom>[0]): import("@solidjs/web").JSX.Element;
export declare function ImageCropperRotate(props: Parameters<typeof BaseImageCropperRotate>[0] & ButtonStyle): import("@solidjs/web").JSX.Element;
export declare function ImageCropperFlip(props: Parameters<typeof BaseImageCropperFlip>[0] & ButtonStyle): import("@solidjs/web").JSX.Element;
