import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import WhatsAppButton from '../components/WhatsAppButton';

const Products = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const allProducts = [
    { id: 1, name: 'Kemeja Oxford Premium', price: 'Rp 250.000', category: 'Pakaian Pria', image: 'https://picsum.photos/seed/shirt1/400/300' },
    { id: 2, name: 'Blouse Wanita Casual', price: 'Rp 180.000', category: 'Pakaian Wanita', image: 'https://picsum.photos/seed/blouse/400/300' },
    { id: 3, name: 'Jam Tangan Minimalis', price: 'Rp 450.000', category: 'Aksesoris', image: 'https://picsum.photos/seed/watch/400/300' },
    { id: 4, name: 'Celana Jeans Slim', price: 'Rp 320.000', category: 'Pakaian Pria', image: 'https://picsum.photos/seed/jeans/400/300' },
    { id: 5, name: 'Dress Midi Floral', price: 'Rp 275.000', category: 'Pakaian Wanita', image: 'https://picsum.photos/seed/dress/400/300' },
    { id: 6, name: 'Topi Baseball', price: 'Rp 120.000', category: 'Aksesoris', image: 'https://picsum.photos/seed/cap/400/300' },
    { id: 7, name: 'Hoodie Oversize', price: 'Rp 399.000', category: 'Pakaian Pria', image: 'https://picsum.photos/seed/hoodie/400/300' },
    { id: 8, name: 'Tas Tote Bag', price: 'Rp 150.000', category: 'Aksesoris', image: 'https://picsum.photos/seed/bag/400/300' },
  ];

  const categories = ['Semua', 'Pakaian Pria', 'Pakaian Wanita', 'Aksesoris'];

  const filteredProducts = allProducts.filter(product => {
    const matchSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = selectedCategory === 'Semua' || product.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Semua Produk</h1>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Cari produk... (contoh: kemeja)"
              className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className="px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} onClick={() => setSelectedProduct(product)} className="cursor-pointer">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="text-center text-gray-500 py-20 text-xl">Produk tidak ditemukan 😢</p>
        )}
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Products;