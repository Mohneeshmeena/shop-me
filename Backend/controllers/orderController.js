import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

// 1. Create Order (Checkout)
export const createOrder = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    console.log('Creating order for user:', userId);

    // Get cart items
    let cartItems = await Cart.find({ user: userId });
    
    // Manually populate products (safe method)
    const populatedCart = [];
    for (let item of cartItems) {
      try {
        const prod = await Product.findById(item.product);
        if (prod) {
          populatedCart.push({
            _id: item._id,
            product: prod,
            quantity: item.quantity,
            size: item.size,
            user: item.user
          });
        }
      } catch (e) {
        console.log('Skipping invalid cart item:', item._id);
      }
    }

    console.log('Cart items from DB:', populatedCart.length);

    let products = [];
    let totalAmount = 0;

    // Case 1: Use DB cart if available
    if (populatedCart.length > 0) {
      products = populatedCart.map(i => ({
        product: i.product._id,
        name: i.product.name,
        price: i.product.price,
        quantity: i.quantity,
        image: i.product.image || '',
        size: i.size || 'M'
      }));
      totalAmount = populatedCart.reduce((acc, i) => acc + i.product.price * i.quantity, 0);
    } 
    // Case 2: Fallback - use products from frontend body
    else if (req.body.products && req.body.products.length > 0) {
      console.log('Using products from frontend body');
      products = req.body.products;
      totalAmount = products.reduce((acc, i) => acc + i.price * i.quantity, 0);
    } 
    // Case 3: No cart
    else {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    // Create order
    const order = await Order.create({
      user: userId,
      products,
      totalAmount,
      shippingAddress: req.body.shippingAddress || {
        street: '123 Main Street',
        city: 'Indore',
        pincode: '452001'
      },
      status: 'Pending'
    });

    // Clear cart after order
    await Cart.deleteMany({ user: userId });

    console.log('Order created:', order._id, 'Total:', totalAmount);
    res.status(201).json(order);

  } catch (err) {
    console.error('Order error:', err);
    res.status(500).json({ message: err.message });
  }
};

// 2. Get all orders of logged-in user
export const getMyOrders = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// 3. Get single order by ID (View Details)
export const getOrderById = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const order = await Order.findOne({ _id: req.params.id, user: userId });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 4. Cancel order (change status to Cancelled)
export const cancelOrder = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const order = await Order.findOne({ _id: req.params.id, user: userId });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    
    if (order.status !== 'Pending') {
      return res.status(400).json({ message: `Cannot cancel ${order.status} order` });
    }
    
    order.status = 'Cancelled';
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 5. Delete order (permanent delete)
export const deleteOrder = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const order = await Order.findOne({ _id: req.params.id, user: userId });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: 'Order deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};