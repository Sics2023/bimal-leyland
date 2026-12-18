import type { ImgHTMLAttributes } from "react";
import { imgSrc, imgSrcSet } from "@/lib/img";

/**
 * <img> for photos: serves the small WebP copies (srcset) made by scripts/optimize-images.mjs.
 * `sizes` tells the browser how wide the image shows, so phones get the 800 px copy. Defaults to full width.
 */
export function Img({
  src,
  sizes = "100vw",
  decoding = "async",
  ...rest
}: Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { src: string }) {
  const srcSet = imgSrcSet(src);
  return (
    <img
      src={imgSrc(src)}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      decoding={decoding}
      {...rest}
    />
  );
}
