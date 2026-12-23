import type { Category, Collection, Product } from '@/types/product';
import { cloudinaryImage } from '@/utils/cloudinary';

// ---------------------------------------------------------------------------
// CATEGORIES — edit these to add or rename product categories.
// ---------------------------------------------------------------------------
export const CATEGORIES: Category[] = [
  'Ethnic Wear',
  'Festive Wear',
  'Party Wear',
  'Designer Collection',
];

// ---------------------------------------------------------------------------
// IMAGE STORAGE — Cloudinary
//
// Photos are stored in Cloudinary (cloud doxf5uy8z) and delivered already
// resized. Upload a file in the Cloudinary console, then reference its
// public id:
//   cloudinaryImage('products/designer-anarkali-suit/1')
// The API secret stays off this site. Sample catalogue photos currently
// live under heer/pexels-<id>.
// ---------------------------------------------------------------------------
const sampleImg = (id: string, w = 900) =>
  cloudinaryImage(`heer/pexels-${id}`, w);

// ---------------------------------------------------------------------------
// PRODUCTS — sample catalogue. Add, remove or edit entries below.
// Each product: id, slug, name, price (INR), category, description, images,
// sizes, colors, featured, isNewArrival, available.
// ---------------------------------------------------------------------------
export const PRODUCTS: Product[] = [
  {
    id: 'product-001',
    slug: 'designer-anarkali-suit',
    name: 'Designer Anarkali Suit',
    price: 2499,
    category: 'Ethnic Wear',
    description:
      'Elegant floor-length Anarkali in flowing georgette with delicate thread embroidery along the yoke. Paired with a soft net dupatta finished with a scalloped gold border — a graceful choice for evenings that matter.',
    images: [sampleImg('12903044'), sampleImg('17152210'), sampleImg('7693907')],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Maroon', 'Teal Blue'],
    featured: true,
    isNewArrival: true,
    available: true,
  },
  {
    id: 'product-002',
    slug: 'banarasi-silk-saree',
    name: 'Banarasi Silk Saree',
    price: 3499,
    category: 'Ethnic Wear',
    description:
      'A timeless Banarasi weave in rich silk with traditional zari motifs across the pallu. Hand-finished with an unstitched blouse piece, this drape carries the romance of Varanasi in every thread.',
    images: [sampleImg('34058551'), sampleImg('17040982')],
    sizes: ['Free Size'],
    colors: ['Deep Red', 'Royal Green'],
    featured: true,
    isNewArrival: false,
    available: true,
  },
  {
    id: 'product-003',
    slug: 'festive-chikankari-kurti-set',
    name: 'Festive Chikankari Kurti Set',
    price: 1899,
    category: 'Festive Wear',
    description:
      'Hand-embroidered chikankari kurti in breathable cotton-silk with matching palazzo and dupatta. Lightweight, elegant and made for long festive evenings with family.',
    images: [sampleImg('7176438'), sampleImg('20604437'), sampleImg('38641810')],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Powder Blue', 'Ivory'],
    featured: true,
    isNewArrival: true,
    available: true,
  },
  {
    id: 'product-004',
    slug: 'sequin-party-indo-gown',
    name: 'Sequin Party Indowestern Gown',
    price: 4299,
    category: 'Party Wear',
    description:
      'A statement indowestern gown with hand-placed sequin work on soft net. The flared silhouette catches the light with every step — made for sangeet nights and cocktail celebrations.',
    images: [sampleImg('13204678'), sampleImg('13192185'), sampleImg('16141897')],
    sizes: ['S', 'M', 'L'],
    colors: ['Wine', 'Champagne Gold'],
    featured: true,
    isNewArrival: true,
    available: true,
  },
  {
    id: 'product-005',
    slug: 'embroidered-lehenga-choli',
    name: 'Embroidered Bridal Lehenga Choli',
    price: 8999,
    category: 'Designer Collection',
    description:
      'Our couture showstopper — a hand-embroidered lehenga with zardozi and mirror work on raw silk, paired with an intricately detailed choli and organza dupatta. Made-to-measure on request.',
    images: [sampleImg('16141897'), sampleImg('37628608'), sampleImg('13204677')],
    sizes: ['S', 'M', 'L'],
    colors: ['Crimson'],
    featured: true,
    isNewArrival: false,
    available: true,
  },
  {
    id: 'product-006',
    slug: 'chanderi-cotton-suit-set',
    name: 'Chanderi Cotton Suit Set',
    price: 1649,
    category: 'Ethnic Wear',
    description:
      'Everyday elegance in handwoven Chanderi with subtle gold butis, paired with cotton bottoms and a mul cotton dupatta. Soft on the skin and easy through the day.',
    images: [sampleImg('8770996'), sampleImg('30196701')],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Sunshine Yellow', 'Blush Pink'],
    featured: false,
    isNewArrival: true,
    available: true,
  },
  {
    id: 'product-007',
    slug: 'sharara-set-with-mirror-work',
    name: 'Sharara Set with Mirror Work',
    price: 3199,
    category: 'Party Wear',
    description:
      'A playful short kurti with flared sharara, finished with hand-stitched mirror work and gota patti detailing. Comes with a chiffon dupatta for that perfect festive swirl.',
    images: [sampleImg('28405815'), sampleImg('19271174'), sampleImg('38151376')],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Emerald Green', 'Fuchsia Pink'],
    featured: false,
    isNewArrival: false,
    available: true,
  },
  {
    id: 'product-008',
    slug: 'organza-printed-saree',
    name: 'Organza Printed Floral Saree',
    price: 2249,
    category: 'Party Wear',
    description:
      'Featherlight organza saree with hand-painted floral prints and a pearl-finished border. Modern, airy and perfect for garden parties and daytime celebrations.',
    images: [sampleImg('40124295'), sampleImg('2686117')],
    sizes: ['Free Size'],
    colors: ['Blush', 'Lavender Mist'],
    featured: false,
    isNewArrival: true,
    available: true,
  },
  {
    id: 'product-009',
    slug: 'velvet-sherwani-style-anarkali',
    name: 'Velvet Sherwani-Style Anarkali',
    price: 5499,
    category: 'Designer Collection',
    description:
      'A regal velvet Anarkali with sherwani-style button placket, resham embroidery and a heavily embroidered front panel. Winter festivities deserve this kind of drama.',
    images: [sampleImg('18700114'), sampleImg('33019772')],
    sizes: ['M', 'L', 'XL'],
    colors: ['Midnight Blue', 'Maroon'],
    featured: false,
    isNewArrival: false,
    available: false,
  },
  {
    id: 'product-010',
    slug: 'rayon-printed-kurti',
    name: 'Everyday Rayon Printed Kurti',
    price: 899,
    category: 'Ethnic Wear',
    description:
      'A breezy A-line kurti in soft rayon with all-over block prints. The everyday hero of your wardrobe — pair it with leggings, jeans or palazzos.',
    images: [sampleImg('35521738'), sampleImg('1322993')],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Terracotta Red', 'Mustard'],
    featured: false,
    isNewArrival: false,
    available: true,
  },
  {
    id: 'product-011',
    slug: 'gotapatti-anarkali-duptta-set',
    name: 'Gota Patti Anarkali & Dupatta Set',
    price: 3899,
    category: 'Festive Wear',
    description:
      'Jaipur-style Gota Patti handwork on a flowing Anarkali, finished with a contrasting heavy dupatta. Made for mehndi mornings and Diwali evenings alike.',
    images: [sampleImg('21050154'), sampleImg('5595710'), sampleImg('31081830')],
    sizes: ['S', 'M', 'L'],
    colors: ['Rani Pink', 'Ivory Gold'],
    featured: true,
    isNewArrival: false,
    available: true,
  },
  {
    id: 'product-012',
    slug: 'designer-tiered-indowestern-dress',
    name: 'Designer Tiered Indowestern Dress',
    price: 4699,
    category: 'Designer Collection',
    description:
      'Tiered indowestern dress in crushed chiffon with hand-embellished waist detail. A contemporary silhouette with an ethnic soul — limited pieces per design.',
    images: [sampleImg('32652561'), sampleImg('36947945'), sampleImg('8192360')],
    sizes: ['S', 'M', 'L'],
    colors: ['Dusty Peach', 'Off White'],
    featured: false,
    isNewArrival: true,
    available: true,
  },
];

