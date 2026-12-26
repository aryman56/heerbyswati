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
    slug: 'stylish-co-ord-set-trendy-kurta',
    name: 'Stylish Co-ord Set',
    price: 3199,
    category: 'Ethnic Wear',
    description:
      'Stylish Co-ord Set with beautiful embroidered neckline. Trendy kurta with matching wide-leg pants.',
    images: ['/Trendy%20kurta/fa063af7-fd94-45f3-a83c-7d87012b2922.jpeg'],
    videos: ['/Trendy%20kurta/17d329b3-9c84-4c9c-bf9f-aa95b57591e6.mov'],
    sizes: ['L', 'XL', '2XL', '3XL'],
    colors: ['Pink', 'Royal Blue'],
    featured: true,
    isNewArrival: true,
    available: true,
  },
  {
    id: 'product-002',
    slug: 'elegant-velvet-suit-collection',
    name: 'Elegant Velvet Suit Collection',
    price: 2699,
    category: 'Festive Wear',
    description:
      'Beautiful golden embroidery with a rich velvet finish — perfect for a classy look.',
    images: [
      '/Elegant%20Velvet%20Suit%20/c22f7337-c9eb-42dd-88cc-50fc8e191ef5.jpeg',
      '/Elegant%20Velvet%20Suit%20/23133e00-03c7-43a5-87fe-a8e31f231f26.jpeg',
      '/Elegant%20Velvet%20Suit%20/386d5a0b-a7c4-4caf-9ab4-100e7cc6eafb.jpeg',
      '/Elegant%20Velvet%20Suit%20/00416179-6def-4c5f-98af-d733884a52df.jpeg',
    ],
    colorImages: {
      'Navy Blue':
        '/Elegant%20Velvet%20Suit%20/c22f7337-c9eb-42dd-88cc-50fc8e191ef5.jpeg',
      'Chocolate Brown':
        '/Elegant%20Velvet%20Suit%20/00416179-6def-4c5f-98af-d733884a52df.jpeg',
    },
    sizes: ['L', 'XL', '2XL', '3XL'],
    colors: ['Navy Blue', 'Chocolate Brown'],
    featured: true,
    isNewArrival: true,
    available: true,
  },
  {
    id: 'product-003',
    slug: 'royal-green-velvet-sharara-suit',
    name: 'Royal Green Velvet Sharara Suit',
    price: 4799,
    category: 'Festive Wear',
    description:
      'Heavy golden embroidery with a beautiful matching dupatta & potli bag. Perfect for wedding and festive occasions.',
    images: [
      '/Royal%20Green%20Velvet%20Sharara%20Suit/24af0b12-381c-4746-9db0-e0cea14bb30d.jpeg',
      '/Royal%20Green%20Velvet%20Sharara%20Suit/b9a8cc96-2572-4343-812a-b37318081fdb.jpeg',
      '/Royal%20Green%20Velvet%20Sharara%20Suit/c0572168-34e0-4807-88af-f68f6eaac8ee.jpeg',
      '/Royal%20Green%20Velvet%20Sharara%20Suit/8fd6b703-dfbf-4add-8f8d-3e58aa3ca1c0.jpeg',
    ],
    videos: [
      '/Royal%20Green%20Velvet%20Sharara%20Suit/aacde893-1995-4a13-be71-22551f60162a.mov',
    ],
    sizes: ['L', 'XL', '2XL', '3XL'],
    colors: ['Bottle Green'],
    featured: true,
    isNewArrival: true,
    available: true,
  },
  {
    id: 'product-004',
    slug: 'mirror-embroidery-festive-suit',
    name: 'Mirror Embroidery Festive Suit',
    price: 2199,
    category: 'Festive Wear',
    description:
      'Beautiful mirror embroidery with a gorgeous matching dupatta and stylish detailing. Perfect for festive occasions.',
    images: [
      '/Beautiful%20mirror%20embroidery%20/1ca982fe-6dcc-4e52-8f5a-21b499fe7813.jpeg',
      '/Beautiful%20mirror%20embroidery%20/224cba0b-1634-4ef5-8bfb-2799076c8231.jpeg',
      '/Beautiful%20mirror%20embroidery%20/3A947852-4ED1-4058-A0C8-020A13C38457.jpeg',
    ],
    videos: [
      '/Beautiful%20mirror%20embroidery%20/4e28db57-8919-4342-968e-c51627289674.mov',
    ],
    colorImages: {
      'Rose Pink':
        '/Beautiful%20mirror%20embroidery%20/1ca982fe-6dcc-4e52-8f5a-21b499fe7813.jpeg',
      'Mustard Yellow':
        '/Beautiful%20mirror%20embroidery%20/3A947852-4ED1-4058-A0C8-020A13C38457.jpeg',
    },
    sizes: ['L', 'XL', '2XL', '3XL'],
    colors: ['Rose Pink', 'Mustard Yellow'],
    featured: true,
    isNewArrival: true,
    available: true,
  },
  {
    id: 'product-005',
    slug: 'royal-purple-embroidered-suit',
    name: 'Royal Purple Embroidered Suit',
    price: 4799,
    category: 'Festive Wear',
    description:
      'Make every occasion special with this gorgeous purple suit featuring rich golden embroidery, beautifully embellished sleeves, a stunning matching dupatta and potli bag.',
    images: [
      '/gorgeous%20purple%20suit%20featuring/499341FB-AFA2-4E9F-AA0A-AB3CE5B45BB1.jpeg',
      '/gorgeous%20purple%20suit%20featuring/2839440A-F9BB-4692-85CD-3E285BA801A4.jpeg',
      '/gorgeous%20purple%20suit%20featuring/3264C060-FE23-4171-9B13-D0F6548A3B56.jpeg',
      '/gorgeous%20purple%20suit%20featuring/BDE562EF-3C45-4C0A-A70B-EED7A07AD46D.jpeg',
    ],
    videos: [
      '/gorgeous%20purple%20suit%20featuring/bf637557-9e34-4550-9538-fe6c0c0bb671.mov',
      '/gorgeous%20purple%20suit%20featuring/81d7bf7a-dc0e-497d-9d1c-f8c2719fc94d.mov',
    ],
    sizes: ['L', 'XL', '2XL', '3XL'],
    colors: ['Royal Purple'],
    featured: true,
    isNewArrival: true,
    available: true,
  },
  {
    id: 'product-006',
    slug: 'elegant-brown-winter-co-ord-set',
    name: 'Elegant Brown Winter Co-ord Set',
    price: 2499,
    category: 'Ethnic Wear',
    description:
      'Stay cosy and stylish with this beautiful winter set featuring floral embroidery and a classy collar-neck design. Perfect for effortless winter fashion.',
    images: [
      '/Elegant%20Brown%20Winter%20Co-ord%20Set%20./3F3B7B7C-09BD-47D3-902E-49121FC01390.jpeg',
      '/Elegant%20Brown%20Winter%20Co-ord%20Set%20./1FD9F3FA-25B7-4D0E-A1B0-A61A961ECE09.jpeg',
      '/Elegant%20Brown%20Winter%20Co-ord%20Set%20./CC128477-DDF4-4AA6-95CF-1C397C880B16.jpeg',
      '/Elegant%20Brown%20Winter%20Co-ord%20Set%20./4AC95B2E-0307-4E39-A5FC-EF767EA6CF7E.jpeg',
    ],
    sizes: ['L', 'XL', '2XL', '3XL'],
    colors: ['Chocolate Brown'],
    featured: true,
    isNewArrival: true,
    available: true,
  },
  {
    id: 'product-007',
    slug: 'stunning-black-golden-floral-outfit',
    name: 'Stunning Black Golden Floral Outfit',
    price: 3700,
    category: 'Party Wear',
    description:
      'Stunning black outfit with beautiful golden floral embroidery. Perfect for parties, festive celebrations and special occasions.',
    images: [],
    videos: [
      '/Stunning%20black%20outfit/690dcf4c-6a0f-469c-a5ac-f56e650b0e66.mov',
    ],
    sizes: ['L', 'XL', '2XL', '3XL'],
    colors: ['Classic Black'],
    featured: true,
    isNewArrival: true,
    available: true,
  },
  {
    id: 'product-008',
    slug: 'beautiful-royal-blue-velvet-suit',
    name: 'Beautiful Royal Blue Velvet Suit',
    price: 3199,
    category: 'Designer Collection',
    description:
      'Beautiful velvet suit featuring elegant embroidery and stunning detailing. Perfect for winter parties and special occasions.',
    images: [
      '/Beautiful%20velvet%20suit%20/8A7B1189-5816-4830-A122-7AE1464210D6.jpeg',
      '/Beautiful%20velvet%20suit%20/DD603323-7DC8-4CAB-AF4E-220972E1ADF7.jpeg',
      '/Beautiful%20velvet%20suit%20/2EDCF477-3E0E-411D-8A32-8A6CBF395B2D.jpeg',
      '/Beautiful%20velvet%20suit%20/65781BA3-486D-4E72-9D64-E952D0771960.jpeg',
    ],
    sizes: ['L', 'XL', '2XL', '3XL'],
    colors: ['Royal Blue'],
    featured: true,
    isNewArrival: true,
    available: true,
  },
  {
    id: 'product-009',
    slug: 'royal-teal-blue-champagne-gold-suit',
    name: 'Royal Teal Blue & Champagne Gold Suit',
    price: 3799,
    category: 'Festive Wear',
    description:
      'A stunning festive ensemble featuring beautiful golden embroidery, a rich teal blue outfit, and an elegant champagne-gold dupatta. Perfect for weddings, parties and special occasions.',
    images: [
      '/Royal%20Teal%20Blue/c8200b73-652b-47c8-8da3-9a81e1309ab5.jpeg',
      '/Royal%20Teal%20Blue/dc005bf7-cec2-4abf-8f6a-61c3195ad1ff.jpeg',
      '/Royal%20Teal%20Blue/c3bb8732-eb7e-4580-a2eb-21a71ab9f160.jpeg',
      '/Royal%20Teal%20Blue/3a346d52-d5b6-4733-a9d7-86d5341a44a4.jpeg',
    ],
    videos: ['/Royal%20Teal%20Blue/44505ee0-3188-4fab-b3f7-8221309c88e6.mp4'],
    sizes: ['L', 'XL', '2XL', '3XL'],
    colors: ['Teal Blue'],
    featured: true,
    isNewArrival: true,
    available: true,
  },
  {
    id: 'product-010',
    slug: 'wine-maroon-floral-embroidered-suit',
    name: 'Wine Maroon Floral Embroidered Suit',
    price: 3199,
    category: 'Festive Wear',
    description:
      'Add a touch of elegance with this beautiful wine maroon suit featuring intricate floral embroidery, stylish detailing and a gorgeous matching dupatta. Perfect for festive occasions, parties and family celebrations.',
    images: [
      '/Wine%20Maroon/c35eb911-fffb-4f33-809d-8f8fa87f6ce5.jpeg',
      '/Wine%20Maroon/d4f2c33b-af4a-42f4-a404-1fa23324a91f.jpeg',
      '/Wine%20Maroon/7f66c6fb-e296-4c99-978e-cc6aad78b864.jpeg',
      '/Wine%20Maroon/809FD59B-849E-45D6-8BB0-5DD535EA1B89.jpeg',
    ],
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Wine Maroon'],
    featured: true,
    isNewArrival: true,
    available: true,
  },
  {
    id: 'product-011',
    slug: 'black-mustard-gold-woollen-pashmina',
    name: 'Black & Mustard Gold Woollen Pashmina',
    price: 3199,
    category: 'Ethnic Wear',
    description:
      'Stay warm and stylish with our elegant Woollen Pashmina collection. Soft, cozy and beautifully designed, perfect for winter styling and everyday elegance.',
    images: [
      '/Black%20and%20Mustard%20Gold/990feeb9-1c1e-4736-b014-6e14d99cbbba.jpeg',
      '/Black%20and%20Mustard%20Gold/69f5288d-c9ec-4a22-82a1-f662596fc2ec.jpeg',
      '/Black%20and%20Mustard%20Gold/9ae2c299-aecc-4ddf-8750-0db5aecf559b.jpeg',
      '/Black%20and%20Mustard%20Gold/E3C03AFB-1C5B-4D93-822A-55C187633DB0.jpeg',
    ],
    sizes: ['L', 'XL', 'XXL'],
    colors: ['Black & Mustard Gold'],
    featured: true,
    isNewArrival: true,
    available: true,
  },
  {
    id: 'product-012',
    slug: 'olive-green-floral-embroidered-suit',
    name: 'Olive Green Floral Embroidered Suit',
    price: 3399,
    category: 'Festive Wear',
    description:
      'A gorgeous olive green ensemble featuring intricate floral embroidery, elegant sleeve detailing and a beautiful matching dupatta with delicate embroidered borders. Perfect for weddings, festive occasions and special celebrations.',
    images: [
      '/Olive%20green/4fab9293-3085-40af-80a8-5345f866e7b5.jpeg',
      '/Olive%20green/602bcb74-71f5-462f-86d5-4b49aa6bda16.jpeg',
      '/Olive%20green/1cff42dc-05b6-415a-a350-79cc469632e6.jpeg',
    ],
    sizes: ['M', 'L', 'XL', '2XL', '3XL'],
    colors: ['Olive Green'],
    featured: true,
    isNewArrival: true,
    available: true,
  },
  {
    id: 'product-013',
    slug: 'rust-brown-black-ethnic-printed-suit',
    name: 'Rust Brown & Black Ethnic Printed Suit',
    price: 3499,
    category: 'Ethnic Wear',
    description:
      'A beautiful traditional ensemble featuring intricate ethnic prints, elegant embroidery and a stunning combination of rust brown and black. Paired with matching printed bottoms and a graceful dupatta, perfect for festive occasions and everyday ethnic elegance.',
    images: [
      '/Rust%20Brown%20and%20Black%20Ethnic%20Printed%20Suit/7251ee7b-97f3-4bf1-b091-514055ad1a76.jpeg',
      '/Rust%20Brown%20and%20Black%20Ethnic%20Printed%20Suit/6B08F079-1B0D-4AE6-A4B4-2171F273BDFC.jpeg',
      '/Rust%20Brown%20and%20Black%20Ethnic%20Printed%20Suit/27A2E7A4-68A9-49C6-998E-1622F8845D0B.jpeg',
    ],
    videos: [
      '/Rust%20Brown%20and%20Black%20Ethnic%20Printed%20Suit/f7df466e-7413-408c-ae45-69298300d947.mov',
    ],
    sizes: ['M', 'L', 'XL', '2XL', '3XL'],
    colors: ['Rust Brown & Black'],
    featured: true,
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
