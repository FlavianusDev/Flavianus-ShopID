import { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';
import ProductModal from '../components/ProductModal';

const Home = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    { 
      id: 1, 
      name: 'Kemeja Oxford Premium', 
      price: 'Rp 250.000', 
      category: 'Pakaian Pria',
      image: 'https://picsum.photos/seed/shirt1/600/600',
      images: ['https://picsum.photos/seed/shirt1/600/600', 'https://picsum.photos/seed/shirt2/600/600'],
      sizes: ['S', 'M', 'L', 'XL']
    },
    // ... tambahkan product lain sesuai kebutuhan
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Hero />

      {/* Kategori */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <h2 className="text-3xl font-bold text-center mb-8">Kategori Pilihan</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {['Pakaian Pria', 'Pakaian Wanita', 'Aksesoris'].map((cat, i) => (
            <CategoryCard key={i} category={cat} />
          ))}
        </div>
      </section>

      {/* Produk Terlaris */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16 bg-white">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Produk Terlaris</h2>
          <a href="/produk" className="text-blue-600 hover:underline">Lihat Semua →</a>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map(p => (
            <ProductCard key={p.id} product={p} onQuickView={setSelectedProduct} />
          ))}
        </div>
      </section>

      <Footer />
      <WhatsAppButton />

      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </div>
  );
};

export default Home;