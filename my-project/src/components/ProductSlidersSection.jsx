// client/src/components/ProductSlidersSection.jsx
import React, { useRef } from 'react';
import { BsChevronLeft, BsChevronRight } from 'react-icons/bs'; // For navigation arrows
import { FiSend } from 'react-icons/fi'; // For send inquiry icon

// NOTE: Ensure react-icons is installed: npm install react-icons

// --- Reusable Product Card Component ---
// This card is tailored for the new layout (image, title, details, button)
const ProductCard = ({ imageUrl, title, details1, details2 }) => {
  return (
    // flex-none: prevents shrinking
    // w-[calc(50%-0.5rem)]: makes two cards (plus gap) fit perfectly in the viewport width
    <div className="flex-none w-[calc(50%-0.5rem)] bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex flex-col transition-all duration-300 hover:shadow-md">
      
      {/* Product Image */}
      <div className="h-32 bg-gray-100 flex items-center justify-center p-3 border-b">
        <img 
          src={imageUrl} 
          alt={title} 
          className="max-h-full max-w-full object-contain" 
          onError={(e) => { e.target.onerror = null; e.target.src="https://via.placeholder.com/150/E0E0E0/616161?text=No+Image"; }} // Fallback image
        />
      </div>

      {/* Product Details */}
      <div className="p-3 flex-grow">
        <h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-1">{title}</h3>
        <p className="text-xs text-gray-600 mb-0.5">{details1}</p>
        <p className="text-xs text-gray-600">{details2}</p>
      </div>

      {/* Send Inquiry Button */}
      <div className="p-3 border-t bg-gray-50">
        <button className="w-full bg-blue-600 text-white text-sm font-medium py-2 px-3 rounded flex items-center justify-center hover:bg-blue-700 transition duration-200">
          Send Inquiry <FiSend className="ml-2 text-base" />
        </button>
      </div>
    </div>
  );
};


