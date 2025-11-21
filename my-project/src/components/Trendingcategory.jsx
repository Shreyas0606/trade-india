import React, { useRef } from "react";

const categories = [
  {
    id: 1,
    name: "Heaters",
    image: "https://tiimg.tistatic.com/categoryimg/v1/1/Heaters-300.jpg"
  },
  {
    id: 2,
    name: "Blankets",
    image: "https://tiimg.tistatic.com/categoryimg/v1/1/Blankets-1109.jpg"
  },
  {
    id: 3,
    name: "Christmas Decoration Items",
    image: "https://tiimg.tistatic.com/categoryimg/v1/1/Christmas-Decoration-Items-436.jpg"
  },
  {
    id: 4,
    name: "Material Handling Equipment",
    image: "https://tiimg.tistatic.com/categoryimg/v1/1/Material-Handling-Equipment-524.jpg"
  },
  {
    id: 5,
    name: "Agricultural Machines",
    image: "https://tiimg.tistatic.com/categoryimg/v1/1/Agricultural-Machines-Tools-11.jpg"
  },
  {
    id: 6,
    name: "Agricultural Machines",
    image: "https://tiimg.tistatic.com/categoryimg/v1/1/Agricultural-Machines-Tools-11.jpg"
  },
  {
    id: 7,
    name: "Agricultural Machines",
    image: "https://tiimg.tistatic.com/categoryimg/v1/1/Agricultural-Machines-Tools-11.jpg"
  },
  {
    id: 8,
    name: "Agricultural Machines",
    image: "https://tiimg.tistatic.com/categoryimg/v1/1/Agricultural-Machines-Tools-11.jpg"
  }
];

const Trendingcategory = () => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="w-full px-6 py-8 bg-gradient-to-r from-white to-blue-50 rounded-xl shadow-sm">
      
      {/* Section Title */}
      <h2 className="text-3xl font-bold mb-6 text-gray-800 flex items-center gap-2">
        🔥 Trending Categories
      </h2>

      <div className="relative">
        
        {/* Left Button */}
        <button
          onClick={scrollLeft}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10
            bg-white/70 backdrop-blur-md shadow-lg w-11 h-11 
            flex items-center justify-center rounded-full hover:scale-110 
            transition cursor-pointer"
        >
          ‹
        </button>

        {/* Slider */}
        <div
          ref={scrollRef}
          className="flex space-x-6 overflow-x-auto scroll-smooth scrollbar-hide px-12 py-2"
        >
          {categories.map((item) => (
            <div
              key={item.id}
              className="min-w-[220px] bg-white rounded-xl shadow-md border 
              hover:shadow-xl hover:-translate-y-2 transition-all duration-300 
              cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-40 object-contain p-4 rounded-t-xl"
              />
              <p className="text-center font-semibold text-gray-800 py-3 text-lg">
                {item.name}
              </p>
            </div>
          ))}
        </div>

        {/* Right Button */}
        <button
          onClick={scrollRight}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10
            bg-white/70 backdrop-blur-md shadow-lg w-11 h-11 
            flex items-center justify-center rounded-full hover:scale-110 
            transition cursor-pointer"
        >
          ›
        </button>

      </div>
    </div>
  );
};

export default Trendingcategory;
