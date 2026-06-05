// components/ProductCard.jsx
import { useState } from 'react';

const ProductCard = ({ product, onQuickView }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const images = product.images || [product.image];

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group">
      <div className="relative">
        <img 
          src={images[currentImage]} 
          alt={product.name} 
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" 
        />
        
        {images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImage(idx)}
                className={`w-2 h-2 rounded-full transition ${currentImage === idx ? 'bg-white scale-125' : 'bg-white/60'}`}
              />
            ))}
          </div>
        )}

        <button 
          onClick={() => onQuickView(product)}
          className="absolute top-3 right-3 bg-white/90 hover:bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition"
        >
          👁️
        </button>
      </div>

      <div className="p-5">
        <h3 className="font-semibold text-lg mb-1 line-clamp-2">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-3">{product.category}</p>
        
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold text-blue-600">{product.price}</span>
          {product.sizes && (
            <div className="text-xs text-gray-500">Ukuran: {product.sizes.join(', ')}</div>
          )}
        </div>

        <button 
          onClick={() => onQuickView(product)}
          className="mt-4 w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition font-medium"
        >
          Lihat Detail
        </button>
      </div>
    </div>
  );
};

export default ProductCard;