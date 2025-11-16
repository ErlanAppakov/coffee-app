import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  title: String,
  buttons: [String],
  products: {
    type: mongoose.Schema.Types.Mixed,
    default: {},
  },
}, { _id: false });

const productSchema = new mongoose.Schema({
  tea: categorySchema,
  coffee: categorySchema,
  healthy: categorySchema,
  vending: categorySchema,
}, {
  timestamps: true,
});

export default mongoose.model('Product', productSchema);

