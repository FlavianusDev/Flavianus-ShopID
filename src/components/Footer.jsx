const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h4 className="font-bold text-lg mb-4">TokoOnline</h4>
          <p className="text-gray-400">Destinasi terbaik untuk memenuhi kebutuhan gaya hidup dan fashion Anda.</p>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-4">Tautan</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="/" className="hover:text-white">Beranda</a></li>
            <li><a href="/produk" className="hover:text-white">Produk</a></li>
            <li><a href="/tentang-kami" className="hover:text-white">Tentang Kami</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-4">Bantuan</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="/#contact" className="hover:text-white">FAQ</a></li>
            <li><a href="/kontak" className="hover:text-white">Hubungi Kami</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-4">Kontak</h4>
          <p className="text-gray-400 mb-2">Email: support@tokoonline.com</p>
          <p className="text-gray-400 mb-3">Telepon: (021) 1234 5678</p>
          
          {/* WhatsApp */}
          <a 
            href="https://wa.me/6281524677059" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-green-400 hover:text-green-500 transition"
          >
            <span className="text-xl">💬</span>
            <span>WhatsApp: 0815-2467-7059</span>
          </a>
        </div>
      </div>
      
      <div className="text-center text-gray-500 text-sm mt-10">
        © 2026 TokoOnline. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;