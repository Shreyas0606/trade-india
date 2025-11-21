import React from "react";

const services = [
  {
    title1: "Trade",
    title2: "Udhaar",
    gradient: "from-blue-200 to-blue-300"
  },
  {
    title1: "TradeIndia",
    title2: "GetDistributors.com",
    gradient: "from-orange-300 to-orange-400"
  },
  {
    title1: "Trade",
    title2: "Shows",
    gradient: "from-purple-400 to-purple-600"
  },
  {
    title1: "Trade",
    title2: "Khata",
    gradient: "from-red-300 to-red-400"
  }
];

const OurServices = () => {
  return (
    <div className="w-full px-6 py-6">
      <h2 className="text-2xl font-semibold mb-6">Our Services</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        {services.map((service, index) => (
          <div
            key={index}
            className={`rounded-2xl p-6 flex justify-between items-center h-[200px] bg-gradient-to-br ${service.gradient} shadow hover:shadow-lg transition`}
          >
            {/* Text Section */}
            <div>
              <h3 className="text-xl font-medium text-white">{service.title1}</h3>
              <h2 className="text-2xl font-bold text-white">{service.title2}</h2>

              <button className="mt-8 flex items-center gap-2 text-white font-medium">
                Learn More
                <span className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center">
                  →
                </span>
              </button>
            </div>

            
          </div>
        ))}

      </div>
    </div>
  );
};

export default OurServices;
