export const WHATSAPP_NUMBER = '918130300190';
export const DISPLAY_PHONE = '8130300190';
export const EMAIL = 'heerstudiobyswati@gmail.com';
export const INSTAGRAM_URL = 'https://www.instagram.com/heerstudio_by_swati/';

const BASE_MESSAGE =
  "Hi, I would like to know more about HEER STUDIO BY SWATI's collection.";

const formatINR = (value: number) =>
  `Rs. ${value.toLocaleString('en-IN')}`;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function generalEnquiryUrl(): string {
  return buildWhatsAppUrl(BASE_MESSAGE);
}

interface ProductEnquiryInput {
  name: string;
  price: number;
  slug?: string;
  image?: string | null;
  size?: string | null;
  color?: string | null;
}

function toAbsoluteUrl(path?: string | null): string | null {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;
  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}${path.startsWith('/') ? path : `/${path}`}`;
  }
  return path;
}

export function productEnquiryUrl({
  name,
  price,
  slug,
  image,
  size,
  color,
}: ProductEnquiryInput): string {
  const productUrl = slug ? toAbsoluteUrl(`/product/${slug}`) : null;
  const mediaUrl = toAbsoluteUrl(image);

  const lines = [
    `Hi HEER STUDIO BY SWATI,`,
    ``,
    `I am interested in the following product:`,
    ``,
    `Product: ${name}`,
    `Price: ${formatINR(price)}`,
    size ? `Size: ${size}` : null,
    color ? `Colour: ${color}` : null,
    productUrl ? `Product Link: ${productUrl}` : null,
    mediaUrl ? `Image: ${mediaUrl}` : null,
    ``,
    `Please share more details about availability, sizes and ordering.`,
    ``,
    `Thank you!`,
  ].filter((line): line is string => line !== null);

  return buildWhatsAppUrl(lines.join('\n'));
}

export const productEnquiryLink = (product: {
  name: string;
  price: number;
  slug?: string;
  image?: string | null;
  size?: string | null;
  color?: string | null;
}) =>
  productEnquiryUrl(product);

export const formatPrice = (price: number) =>
  `₹${price.toLocaleString('en-IN')}`;
