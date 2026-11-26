import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    brand: { type: String, default: 'ShopMe Toy Co.', trim: true },
    price: { type: Number, required: true },
    originalPrice: { type: Number },
    image: { type: String, default: '/images/toys/toy-cars.jpg' },
    category: { type: String, required: true, index: true },
    description: { type: String, default: '' },
    specs: { type: String, default: '' },
    tag: { type: String, default: '' },
    stock: { type: Number, default: 25 },
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
