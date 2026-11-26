import Product from '../models/Product.js';

// GET /api/products - Get all products with search, category, sale & sort filters
export const getProducts = async (req, res) => {
  try {
    const { search, category, sort, sale, page = 1, limit = 12 } = req.query;

    const query = {};

    if (search && search.trim()) {
      const safeSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      query.$or = [
        { name: { $regex: safeSearch, $options: 'i' } },
        { brand: { $regex: safeSearch, $options: 'i' } },
        { category: { $regex: safeSearch, $options: 'i' } },
        { description: { $regex: safeSearch, $options: 'i' } },
      ];
    }

    if (category && category.toLowerCase() !== 'all') {
      if (category.toLowerCase() === 'sale') {
        query.$expr = { $gt: ['$originalPrice', '$price'] };
      } else {
        const safeCat = category.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        query.category = { $regex: `^${safeCat}$`, $options: 'i' };
      }
    }

    if (sale === 'true') {
      query.$expr = { $gt: ['$originalPrice', '$price'] };
    }

    let sortOption = { createdAt: 1 };
    if (sort === 'price-low') sortOption = { price: 1 };
    else if (sort === 'price-high') sortOption = { price: -1 };
    else if (sort === 'newest') sortOption = { createdAt: -1 };
    else if (sort === 'popular') sortOption = { stock: 1 };

    const safePage = Math.max(1, Number(page) || 1);
    const safeLimit = Math.min(60, Math.max(1, Number(limit) || 12));

    const [products, total] = await Promise.all([
      Product.find(query)
        .sort(sortOption)
        .limit(safeLimit)
        .skip((safePage - 1) * safeLimit)
        .lean(),
      Product.countDocuments(query),
    ]);

    res.json({
      products,
      totalPages: Math.max(1, Math.ceil(total / safeLimit)),
      currentPage: safePage,
      total,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/products/:id - Single product
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).lean();
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/products - Create product
export const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
