import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import productRoutes from './routes/product.routes.js';
import filterRoutes from "./routes/filters.js";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/products', productRoutes);
app.use("/api/filters", filterRoutes);


// Health check route (VERY IMPORTANT)
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend is running 🚀' });
});

export default app;
