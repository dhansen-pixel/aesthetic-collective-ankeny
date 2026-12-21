"use client";

// Custom next/image loader that routes every image through Cloudinary's
// optimized delivery pipeline (auto format + auto quality + responsive width).
// Public IDs are passed as the `src`; full Cloudinary URLs pass through
// (only their transformation segment is upgraded).

import { FACE_CROP_MAX_WIDTH, FACE_CROP_PREFIX, FACE_CROP_RATIO } from "./face-crop";

const CLOUD = "aesthetic-collectives";
const BASE = `https://res.cloudinary.com/${CLOUD}/image/upload`;

type LoaderProps = {
  src: string;
  width: number;
  quality?: number;
};

export default function cloudinaryLoader({ src, width, quality }: LoaderProps): string {
  if (src.startsWith(FACE_CROP_PREFIX)) {
    const id = src.slice(FACE_CROP_PREFIX.length);
    // Studio files in /public are not Cloudinary public ids.
    if (id.startsWith("/")) return id;
    const bare = id.replace(/^\/+/, "");
    const w = Math.min(width, FACE_CROP_MAX_WIDTH);
    const h = Math.round(w * FACE_CROP_RATIO);
    // q_auto matches cld() for these portraits. A numeric next/image quality
    // would swap the file the page already delivers.
    return `${BASE}/f_auto,q_auto,c_fill,g_face,w_${w},h_${h}/${bare}`;
  }

  // Local assets live in /public (logos) and SVGs aren't delivered via
  // Cloudinary — serve them untouched by Next's static handler.
  if (src.startsWith("/") || src.endsWith(".svg")) {
    return src;
  }

  const q = quality ? `q_${quality}` : "q_auto";
  const transform = `f_auto,${q},c_limit,w_${width}`;

  // If a full Cloudinary URL is passed, splice our transform in after /upload/.
  if (src.startsWith("http")) {
    const marker = "/upload/";
    const idx = src.indexOf(marker);
    if (idx !== -1) {
      const head = src.slice(0, idx + marker.length);
      let tail = src.slice(idx + marker.length);
      // Drop any existing leading transform segment (contains a comma or known prefix).
      const firstSeg = tail.split("/")[0];
      if (/[,]|^[a-z]{1,3}_/.test(firstSeg)) {
        tail = tail.split("/").slice(1).join("/");
      }
      return `${head}${transform}/${tail}`;
    }
    return src;
  }

  // Otherwise treat src as a bare public_id.
  const id = src.replace(/^\/+/, "");
  return `${BASE}/${transform}/${id}`;
}
