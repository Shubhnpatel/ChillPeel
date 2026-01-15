import dotenv from 'dotenv';
dotenv.config();

import connectDB from '../src/config/db.js';
import Product from '../src/models/Product.js';

const demoProducts = [
  // Stickers - Anime
  {
    title: 'Anime Sticker Pack A',
    category: 'stickers',
    type: 'anime',
    imageUrl: 'https://res.cloudinary.com/demo/image/upload/w_600/sample.jpg',
    price: 99,
    stock: 200,
  },
  {
    title: 'Anime Sticker Pack B',
    category: 'stickers',
    type: 'anime',
    imageUrl: 'https://res.cloudinary.com/demo/image/upload/w_600/balloons.jpg',
    price: 129,
    stock: 150,
  },

  // Stickers - Quotes
  {
    title: 'Motivation Sticker',
    category: 'stickers',
    type: 'quotes',
    imageUrl: 'https://res.cloudinary.com/demo/image/upload/w_600/surf.jpg',
    price: 79,
    stock: 300,
  },
  {
    title: 'Minimal Quote Sticker',
    category: 'stickers',
    type: 'quotes',
    imageUrl: 'https://res.cloudinary.com/demo/image/upload/w_600/bike.jpg',
    price: 59,
    stock: 500,
  },

  // Posters - Movies
  {
    title: 'Movie Poster Classic',
    category: 'posters',
    type: 'movies',
    imageUrl: 'https://res.cloudinary.com/demo/image/upload/w_800/coffee.jpg',
    price: 299,
    stock: 50,
  },
  {
    title: 'Movie Poster Vintage',
    category: 'posters',
    type: 'movies',
    imageUrl: 'https://res.cloudinary.com/demo/image/upload/w_800/couple.jpg',
    price: 349,
    stock: 35,
  },

  // Posters - Sports
  {
    title: 'Sports Poster Legend',
    category: 'posters',
    type: 'sports',
    imageUrl: 'https://res.cloudinary.com/demo/image/upload/w_800/kite.jpg',
    price: 399,
    stock: 25,
  },
  {
    title: 'Sports Poster Action',
    category: 'posters',
    type: 'sports',
    imageUrl: 'https://res.cloudinary.com/demo/image/upload/w_800/skateboard.jpg',
    price: 449,
    stock: 15,
  },

  // Extra variety
  {
    title: 'Aesthetic Sticker',
    category: 'stickers',
    type: 'aesthetic',
    imageUrl: 'https://res.cloudinary.com/demo/image/upload/w_600/mountain.jpg',
    price: 89,
    stock: 220,
  },
  {
    title: 'Aesthetic Poster',
    category: 'posters',
    type: 'aesthetic',
    imageUrl: 'https://res.cloudinary.com/demo/image/upload/w_800/sunset.jpg',
    price: 499,
    stock: 10,
  },
];

async function seed() {
  try {
    await connectDB();

    // Clean existing products (safe for dev)
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert demo products
    const inserted = await Product.insertMany(demoProducts);
    console.log(`Inserted ${inserted.length} products ✅`);

    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
