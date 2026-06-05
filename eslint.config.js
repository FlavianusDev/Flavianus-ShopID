import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';

const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  // Lazy initial state (cara paling bersih)
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('flavianus_products');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    category: '',
    image: '',
    description: ''
  });

  const ADMIN_CREDENTIALS = {
    username: "flavianus",
    password: "shopid2026"
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      setIsLoggedIn(true);
    } else {
      alert("Username atau password salah!");
    }
  };

  const addProduct = () => {
    if (!newProduct.name || !newProduct.price) {
      alert("Nama dan harga wajib diisi!");
      return;
    }
    if (newProduct.description && newProduct.description.length < 50) {
      alert("Deskripsi minimal 50 karakter!");
      return;
    }

    const product = {
      id: Date.now(),
      name: newProduct.name.trim(),
      price: `Rp ${parseInt(newProduct.price).toLocaleString('id-ID')}`,
      category: newProduct.category.trim() || "Lainnya",
      image: newProduct.image || "https://picsum.photos/seed/product/400/300",
      description: newProduct.description || "Tidak ada deskripsi"
    };

    const updated = [...products, product];
    setProducts(updated);
    localStorage.setItem('flavianus_products', JSON.stringify(updated));

    setNewProduct({ name: '', price: '', category: '', image: '', description: '' });
    alert("✅ Produk berhasil ditambahkan!");
  };

  const deleteProduct = (id) => {
    if (!window.confirm("Yakin ingin menghapus produk ini?")) return;
    
    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
    localStorage.setItem('flavianus_products', JSON.stringify(updated));
  };

  // ==================== LOGIN PAGE ====================
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-blue-900 flex items-center justify-center p-4">
        <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md">
          <h1 className="text-3xl font-bold text-center mb-8">Admin Flavianus ShopID</h1>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block mb-2 font-medium">Username</label>
              <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full px-5 py-4 border rounded-2xl" placeholder="flavianus" required />
            </div>
            <div>
              <label className="block mb-2 font-medium">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-5 py-4 border rounded-2xl" required />
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-2xl">
              Masuk ke Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ==================== DASHBOARD ====================
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-bold">Dashboard Admin</h1>
          <button onClick={() => setIsLoggedIn(false)} className="bg-red-500 text-white px-6 py-3 rounded-xl hover:bg-red-600">
            Logout
          </button>
        </div>

        {/* Statistik */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-8 rounded-3xl shadow text-center">
            <div className="text-5xl mb-4">📦</div>
            <h3 className="text-4xl font-bold">{products.length}</h3>
            <p className="text-gray-500">Total Produk</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow text-center">
            <div className="text-5xl mb-4">💰</div>
            <h3 className="text-4xl font-bold">
              Rp {products.reduce((sum, p) => sum + (parseInt(p.price?.replace(/[^0-9]/g,'')) || 0), 0).toLocaleString('id-ID')}
            </h3>
            <p className="text-gray-500">Estimasi Nilai Stok</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow text-center">
            <div className="text-5xl mb-4">📈</div>
            <h3 className="text-4xl font-bold">{products.length * 4}</h3>
            <p className="text-gray-500">Pesanan Bulan Ini</p>
          </div>
        </div>

        {/* Form Tambah Produk */}
        <div className="bg-white p-8 rounded-3xl shadow mb-10">
          <h2 className="text-2xl font-bold mb-6">Tambah Produk Baru</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input placeholder="Nama Produk" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="border p-4 rounded-2xl" />
            <input placeholder="Harga (contoh: 250000)" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} className="border p-4 rounded-2xl" />
            <input placeholder="Kategori" value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value})} className="border p-4 rounded-2xl" />
            <input placeholder="URL Gambar / PNG (opsional)" value={newProduct.image} onChange={e => setNewProduct({...newProduct, image: e.target.value})} className="border p-4 rounded-2xl" />
            <textarea 
              placeholder="Deskripsi produk (minimal 50 karakter)" 
              value={newProduct.description} 
              onChange={e => setNewProduct({...newProduct, description: e.target.value})}
              className="border p-4 rounded-2xl md:col-span-2 h-24"
            />
            <button onClick={addProduct} className="bg-blue-600 text-white py-4 rounded-2xl hover:bg-blue-700 font-semibold md:col-span-2">
              Tambah Produk
            </button>
          </div>
        </div>

        {/* Daftar Produk */}
        <div className="bg-white rounded-3xl shadow overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold">Daftar Produk ({products.length})</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-4 text-left">Gambar</th>
                  <th className="p-4 text-left">Nama</th>
                  <th className="p-4 text-left">Harga</th>
                  <th className="p-4 text-left">Kategori</th>
                  <th className="p-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {products.map(product => (
                  <tr key={product.id} className="border-t hover:bg-gray-50">
                    <td className="p-4">
                      <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded-lg" />
                    </td>
                    <td className="p-4">{product.name}</td>
                    <td className="p-4 font-semibold">{product.price}</td>
                    <td className="p-4">{product.category}</td>
                    <td className="p-4 text-center">
                      <button onClick={() => deleteProduct(product.id)} className="text-red-600 hover:underline">Hapus</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;