export const cleanText = (value = '') => {
  if (typeof value !== 'string') return '';
  return value.replace(/【entity-[^¦]+¦canonical_name=([^】]+)】/g, '$1').trim();
};

export const formatPrice = (amount = 0) => {
  const num = Number(amount) || 0;
  return `₹${num.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export const formatPriceCompact = (amount = 0) => {
  const num = Number(amount) || 0;
  return `₹${num.toLocaleString('en-IN')}`;
};

export const isImageUrl = (src = '') => {
  if (typeof src !== 'string') return false;
  return src.startsWith('http://') || src.startsWith('https://') || src.startsWith('/');
};

export const FREE_SHIPPING_THRESHOLD = 999;

export const TOY_CATEGORIES = [
  'All',
  'Wooden Toys',
  'Plush & Cuddly',
  'Building & Blocks',
  'Puzzles & Games',
  'Pretend & Music',
  'Sale',
];

export const FALLBACK_PRODUCTS = [
  {
    _id: 'demo-1',
    name: 'Beechwood Car Carrier Truck Set',
    brand: 'ShopMe Toy Co.',
    price: 899,
    originalPrice: 1149,
    image: '/images/toys/toy-cars.jpg',
    category: 'Wooden Toys',
    tag: 'Bestseller',
    specs: 'Ages 2+ • Solid Natural Beechwood • 4 Mini Cars Included',
    description:
      'A smooth double-decker wooden car hauler with a lowering ramp and four rolling wooden cars crafted for endless road trips.',
    stock: 28,
  },
  {
    _id: 'demo-2',
    name: 'Cozy Knit Sweater Teddy Bear',
    brand: 'CloudHug Plush',
    price: 799,
    originalPrice: 999,
    image: '/images/toys/plush-teddy.jpg',
    category: 'Plush & Cuddly',
    tag: 'Bestseller',
    specs: 'Ages 0+ • 32cm Tall • Ultra-Soft Hypoallergenic Plush',
    description:
      'A huggable cream teddy bear dressed in a removable Nordic knit sweater crafted for safe bedtime snuggles.',
    stock: 36,
  },
  {
    _id: 'demo-3',
    name: 'Rainbow 8-Note Wooden Toy Xylophone',
    brand: 'MelodySprout',
    price: 649,
    originalPrice: 799,
    image: '/images/toys/toy-xylophone.jpg',
    category: 'Pretend & Music',
    tag: 'Bestseller',
    specs: 'Ages 18M+ • Tuned Color Keys • 2 Child-Safe Wood Mallets',
    description:
      'Warm-toned rainbow wooden xylophone with clearly engraved musical notes and lightweight mallets for first songs.',
    stock: 37,
  },
  {
    _id: 'demo-4',
    name: 'Sunset Pastel Gradient 300-Piece Puzzle',
    brand: 'MindSprout',
    price: 549,
    originalPrice: 699,
    image: '/images/toys/pastel-jigsaw.jpg',
    category: 'Puzzles & Games',
    tag: 'Bestseller',
    specs: 'Ages 6+ • Thick Recycled Board • Anti-Glare Matte Finish',
    description:
      'A calming peach-to-sky-blue gradient jigsaw puzzle that builds color recognition, patience, and family table time.',
    stock: 38,
  },
  {
    _id: 'demo-5',
    name: 'Primary Color Geometric Wood Blocks (48-Piece)',
    brand: 'BuildJoy',
    price: 849,
    originalPrice: 1099,
    image: '/images/toys/lego-bricks.jpg',
    category: 'Building & Blocks',
    tag: 'Bestseller',
    specs: 'Ages 2+ • Arches, Cylinders & Cubes • Water-Based Paint',
    description:
      'Vibrant hardwood architectural blocks in primary hues to spark castles, bridges, and balance play.',
    stock: 31,
  },
  {
    _id: 'demo-6',
    name: 'Nordic Birch Montessori Play Kitchen',
    brand: 'ShopMe Toy Co.',
    price: 2499,
    originalPrice: 2999,
    image: '/images/toys/play-kitchen.jpg',
    category: 'Pretend & Music',
    tag: 'Popular',
    specs: 'Ages 3+ • Stainless Sink Bowl • Turning Stove Knobs',
    description:
      'Minimalist natural birchwood play kitchen with clicking burner dials, peek-a-boo oven window, and removable steel sink.',
    stock: 11,
  },
  {
    _id: 'demo-7',
    name: 'Classic Blue Steam Engine Train',
    brand: 'TimberTrack',
    price: 749,
    originalPrice: 949,
    image: '/images/toys/wooden-train.jpg',
    category: 'Wooden Toys',
    tag: 'Bestseller',
    specs: 'Ages 3+ • Magnetic Couplers • Fits Standard Wood Tracks',
    description:
      'Heirloom-quality painted wooden locomotive with magnetic connectors built to glide across wooden railway bridges.',
    stock: 32,
  },
  {
    _id: 'demo-8',
    name: 'Turbo Rover STEM Brick Builder Kit',
    brand: 'BuildJoy',
    price: 999,
    originalPrice: 1299,
    image: '/images/toys/lego-bricks-2.jpg',
    category: 'Building & Blocks',
    tag: 'Popular',
    specs: 'Ages 5+ • 185 Interlocking Bricks • Rolling Rubber Tires',
    description:
      'Hands-on STEM construction kit letting young engineers assemble a futuristic space rover with articulated wheels.',
    stock: 26,
  },
];
