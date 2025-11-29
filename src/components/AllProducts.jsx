 import React, { useState, useEffect } from 'react';
import axios from 'axios';
 import Prodect from './product';

const AllProdects = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(
          'http://manarabdelhameed-001-site1.qtempurl.com/api/Product/allProducts'
        );
        setProducts(res.data);
        setLoading(false);
      } catch (err) {
        setError('فشل تحميل المنتجات');
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-2xl text-purple-600">جاري تحميل المنتجات...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-red-600 text-xl">{error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">
          جميع المنتجات
        </h1>

        {products.length === 0 ? (
          <div className="text-center text-gray-500 text-xl">لا توجد منتجات حاليًا</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <Prodect key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AllProdects;