import React, { useRef } from "react";

const categories = [
  {
    id: 1,
    name: "Heaters",
    image:
      "https://www.tradeindia.com/wp-content/uploads/2025/06/cropped-Indoor-Flowering-Plants-for-a-Beautiful-Home-Garden.webp"
  },
  {
    id: 2,
    name: "Blankets",
    image:
      "https://www.tradeindia.com/wp-content/uploads/2025/06/cropped-7-Aloe-Vera-Health-Benefits-for-Skin-Body-Immunity.webp"
  },
  {
    id: 3,
    name: "Christmas Decoration Items",
    image:
      "https://www.tradeindia.com/wp-content/uploads/2025/06/cropped-7-Quick-Rainy-Day-Snacks-to-Satisfy-Your-Craving.webp"
  },
  {
    id: 4,
    name: "Material Handling Equipment",
    image:
      "https://www.tradeindia.com/wp-content/uploads/2025/06/cropped-Beautiful-Earrings-to-Match-Every-Outfit-and-Mood.webp"
  },
  {
    id: 5,
    name: "Agricultural Machines",
    image:
      "https://www.tradeindia.com/wp-content/uploads/2025/06/cropped-Say-Hello-To-Glowing-Skin-With-These-7-Simple-Tricks.webp"
  }
];

const Webstories = () => {
  const scrollRef = useRef(null);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="w-full px-4 py-3">
      <h2 className="text-3xl font-bold mb-4 text-gray-800 tracking-wide">
        Web Stories
      </h2>

      <div className="relative">

        {/* Left Button */}
        <button
          onClick={scrollLeft}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white/80 backdrop-blur-md shadow-xl 
                     w-12 h-12 flex items-center justify-center rounded-full border border-gray-200
                     hover:bg-white hover:scale-110 transition"
        >
          <span className="text-2xl text-gray-700">‹</span>
        </button>

        {/* Scroll Section */}
        <div
          ref={scrollRef}
          className="flex space-x-6 overflow-x-auto scroll-smooth px-16 pb-3 scrollbar-hide"
        >
          {categories.map((item) => (
            <div
              key={item.id}
              className="min-w-[250px] h-[360px] rounded-2xl shadow-xl border overflow-hidden
                         bg-cover bg-center bg-no-repeat relative group transform 
                         hover:scale-[1.03] hover:shadow-2xl transition-all duration-300"
              style={{ backgroundImage: `url(${item.image})` }}
            >

              {/* Gradient + Blur Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent 
                              group-hover:bg-black/50 transition duration-300"></div>

              {/* Bottom Title */}
              <div className="absolute bottom-0 w-full backdrop-blur-md bg-white/20 p-4 text-white text-center">
                <p className="text-lg font-semibold">{item.name}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Button */}
        <button
          onClick={scrollRight}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white/80 backdrop-blur-md shadow-xl 
                     w-12 h-12 flex items-center justify-center rounded-full border border-gray-200
                     hover:bg-white hover:scale-110 transition"
        >
          <span className="text-2xl text-gray-700">›</span>
        </button>
      </div>
    </div>
  );
};

export default Webstories;
