import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';
import Cart from './models/Cart.js';

dotenv.config();

const products = [
  // ===================== WOODEN TOYS (7) =====================
  {
    name: 'Beechwood Car Carrier Truck Set',
    brand: 'ShopMe Toy Co.',
    price: 899,
    originalPrice: 1149,
    image: '/images/toys/toy-cars.jpg',
    category: 'Wooden Toys',
    tag: 'Bestseller',
    specs: 'Ages 2+ • Solid Natural Beechwood • 4 Mini Cars Included',
    description:
      'A smooth double-decker wooden car hauler with a lowering ramp and four rolling wooden cars crafted for endless living-room road trips.',
    stock: 28,
  },
  {
    name: 'Classic Blue Steam Engine Train',
    brand: 'TimberTrack',
    price: 749,
    originalPrice: 949,
    image: '/images/toys/wooden-train.jpg',
    category: 'Wooden Toys',
    tag: 'Bestseller',
    specs: 'Ages 3+ • Magnetic Couplers • Fits Standard Wood Tracks',
    description:
      'Heirloom-quality painted wooden locomotive with magnetic connectors and smooth wheels built to glide across wooden railway bridges.',
    stock: 32,
  },
  {
    name: 'Montessori Forest Animal Grasp Set',
    brand: 'Little Birch',
    price: 549,
    originalPrice: 699,
    image: '/images/toys/hero-toys.jpg',
    category: 'Wooden Toys',
    tag: 'New',
    specs: 'Ages 12M+ • Organic Beeswax Finish • 6 Wooden Animals',
    description:
      'Hand-sanded hardwood butterfly, bunny, bird, and bear grasping toys sized perfectly for tiny hands developing early grip strength.',
    stock: 40,
  },
  {
    name: 'Natural Hardwood Nursery Cubes (24-Piece)',
    brand: 'Little Birch',
    price: 649,
    image: '/images/toys/wooden-blocks.jpg',
    category: 'Wooden Toys',
    specs: 'Ages 18M+ • Splinter-Free Solid Pine • Cotton Storage Bag',
    description:
      'Unfinished natural grain wooden cubes with gently beveled edges for open-ended tower building, counting, and balancing.',
    stock: 35,
  },
  {
    name: 'Wooden Railway Bridge & Express Pack',
    brand: 'TimberTrack',
    price: 1299,
    originalPrice: 1599,
    image: '/images/toys/wooden-train.jpg',
    category: 'Wooden Toys',
    tag: 'Sale',
    specs: 'Ages 3+ • 18 Track Pieces + Suspension Bridge + Engine',
    description:
      'Complete wooden train starter set with curved rails, bright red suspension bridge, and classic blue steam locomotive.',
    stock: 18,
  },
  {
    name: 'Junior Fleet Wooden Mini Cars (4-Pack)',
    brand: 'ShopMe Toy Co.',
    price: 599,
    image: '/images/toys/toy-cars.jpg',
    category: 'Wooden Toys',
    specs: 'Ages 18M+ • Smooth-Roll Peg Wheels • Zero Plastic',
    description:
      'Four pocket-sized natural wood cars designed for toddlers to push, race, and park on play mats or wooden ramps.',
    stock: 42,
  },
  {
    name: 'Heirloom Wooden Nursery Gift Box',
    brand: 'ShopMe Toy Co.',
    price: 1499,
    originalPrice: 1899,
    image: '/images/toys/hero-toys.jpg',
    category: 'Wooden Toys',
    tag: 'Sale',
    specs: 'Ages 1–4 • Keepsake Box • 10 Natural Wood Play Pieces',
    description:
      'A thoughtful birthday or baby-shower wooden toy bundle featuring handcrafted woodland shapes and stacking blocks.',
    stock: 15,
  },

  // ===================== PLUSH & CUDDLY (6) =====================
  {
    name: 'Cozy Knit Sweater Teddy Bear',
    brand: 'CloudHug Plush',
    price: 799,
    originalPrice: 999,
    image: '/images/toys/plush-teddy.jpg',
    category: 'Plush & Cuddly',
    tag: 'Bestseller',
    specs: 'Ages 0+ • 32cm Tall • Ultra-Soft Hypoallergenic Plush',
    description:
      'A huggable cream teddy bear dressed in a removable Nordic knit sweater—crafted with stitched eyes for safe bedtime snuggles.',
    stock: 36,
  },
  {
    name: 'Nursery Friends Plush Collection (5-Piece)',
    brand: 'CloudHug Plush',
    price: 1899,
    originalPrice: 2399,
    image: '/images/toys/plush-bunny.jpg',
    category: 'Plush & Cuddly',
    tag: 'Bestseller',
    specs: 'Ages 0+ • Bunny, Lamb, Puppies & Bear • Machine Washable',
    description:
      'Five velvety-soft bedtime companions in gentle cream, blush, and warm cocoa tones—ready to brighten any nursery shelf.',
    stock: 16,
  },
  {
    name: 'Blush Cotton Candy Lamb Plush',
    brand: 'CloudHug Plush',
    price: 599,
    originalPrice: 749,
    image: '/images/toys/plush-lamb.jpg',
    category: 'Plush & Cuddly',
    tag: 'Popular',
    specs: 'Ages 0+ • 26cm • Fluffy Sherpa Fleece Coat',
    description:
      'Sweet pastel pink plush lamb with floppy ears and cloud-soft fleece stuffing for comforting naps and stroller rides.',
    stock: 30,
  },
  {
    name: 'Snuggle Border Collie Plush Puppy',
    brand: 'CloudHug Plush',
    price: 649,
    image: '/images/toys/plush-puppy.jpg',
    category: 'Plush & Cuddly',
    tag: 'New',
    specs: 'Ages 1+ • 28cm Lay-Down Pose • Bean-Weighted Paws',
    description:
      'Adorable floppy-eared plush puppy with super-soft fur and weighted paws that love sitting on pillows or reading corners.',
    stock: 27,
  },
  {
    name: 'Honeycomb Classic Cuddle Bear',
    brand: 'ShopMe Toy Co.',
    price: 699,
    originalPrice: 849,
    image: '/images/toys/plush-bear-tan.jpg',
    category: 'Plush & Cuddly',
    tag: 'Sale',
    specs: 'Ages 0+ • 30cm • Embroidered Paws • Recycled Fill',
    description:
      'Warm caramel-brown teddy bear with embroidered foot pads and a gentle smile made to become a lifelong childhood favorite.',
    stock: 25,
  },
  {
    name: 'Sleepy Meadow Floppy-Ear Bunny',
    brand: 'CloudHug Plush',
    price: 579,
    image: '/images/toys/plush-bunny.jpg',
    category: 'Plush & Cuddly',
    specs: 'Ages 0+ • 28cm • Silky Oatmeal Fur • Embroidered Star Foot',
    description:
      'A gentle oatmeal-colored plush bunny with long velvety ears designed for tiny fingers to hold during story time.',
    stock: 34,
  },

  // ===================== BUILDING & BLOCKS (7) =====================
  {
    name: 'Primary Color Geometric Wood Blocks (48-Piece)',
    brand: 'BuildJoy',
    price: 849,
    originalPrice: 1099,
    image: '/images/toys/lego-bricks.jpg',
    category: 'Building & Blocks',
    tag: 'Bestseller',
    specs: 'Ages 2+ • Arches, Cylinders & Cubes • Water-Based Paint',
    description:
      'Vibrant hardwood architectural blocks in red, sky blue, sunshine yellow, and green to spark castles, bridges, and balance play.',
    stock: 31,
  },
  {
    name: 'Turbo Rover STEM Brick Builder Kit',
    brand: 'BuildJoy',
    price: 999,
    originalPrice: 1299,
    image: '/images/toys/lego-bricks-2.jpg',
    category: 'Building & Blocks',
    tag: 'Popular',
    specs: 'Ages 5+ • 185 Interlocking Bricks • Rolling Rubber Tires',
    description:
      'Hands-on STEM construction kit letting young engineers assemble a futuristic space rover with articulated wheels and cockpit.',
    stock: 26,
  },
  {
    name: 'Mega Creative Brick & Clock Time Tub',
    brand: 'BuildJoy',
    price: 1199,
    originalPrice: 1499,
    image: '/images/toys/wood-clock-blocks.jpg',
    category: 'Building & Blocks',
    tag: 'Sale',
    specs: 'Ages 4+ • 300+ Colorful Bricks + Learning Clock',
    description:
      'Over 300 colorful interlocking bricks, gears, and wheels paired with a cheerful yellow learning clock for timed building challenges.',
    stock: 20,
  },
  {
    name: 'Natural Pine Architect Block Set (36-Piece)',
    brand: 'Little Birch',
    price: 729,
    image: '/images/toys/wooden-blocks.jpg',
    category: 'Building & Blocks',
    specs: 'Ages 2+ • Precision-Cut Solid Wood • Non-Toxic',
    description:
      'Smooth natural timber building cubes that encourage spatial reasoning, steady hands, and screen-free afternoon engineering.',
    stock: 29,
  },
  {
    name: 'Rainbow Bridge Hardwood Block Box',
    brand: 'BuildJoy',
    price: 949,
    originalPrice: 1149,
    image: '/images/toys/lego-bricks.jpg',
    category: 'Building & Blocks',
    tag: 'New',
    specs: 'Ages 2+ • 60 Painted Pieces • Reusable Storage Tray',
    description:
      'Extra-large wooden block assortment featuring curved arches and columns so siblings can build entire miniature towns together.',
    stock: 22,
  },
  {
    name: 'Junior Space Shuttle Brick Set',
    brand: 'BuildJoy',
    price: 799,
    image: '/images/toys/lego-bricks-2.jpg',
    category: 'Building & Blocks',
    specs: 'Ages 5+ • 140 Pieces • Illustrated Step-by-Step Guide',
    description:
      'Snap-together spacecraft and launchpad bricks designed to nurture focus, fine motor precision, and imaginative space missions.',
    stock: 24,
  },
  {
    name: 'Freestyle Master Builder 400-Brick Pack',
    brand: 'ShopMe Toy Co.',
    price: 1349,
    originalPrice: 1699,
    image: '/images/toys/wood-clock-blocks.jpg',
    category: 'Building & Blocks',
    tag: 'Sale',
    specs: 'Ages 4+ • Compatible Classic Bricks • 12 Bright Colors',
    description:
      'Everything a budding builder needs—bricks, tiles, axles, and wheels in one generous creative refill pack.',
    stock: 19,
  },

  // ===================== PUZZLES & GAMES (6) =====================
  {
    name: 'Sunset Pastel Gradient 300-Piece Puzzle',
    brand: 'MindSprout',
    price: 549,
    originalPrice: 699,
    image: '/images/toys/pastel-jigsaw.jpg',
    category: 'Puzzles & Games',
    tag: 'Bestseller',
    specs: 'Ages 6+ • Thick Recycled Board • Anti-Glare Matte Finish',
    description:
      'A calming peach-to-sky-blue gradient jigsaw puzzle that builds color recognition, patience, and rewarding family table time.',
    stock: 38,
  },
  {
    name: '3D Strategy Cube Family Board Game',
    brand: 'MindSprout',
    price: 899,
    originalPrice: 1149,
    image: '/images/toys/board-game.jpg',
    category: 'Puzzles & Games',
    tag: 'Popular',
    specs: 'Ages 6+ • 2–4 Players • Dice & Color Pegs Included',
    description:
      'A clever multi-sided 3D cube board game where kids roll, strategize, and race across all six faces to reach the summit first.',
    stock: 23,
  },
  {
    name: 'Chunky Primary Wooden Shape Puzzle',
    brand: 'Little Birch',
    price: 449,
    image: '/images/toys/wood-puzzle.jpg',
    category: 'Puzzles & Games',
    tag: 'New',
    specs: 'Ages 2+ • Extra-Thick Wood Pieces • Hand-Painted',
    description:
      'Easy-to-grip organic wooden puzzle pieces painted in bold primary hues to help toddlers master matching and spatial logic.',
    stock: 41,
  },
  {
    name: 'Rainbow Color-Sort Jigsaw (100-Piece)',
    brand: 'MindSprout',
    price: 399,
    originalPrice: 499,
    image: '/images/toys/pastel-jigsaw.jpg',
    category: 'Puzzles & Games',
    tag: 'Sale',
    specs: 'Ages 4+ • Large Kid-Friendly Pieces • Gift Tube',
    description:
      'Oversized pastel gradient puzzle pieces crafted for younger puzzlers to enjoy quick wins and colorful visual sorting.',
    stock: 33,
  },
  {
    name: 'Junior Logic Cube Travel Edition',
    brand: 'MindSprout',
    price: 649,
    image: '/images/toys/board-game.jpg',
    category: 'Puzzles & Games',
    specs: 'Ages 5+ • Compact Snap-In Pegs • Road-Trip Ready',
    description:
      'Portable puzzle-and-dice game with snap-in pegs so pieces stay put on car rides, flights, and rainy weekend afternoons.',
    stock: 28,
  },
  {
    name: 'Toddler Wooden Mosaic Puzzle Tray',
    brand: 'Little Birch',
    price: 499,
    originalPrice: 599,
    image: '/images/toys/wood-puzzle.jpg',
    category: 'Puzzles & Games',
    specs: 'Ages 2+ • Solid Birch Frame • Rounded Corners',
    description:
      'Interlocking wavy wooden pieces nestled in a sturdy tray that doubles as a creative color-matching board.',
    stock: 30,
  },

  // ===================== PRETEND & MUSIC (6) =====================
  {
    name: 'Rainbow 8-Note Wooden Toy Xylophone',
    brand: 'MelodySprout',
    price: 649,
    originalPrice: 799,
    image: '/images/toys/toy-xylophone.jpg',
    category: 'Pretend & Music',
    tag: 'Bestseller',
    specs: 'Ages 18M+ • Tuned Color Keys • 2 Child-Safe Wood Mallets',
    description:
      'Warm-toned rainbow wooden xylophone with clearly engraved musical notes and lightweight mallets for first songs and rhythm play.',
    stock: 37,
  },
  {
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
    name: 'Storybook Wooden Dollhouse & Peg Family',
    brand: 'Little Birch',
    price: 1599,
    originalPrice: 1999,
    image: '/images/toys/dollhouse.jpg',
    category: 'Pretend & Music',
    tag: 'Sale',
    specs: 'Ages 3+ • Hand-Painted Peg Dolls + Woodland Fox',
    description:
      'Charming illustrated wooden dollhouse parlor complete with hand-painted wooden peg characters and a friendly woodland fox.',
    stock: 14,
  },
  {
    name: 'Sunny Splash Bath Time Rubber Duck',
    brand: 'ShopMe Toy Co.',
    price: 299,
    image: '/images/toys/rubber-duck.jpg',
    category: 'Pretend & Music',
    tag: 'New',
    specs: 'Ages 6M+ • Mold-Free Sealed Base • BPA-Free',
    description:
      'Cheerful tangerine-yellow floating bath duck with a sealed bottom to prevent water buildup and keep splash time squeaky clean.',
    stock: 58,
  },
  {
    name: 'Little Maestro Rhythm Xylophone Gift Set',
    brand: 'MelodySprout',
    price: 799,
    originalPrice: 999,
    image: '/images/toys/toy-xylophone.jpg',
    category: 'Pretend & Music',
    specs: 'Ages 2+ • 12-Bar Xylophone + Illustrated Songbook',
    description:
      'Expanded 12-note wooden xylophone bundled with a color-coded nursery rhyme song card set so kids can play along right away.',
    stock: 25,
  },
  {
    name: 'Woodland Peg Dolls Storytelling Pack',
    brand: 'Little Birch',
    price: 699,
    image: '/images/toys/dollhouse.jpg',
    category: 'Pretend & Music',
    specs: 'Ages 3+ • 4 Hand-Painted Wood Figures • Cotton Pouch',
    description:
      'Heirloom wooden peg dolls and animal companion crafted for open-ended storytelling, puppet theater, and dollhouse adventures.',
    stock: 31,
  },
];

const seedDatabase = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing in Backend/.env');
    }

    await mongoose.connect(process.env.MONGO_URI);

    // Remove all old products & clear stale cart items referencing deleted products
    const deletedProducts = await Product.deleteMany({});
    await Cart.deleteMany({});

    const inserted = await Product.insertMany(products);

    const counts = inserted.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1;
      return acc;
    }, {});

    console.log(`🧹 Removed ${deletedProducts.deletedCount} old products.`);
    console.log(`✅ ${inserted.length} Kids Toys Products seeded successfully!`);
    console.log('📊 Category breakdown:', counts);
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
};

seedDatabase();