// --- Main Product Sliders Section Component ---
const ProductSlidersSection = () => {
  // Data for the "New Arrivals" slider
  const newArrivalsData = [
    {
      id: 1,
      title: "Ajrak Jaipuri Cotton Printed Bedsheet...",
      imageUrl: "https://cpimg.tistatic.com/11484468/b/4/Ajrak-Jaipuri-Cotton-Printed-Bedsheet..webp",
      details1: "480 INR (Approx.)",
      details2: "MOQ - 100 Piece/Pieces",
    },
    {
      id: 2,
      title: "Barley Grass Extract",
      imageUrl: "https://cpimg.tistatic.com/11540311/b/4/Barley-Grass-Extract..webp",
      details1: "MOQ - 100 Kilograms/Kilograms",
      details2: "", // No second detail
    },
    {
      id: 3,
      title: "GK30 SS Fabricator Machine", // Example product
      imageUrl: "https://cpimg.tistatic.com/11562031/b/4/GK30-SS-Furunkang..webp",
      details1: "15,000 INR (Approx.)",
      details2: "MOQ - 1 Unit",
    },
    {
      id: 4,
      title: "Fancy Ceramic Mugs", // Example product
      imageUrl: "https://cpimg.tistatic.com/11547688/b/4/JJ-Jonex-Black-Peach-Cricket-Kit-Bags..webp",
      details1: "50 INR/Piece",
      details2: "MOQ - 200 Pieces",
    },
    {
      id: 5,
      title: "Organic Turmeric Powder", // Example product
      imageUrl: "https://cpimg.tistatic.com/11545618/b/4/Wall-Lock-Clock..jpg",
      details1: "200 INR/Kg",
      details2: "MOQ - 50 Kg",
    },
  ];

  // Data for the "TradeIndia Trusted" slider
  const trustedData = [
    {
      id: 1,
      title: "Bihar Desi Ajwain Seeds",
      imageUrl: "https://cpimg.tistatic.com/11442116/b/4/Bihar-Desi-Ajwain-Seeds.webp",
      details1: "207 INR (Approx.)",
      details2: "MOQ - 200",
    },
    {
      id: 2,
      title: "Punch Adaptor",
      imageUrl: "https://cpimg.tistatic.com/11540783/b/4/Punch-Adaptor..jpg",
      details1: "MOQ - 1 Piece/Pieces",
      details2: "",
    },
    {
      id: 3,
      title: "Orthodox Leaf Tea", // Example product
      imageUrl: "https://cpimg.tistatic.com/11488473/b/4/Orthodox-Leaf-Tea..jpg", // Reusing image for example
      details1: "100 INR (Approx.)",
      details2: "MOQ - 50 Kg",
    },
    {
      id: 4,
      title: "Industrial Conveyor Belt", // Example product
      imageUrl: "https://cpimg.tistatic.com/11542057/b/4/Lunch-Box-with-bag..jpg",
      details1: "5000 INR/Meter",
      details2: "MOQ - 10 Meter",
    },
    {
      id: 5,
      title: "Stainless Steel Pipes", // Example product
      imageUrl: "https://cpimg.tistatic.com/11465895/b/4/Bamboo-Razor..jpg",
      details1: "800 INR/Meter",
      details2: "MOQ - 20 Meter",
    },
  ];

  // Refs for scrolling each slider independently
  const slider1Ref = useRef(null);
  const slider2Ref = useRef(null);

  // Scroll function
  const scroll = (sliderRef, direction) => {
    if (sliderRef.current) {
      // Calculate scroll amount: card width (200px) + gap (16px) = 216px
      const scrollAmount = 216; 
      if (direction === 'left') {
        sliderRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="w-full p-4 bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* ============ SLIDER 1: New Arrivals ============ */}
        <div className="bg-white p-5 rounded-xl shadow-sm relative">
          <h2 className="text-xl font-bold mb-2 text-gray-800">New Arrivals</h2>
          <p className="text-sm text-gray-600 mb-4">Buy from an exciting collection of our newly added products</p>

          <div className="relative"> {/* This relative makes child absolute positions relative to here */}
            <div 
              ref={slider1Ref}
              className="flex gap-4 overflow-x-scroll scrollbar-hide py-2" // Changed to overflow-x-scroll
            >
              {newArrivalsData.map((item) => (
                <ProductCard 
                  key={item.id} 
                  imageUrl={item.imageUrl} 
                  title={item.title} 
                  details1={item.details1} 
                  details2={item.details2} 
                />
              ))}
            </div>

            {/* Navigation Arrows for Slider 1 */}
            <button 
              onClick={() => scroll(slider1Ref, 'left')} 
              className="absolute top-1/2 -translate-y-1/2 left-0 -ml-4 z-10 p-2 rounded-full bg-white shadow-md hover:bg-gray-100 focus:outline-none"
            >
              <BsChevronLeft className="text-xl text-gray-700" />
            </button>
            <button 
              onClick={() => scroll(slider1Ref, 'right')} 
              className="absolute top-1/2 -translate-y-1/2 right-0 -mr-4 z-10 p-2 rounded-full bg-white shadow-md hover:bg-gray-100 focus:outline-none"
            >
              <BsChevronRight className="text-xl text-gray-700" />
            </button>
          </div>
        </div>

        {/* ============ SLIDER 2: TradeIndia Trusted ============ */}
        <div className="bg-white p-5 rounded-xl shadow-sm relative">
          <h2 className="text-xl font-bold mb-2 text-gray-800">TradeIndia Trusted</h2>
          <p className="text-sm text-gray-600 mb-4">Buy products from over 4.5 million verified and trusted TradeIndia sellers</p>

          <div className="relative"> {/* This relative makes child absolute positions relative to here */}
            <div 
              ref={slider2Ref}
              className="flex gap-4 overflow-x-scroll scrollbar-hide py-2" // Changed to overflow-x-scroll
            >
              {trustedData.map((item) => (
                <ProductCard 
                  key={item.id} 
                  imageUrl={item.imageUrl} 
                  title={item.title} 
                  details1={item.details1} 
                  details2={item.details2} 
                />
              ))}
            </div>

            {/* Navigation Arrows for Slider 2 */}
            <button 
              onClick={() => scroll(slider2Ref, 'left')} 
              className="absolute top-1/2 -translate-y-1/2 left-0 -ml-4 z-10 p-2 rounded-full bg-white shadow-md hover:bg-gray-100 focus:outline-none"
            >
              <BsChevronLeft className="text-xl text-gray-700" />
            </button>
            <button 
              onClick={() => scroll(slider2Ref, 'right')} 
              className="absolute top-1/2 -translate-y-1/2 right-0 -mr-4 z-10 p-2 rounded-full bg-white shadow-md hover:bg-gray-100 focus:outline-none"
            >
              <BsChevronRight className="text-xl text-gray-700" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductSlidersSection;