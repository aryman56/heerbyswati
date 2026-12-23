export const CLOUDINARY_CLOUD_NAME = 'doxf5uy8z';

/**
 * Delivery URL for an image already stored in the Cloudinary account.
 * `f_auto` and `q_auto` serve a smaller file in a format the browser accepts.
 * The API secret is never used here — this is public delivery only.
 */
export function cloudinaryImage(publicId: string, width = 900) {
  const id = publicId.replace(/^\/+/, '');
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/f_auto,q_auto,c_limit,w_${width}/${id}`;
}
