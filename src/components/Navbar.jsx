// components/Navbar.jsx
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

const Navbar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          <Link to="/" className="font-bold text-2xl text-blue-600">
            Flavianus ShopID
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 font-medium">
            <Link to="/" className={`hover:text-blue-600 transition ${location.pathname === '/' ? 'text-blue-600 font-semibold' : 'text-gray-500'}`}>Beranda</Link>
            <Link to="/produk" className={`hover:text-blue-600 transition ${location.pathname === '/produk' ? 'text-blue-600 font-semibold' : 'text-gray-500'}`}>Produk</Link>
            <Link to="/tentang-kami" className={`hover:text-blue-600 transition ${location.pathname === '/tentang-kami' ? 'text-blue-600 font-semibold' : 'text-gray-500'}`}>Tentang Kami</Link>
            <Link to="/kontak" className={`hover:text-blue-600 transition ${location.pathname === '/kontak' ? 'text-blue-600 font-semibold' : 'text-gray-500'}`}>Kontak</Link>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <Link to="/produk" className="p-2 text-gray-600 hover:text-blue-600 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 01-14 0 7 7 0 0114 0z" />
              </svg>
            </Link>
            
            <button className="p-2 text-gray-600 hover:text-blue-600 transition relative">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
            </button>

            {/* Mobile Hamburger */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6h12v12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4 px-4">
              <Link to="/" onClick={() => setIsMenuOpen(false)}>Beranda</Link>
              <Link to="/produk" onClick={() => setIsMenuOpen(false)}>Produk</Link>
              <Link to="/tentang-kami" onClick={() => setIsMenuOpen(false)}>Tentang Kami</Link>
              <Link to="/kontak" onClick={() => setIsMenuOpen(false)}>Kontak</Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;