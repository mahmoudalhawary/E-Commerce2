 
import React from 'react';

const Prodect = ({ product }) => {
  const imageUrl = `http://manarabdelhameed-001-site1.qtempurl.com${product.productImage}`;

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 transform hover:-translate-y-2">
      <img
        src={imageUrl}
        alt={product.name}
        className="w-full h-64 object-cover"
        onError={(e) => {
          e.target.src = "https://via.placeholder.com/400x300?text=No+Image";
        }}
      />
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
        
        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold text-purple-600">{product.price} جنيه</span>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            product.stockQuantity > 0 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {product.stockQuantity > 0 ? `${product.stockQuantity} في المخزون` : 'نفد'}
          </span>
        </div>

        <div className="flex justify-between text-xs text-gray-500">
          <span>{product.categoryName}</span>
          <span>{new Date(product.createdAt).toLocaleDateString('ar-EG')}</span>
        </div>
      </div>
    </div>
  );
};

export default Prodect;