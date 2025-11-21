// client/src/components/UpcomingTradeshowsSlider.jsx
import React, { useRef } from 'react';
import { BsChevronLeft, BsChevronRight } from 'react-icons/bs'; // For navigation arrows
import { FaRegCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa'; // For date and location icons

// NOTE: Ensure react-icons is installed: npm install react-icons

// --- Individual Tradeshow Card Component ---
const TradeshowCard = ({ logoUrl, title, date, location }) => {
  return (
    <div className="flex-none w-[280px] bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex flex-col transition-all duration-300 hover:shadow-md">
      
      {/* Tradeshow Logo (Background Image Style) */}
      <div 
        className="h-32 bg-gray-100 flex items-center justify-center p-4 border-b bg-cover bg-center"
        style={{ backgroundImage: `url('${logoUrl}')` }}
      >
        {/* If the image is a logo, it's better to show it explicitly
            or use a div with img within, instead of background-image for accessibility/SEO.
            However, matching your request for "background image" here.
            You might want a semi-transparent overlay if the logo isn't distinct.
        */}
      </div>

      {/* Tradeshow Details */}
      <div className="p-4 flex-grow space-y-2">
        <h3 className="text-base font-semibold text-gray-800 line-clamp-2">{title}</h3>
        
        <div className="flex items-start text-sm text-gray-600">
          <FaRegCalendarAlt className="mt-1 mr-2 text-gray-500 flex-none" />
          <span className="flex-grow">{date}</span>
        </div>
        
        <div className="flex items-start text-sm text-gray-600">
          <FaMapMarkerAlt className="mt-1 mr-2 text-gray-500 flex-none" />
          <span className="flex-grow line-clamp-2">{location}</span>
        </div>
      </div>
    </div>
  );
};


// --- Upcoming Tradeshows Slider Component ---
const UpcomingTradeshow = () => {
  // Data for the tradeshows
  const tradeshowsData = [
    {
      id: 1,
      logoUrl: "https://tiimg.tistatic.com/dir_fairs/logos/ver1/147094.jpg", // Replace with actual logo URL
      title: "Fire, Safety & Security Expo 2026 (PFSS)",
      date: "Thu, 07 May, 2026 - Sat, 09 May, 2026",
      location: "Auto Cluster Exhibition Center",
    },
    {
      id: 2,
      logoUrl: "https://tiimg.tistatic.com/dir_fairs/logos/ver1/146820.jpg", // Replace with actual logo URL
      title: "India Food Pack Expo 2026",
      date: "Tue, 20 Jan, 2026 - Thu, 22 Jan, 2026",
      location: "Palace Grounds",
    },
    {
      id: 3,
      logoUrl: "https://tiimg.tistatic.com/dir_fairs/logos/ver0/147537.jpg", // Replace with actual logo URL
      title: "Asia Photonics Expo (APE 2026)",
      date: "Wed, 04 Feb, 2026 - Fri, 06 Feb, 2026",
      location: "Sands Expo & Convention Centre - Marina Bay...",
    },
    {
      id: 4,
      logoUrl: "https://tiimg.tistatic.com/dir_fairs/logos/ver0/147528.jpg", // Example: another event
      title: "Global Tech Summit 2026",
      date: "Mon, 10 Mar, 2026 - Wed, 12 Mar, 2026",
      location: "Bangalore International Exhibition Centre",
    },
    {
      id: 5,
      logoUrl: "https://tiimg.tistatic.com/dir_fairs/logos/ver1/145060.jpg", // Example: another event
      title: "International Textile Fair",
      date: "Fri, 20 Apr, 2026 - Sun, 22 Apr, 2026",
      location: "Bombay Exhibition Centre, Mumbai",
    },
  ];

  const sliderRef = useRef(null);

  // Scroll function
  const scroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = 300; // Card width (280px) + gap (approx 20px)
      if (direction === 'left') {
        sliderRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="w-full p-4 bg-gray-50">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 px-2">Upcoming Tradeshows</h2>
      
      <div className="relative">
        <div 
          ref={sliderRef}
          className="flex gap-5 overflow-x-scroll scrollbar-hide py-2 px-2" // Added px-2 for inner spacing
        >
          {tradeshowsData.map((tradeshow) => (
            <TradeshowCard 
              key={tradeshow.id}
              logoUrl={tradeshow.logoUrl}
              title={tradeshow.title}
              date={tradeshow.date}
              location={tradeshow.location}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <button 
          onClick={() => scroll('left')} 
          className="absolute top-1/2 -translate-y-1/2 left-0 -ml-2 z-10 p-2 rounded-full bg-white shadow-md hover:bg-gray-100 focus:outline-none"
        >
          <BsChevronLeft className="text-xl text-gray-700" />
        </button>
        <button 
          onClick={() => scroll('right')} 
          className="absolute top-1/2 -translate-y-1/2 right-0 -mr-2 z-10 p-2 rounded-full bg-white shadow-md hover:bg-gray-100 focus:outline-none"
        >
          <BsChevronRight className="text-xl text-gray-700" />
        </button>
      </div>
    </section>
  );
};

export default UpcomingTradeshow;