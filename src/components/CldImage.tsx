// CldImage.tsx — next/image wrapper bound to Cloudinary public IDs.
// Uses the custom loader (next.config.ts) so every render is f_auto + q_auto.

import Image, { type ImageProps } from "next/image";

type CldImageProps = Omit<ImageProps, "src"> & {
  /** Cloudinary public_id (e.g. "west-des-moines-moxi-laser-treatment"). */
  publicId: string;
};

/**
 * Fixed-size image. Provide width + height, or use `fill` for a cover slot
 * (parent must be position: relative).
 */
export function CldImage({ publicId, alt, ...rest }: CldImageProps) {
  return <Image src={publicId} alt={alt} {...rest} />;
}

/** A full-bleed cover image that fills its (relative) parent. */
export function CldCover({
  publicId,
  alt,
  sizes = "100vw",
  priority,
  quality,
  style,
}: {
  publicId: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  quality?: number;
  style?: React.CSSProperties;
}) {
  return (
    <Image
      src={publicId}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      quality={quality}
      style={{ objectFit: "cover", ...style }}
    />
  );
}
