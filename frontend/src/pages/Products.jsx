import { useEffect, useState } from 'react';
import { getProducts } from '../services/api';

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then(data => setProducts(data.products));
  }, []);

  return (
    <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
      {products.map(p => (
        <div key={p._id} className="border p-2 rounded">
          <img src={p.imageUrl} alt={p.title} className="h-40 w-full object-cover" />
          <h3 className="mt-2 font-semibold">{p.title}</h3>
          <p>₹{p.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Products;
