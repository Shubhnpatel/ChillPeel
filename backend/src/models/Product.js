import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },   // stickers/posters
  type: { type: String, required: true },       // anime/movies/...
  collection: { type: String },                 // one-piece/naruto/...
  imageUrl: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, default: 0 },
}, { timestamps: true });


export default mongoose.model('Product', productSchema);
