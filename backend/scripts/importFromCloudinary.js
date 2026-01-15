import 'dotenv/config';

import connectDB from '../src/config/db.js';
import cloudinary from '../src/config/cloudinary.js';
import Product from '../src/models/Product.js';

// Usage:
// node scripts/importFromCloudinary.js "<ASSET_FOLDER>" <category> <type> <collection> [price] [stock]
//
// Example:
// node scripts/importFromCloudinary.js "Stickers/Anime/One Punch Man" stickers anime one-punch-man 99 999

const args = process.argv.slice(2);

const ASSET_FOLDER = args[0];          // Cloudinary asset folder
const CATEGORY = args[1] || 'stickers';
const TYPE = args[2] || 'anime';
const COLLECTION = args[3] || null;

const DEFAULT_PRICE = Number(args[4] ?? 99);
const DEFAULT_STOCK = Number(args[5] ?? 999);

if (!ASSET_FOLDER) {
  console.error(
    '❌ Missing ASSET_FOLDER.\n' +
    '✅ Example:\n' +
    'node scripts/importFromCloudinary.js "Stickers/Anime/One Punch Man" stickers anime one-punch-man 99 999'
  );
  process.exit(1);
}

function titleFromPublicId(publicId) {
  const fileName = publicId.split('/').pop();
  return fileName
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

async function fetchAllFromAssetFolder(assetFolder) {
  const results = [];
  let nextCursor = null;

  do {
    const res = await cloudinary.search
      .expression(`asset_folder="${assetFolder}"`)
      .sort_by('created_at', 'desc')
      .max_results(500)
      .next_cursor(nextCursor)
      .execute();

    results.push(...res.resources);
    nextCursor = res.next_cursor;
  } while (nextCursor);

  return results;
}

async function run() {
  try {
    await connectDB();

    console.log(`Fetching Cloudinary images from asset folder: ${ASSET_FOLDER}`);
    const assets = await fetchAllFromAssetFolder(ASSET_FOLDER);

    if (!assets.length) {
      console.log('No images found. Check the Cloudinary asset folder string exactly.');
      process.exit(0);
    }

    console.log(`Found ${assets.length} images. Preparing products...`);

    const docs = assets.map((a) => ({
      title: titleFromPublicId(a.public_id),
      category: CATEGORY,
      type: TYPE,
      ...(COLLECTION ? { collection: COLLECTION } : {}),
      imageUrl: a.secure_url,
      price: DEFAULT_PRICE,
      stock: DEFAULT_STOCK,
    }));

    // Avoid duplicates by imageUrl
    const existing = await Product.find(
      { imageUrl: { $in: docs.map((d) => d.imageUrl) } },
      { imageUrl: 1 }
    );

    const existingSet = new Set(existing.map((e) => e.imageUrl));
    const newDocs = docs.filter((d) => !existingSet.has(d.imageUrl));

    if (!newDocs.length) {
      console.log('All products already exist (no new URLs to insert). ✅');
      process.exit(0);
    }

    await Product.insertMany(newDocs);
    console.log(`Inserted ${newDocs.length} new products ✅`);

    process.exit(0);
  } catch (err) {
    console.error('Import error:', err);
    process.exit(1);
  }
}

run();
