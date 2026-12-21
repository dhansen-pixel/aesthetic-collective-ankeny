// CldImage.tsx — next/image wrapper bound to Cloudinary public IDs.
// Uses the custom loader (next.config.ts) so every render is f_auto + q_auto.

import Image, { type ImageProps } from "next/image";
import { FACE_CROP_PREFIX } from "@/lib/face-crop";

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

/**
 * Face-cropped portrait. 1x is the existing 480×570 file and 2x is the
 * existing 640×760 file (the loader refuses anything wider). Lazy, since
 * these sit below the hero. Width and height keep that same crop ratio;
 * the card's CSS sets the box.
 */
export function FacePortrait({
  publicId,
  alt,
  style,
}: {
  publicId: string;
  alt: string;
  style?: React.CSSProperties;
}) {
  // /public portraits are already cropped. The g_face prefix is only for Cloudinary ids.
  const src = publicId.startsWith("/") ? publicId : `${FACE_CROP_PREFIX}${publicId}`;
  return (
    <Image
      src={src}
      alt={alt}
      width={480}
      height={570}
      fetchPriority="low"
      style={style}
    />
  );
}
