/**
 * `next/image` only forwards src, width, and quality. Team portraits prefix
 * the public id so the loader can keep the face crop (`c_fill` + `g_face`)
 * the page already uses. Delivery stays capped at 640px — the largest file
 * the coming-soon srcset ships today — so a wider srcset slot cannot pull
 * a bigger photo.
 */
export const FACE_CROP_PREFIX = "g_face:";
export const FACE_CROP_MAX_WIDTH = 640;
/** Height ÷ width of the existing 640×760 face crop. */
export const FACE_CROP_RATIO = 760 / 640;