// ---------------------------------------------------------------------------
// COLLECTIONS — the three featured collections on the home page.
// ---------------------------------------------------------------------------
export const COLLECTIONS: Collection[] = [
  {
    id: 'collection-01',
    slug: 'indian-ethnic-wear',
    name: 'Indian Ethnic Wear',
    description:
      'Timeless sarees, Anarkalis and suit sets crafted with traditional artistry for every day and every occasion.',
    image: sampleImg('17040982', 1200),
    categoryFilter: 'Ethnic Wear',
  },
  {
    id: 'collection-02',
    slug: 'festive-party-wear',
    name: 'Festive & Party Wear',
    description:
      'Celebration-ready ensembles with rich embroidery, shimmer and colour — made for festivals, weddings and evenings out.',
    image: sampleImg('37628608', 1200),
    categoryFilter: 'Festive Wear',
  },
  {
    id: 'collection-03',
    slug: 'elegant-styles',
    name: 'Elegant Styles',
    description:
      'Understated silhouettes and graceful drapes for the woman who loves quiet luxury and effortless elegance.',
    image: sampleImg('7816838', 1200),
    categoryFilter: 'Designer Collection',
  },
];

export const getProductBySlug = (slug: string) =>
  PRODUCTS.find((p) => p.slug === slug);

export const getFeaturedProducts = () => PRODUCTS.filter((p) => p.featured);
