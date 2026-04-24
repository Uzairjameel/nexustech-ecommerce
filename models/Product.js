import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name for this product.'],
    maxlength: [60, 'Name cannot be more than 60 characters'],
  },
  description: {
    type: String,
    required: [true, 'Please provide a description.'],
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price.'],
  },
  features: {
    type: [String],
    default: [],
  },
  category: {
    type: String,
    required: [true, 'Please provide a category.'],
  },
  subCategory: {
    type: String,
  },
  image: {
    type: String,
    required: [true, 'Please provide an image URL.'],
  },
}, {
  timestamps: true,
});

delete mongoose.models.Product;
export default mongoose.model('Product', ProductSchema);
