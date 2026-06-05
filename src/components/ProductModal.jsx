const ProductModal = ({ product, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4">
      <div className="bg-white max-w-2xl w-full rounded-2xl overflow-hidden">
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white text-gray-700 w-10 h-10 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 z-10"
          >
            ✕
          </button>
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-96 object-cover" 
          />
        </div>

        <div className="p-8">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-3xl font-bold">{product.name}</h2>
            <span className="text-3xl font-bold text-blue-600">{product.price}</span>
          </div>

          <p className="text-gray-600 mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Produk berkualitas premium dengan bahan terbaik.
          </p>

          <div className="flex gap-4">
            <button className="flex-1 bg-gray-200 text-gray-800 py-4 rounded-xl font-semibold hover:bg-gray-300 transition">
              Tambah ke Wishlist
            </button>
            <button className="flex-1 bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition">
              Tambah ke Keranjang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;