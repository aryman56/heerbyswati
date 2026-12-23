export const WHATSAPP_NUMBER = '918130300190';
export const DISPLAY_PHONE = '8130300190';
export const EMAIL = 'heerstudiobyswati@gmail.com';
export const INSTAGRAM_URL = 'https://www.instagram.com/';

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
  size?: string | null;
  color?: string | null;
}

export function productEnquiryUrl({
  name,
  price,
  size,
  color,
}: ProductEnquiryInput): string {
  const lines = [
    `Hi HEER STUDIO BY SWATI,`,
    ``,
    `I am interested in the following product:`,
    ``,
    `Product: ${name}`,
    `Price: ${formatINR(price)}`,
    size ? `Size: ${size}` : null,
    color ? `Colour: ${color}` : null,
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
  size?: string | null;
  color?: string | null;
}) =>
  productEnquiryUrl(product);

export const formatPrice = (price: number) =>
  `₹${price.toLocaleString('en-IN')}`;
