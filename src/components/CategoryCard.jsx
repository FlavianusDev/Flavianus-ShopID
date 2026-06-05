const CategoryCard = ({ category }) => {
  return (
    <div className="relative h-64 rounded-lg overflow-hidden shadow-md group cursor-pointer">
      <img 
        src={`https://picsum.photos/seed/${category}/600/400`} 
        alt={category} 
        className="w-full h-full object-cover group-hover:scale-105 transition duration-300" 
      />
      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
        <span className="text-white text-2xl font-bold">{category}</span>
      </div>
    </div>
  );
};

export default CategoryCard;