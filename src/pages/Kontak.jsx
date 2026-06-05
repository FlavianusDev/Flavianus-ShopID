import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

const Kontak = () => {
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    subject: '',
    pesan: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    // Reset form
    setFormData({ nama: '', email: '', subject: '', pesan: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Kontak */}
      <section className="bg-blue-700 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Hubungi Kami</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Punya pertanyaan? Kami siap membantu Anda kapan saja.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Informasi Kontak */}
          <div className="space-y-10">
            <div>
              <h2 className="text-3xl font-bold mb-8">Informasi Kontak</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-2xl">📍</div>
                  <div>
                    <h4 className="font-semibold text-lg">Alamat</h4>
                    <p className="text-gray-600">Jl. Sudirman No. 123, Jakarta Pusat, DKI Jakarta 10220</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-2xl">📞</div>
                  <div>
                    <h4 className="font-semibold text-lg">Telepon</h4>
                    <p className="text-gray-600">(021) 1234 5678</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-2xl">💬</div>
                  <div>
                    <h4 className="font-semibold text-lg">WhatsApp</h4>
                    <a 
                      href="https://wa.me/6281524677059" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-green-600 hover:text-green-700 font-medium text-lg"
                    >
                      0815-2467-7059
                    </a>
                    <p className="text-sm text-gray-500">Balas dalam waktu kurang dari 5 menit</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-2xl">✉️</div>
                  <div>
                    <h4 className="font-semibold text-lg">Email</h4>
                    <p className="text-gray-600">support@tokoonline.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Jam Operasional */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Jam Operasional</h3>
              <div className="bg-white p-6 rounded-3xl shadow">
                <p className="text-gray-700">Senin - Minggu: <span className="font-medium">08:00 - 21:00 WIB</span></p>
              </div>
            </div>
          </div>

          {/* Form Kontak */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl">
            <h2 className="text-3xl font-bold mb-8">Kirim Pesan</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label>
                <input
                  type="text"
                  name="nama"
                  value={formData.nama}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500"
                  placeholder="Masukkan nama Anda"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500"
                  placeholder="email@anda.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subjek</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:outline-none focus:border-blue-500"
                  placeholder="Pertanyaan tentang produk"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Pesan</label>
                <textarea
                  name="pesan"
                  value={formData.pesan}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-5 py-4 border border-gray-300 rounded-3xl focus:outline-none focus:border-blue-500 resize-y"
                  placeholder="Tulis pesan Anda di sini..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-5 rounded-2xl transition duration-300 text-lg"
              >
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Kontak;