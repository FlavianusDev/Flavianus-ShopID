import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section - Versi Aman */}
      <section className="bg-blue-700 text-white py-28 relative">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/fashion/2000/1200')] bg-cover opacity-20"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Tentang <span className="text-yellow-300">TokoOnline</span>
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-blue-100">
            Fashion berkualitas untuk semua orang dengan harga yang ramah di kantong
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-block bg-blue-100 text-blue-700 px-5 py-2 rounded-full text-sm font-semibold">
              Sejak 2023
            </div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
              Dari Hobi Menjadi Bisnis yang Dicintai
            </h2>
            <div className="space-y-5 text-lg text-gray-600">
              <p>
                TokoOnline didirikan dengan mimpi sederhana: menyediakan pakaian dan aksesoris 
                berkualitas tinggi dengan harga yang terjangkau untuk masyarakat Indonesia.
              </p>
              <p>
                Apa yang dimulai sebagai toko kecil kini telah berkembang menjadi destinasi 
                belanja online yang dipercaya oleh ribuan pelanggan dari seluruh Indonesia.
              </p>
            </div>
          </div>
          
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://picsum.photos/seed/fashionstory/900/600" 
              alt="TokoOnline" 
              className="w-full h-full object-cover" 
            />
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-blue-50 p-8 md:p-10 rounded-3xl">
              <h3 className="text-3xl font-bold mb-6 text-blue-700">Visi Kami</h3>
              <p className="text-lg leading-relaxed text-gray-700">
                Menjadi platform fashion nomor satu di Indonesia yang dikenal dengan 
                kualitas terbaik, inovasi, dan pengalaman belanja yang luar biasa.
              </p>
            </div>

            <div className="bg-gray-50 p-8 md:p-10 rounded-3xl">
              <h3 className="text-3xl font-bold mb-6">Misi Kami</h3>
              <ul className="space-y-4 text-gray-700">
                {[
                  "Menyediakan produk fashion berkualitas premium dengan harga terjangkau",
                  "Memberikan pengalaman belanja online yang mudah, aman, dan menyenangkan",
                  "Selalu mengikuti tren fashion terkini",
                  "Membangun kepercayaan pelanggan yang kuat"
                ].map((misi, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-green-600 text-xl">✓</span>
                    <span>{misi}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Nilai Perusahaan */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-center mb-12">Nilai yang Kami Pegang</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: "🌟", title: "Kualitas", desc: "Setiap produk melalui proses seleksi ketat." },
            { icon: "🤝", title: "Kepercayaan", desc: "Transparan dan selalu menepati janji." },
            { icon: "🚀", title: "Inovasi", desc: "Terus mengikuti tren terkini." }
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow hover:shadow-lg transition-all text-center">
              <div className="text-6xl mb-6">{item.icon}</div>
              <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Statistik */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-blue-400">5000+</div>
              <div className="text-gray-400 mt-2">Produk</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-blue-400">15000+</div>
              <div className="text-gray-400 mt-2">Pelanggan</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-blue-400">98%</div>
              <div className="text-gray-400 mt-2">Kepuasan</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-blue-400">32</div>
              <div className="text-gray-400 mt-2">Kota</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default About;