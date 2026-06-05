const Hero = () => {
  return (
    <section className="bg-blue-600 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">Koleksi Terbaru 2026</h1>
        <p className="text-lg md:text-xl mb-8 text-blue-100">
          Temukan gaya terbaikmu dengan penawaran spesial hari ini.
        </p>
        <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-100 transition duration-300">
          Belanja Sekarang
        </button>
      </div>
    </section>
  );
};

export default Hero;