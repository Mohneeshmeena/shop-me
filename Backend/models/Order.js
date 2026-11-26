import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  products: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      name: String,
      price: Number,
      quantity: Number,
      size: String,
      image: String
    }
  ],
  totalAmount: { type: Number, required: true },
  shippingAddress: { street: String, city: String, pincode: String },
  status: { type: String, default: 'Pending', enum: ['Pending', 'Shipped', 'Delivered', 'Cancelled'] }
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);