import React from "react";

const TopCategories = [
  "Health & Beauty",
  "Apparel & Fashion",
  "Chemicals",
  "Machinery",
  "Construction & Re...",
  "Electronics & Elec...",
  "Hospital & Medica...",
  "Gifts & Crafts",
  "Packaging & Paper",
  "Agriculture",
  "Home Supplies",
  "Mineral & Metals",
  "Industrial Supplies",
  "Pipes, Tubes & Fit...",
];

const Banner = () => {
  return (
    <div className="w-full p-6 bg-gray-100">
      <div className="grid grid-cols-[260px_1fr] gap-7">

        {/* ---------- Sidebar ---------- */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-lg font-bold mb-5">Top Categories</h2>

          <ul className="space-y-3">
            {TopCategories.map((category, index) => (
              <li
                key={index}
                className="flex items-center text-gray-600 hover:text-red-600 transition-all cursor-pointer"
              >
                <span className="text-red-500 text-sm mr-2">➤</span>
                {category}
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- Main Content ---------- */}
        <div className="flex flex-col gap-7">

          {/* ---- Banner + Action Cards ---- */}
          <div className="grid grid-cols-[1fr_280px] gap-6">

            {/* ---------- Central Banner (BG IMAGE) ---------- */}
            <div
              className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-2xl h-[360px] overflow-hidden relative"
              style={{
                backgroundImage:
                  "url('https://img.tradeindia.com/new_website1/design2025/images/amrutam-bg.png')",
                backgroundRepeat: "no-repeat",
                backgroundSize: "600px",
                backgroundPosition: "center",
              }}
            >

            </div>

            {/* ---------- Action Cards ---------- */}
            <div className="flex flex-col gap-5">

              <div className="bg-yellow-400 text-white p-6 rounded-2xl shadow-md h-[160px] flex flex-col justify-between">
                <h3 className="text-lg font-bold">Looking for a Product?</h3>
                <button className="bg-yellow-600 px-5 py-2 rounded-full font-semibold hover:bg-yellow-700 transition">
                  Post Buy Requirement →
                </button>
              </div>

              <div className="bg-red-500 text-white p-6 rounded-2xl shadow-md h-[160px] flex flex-col justify-between">
                <h3 className="text-lg font-bold">Grow Your Business 10X Faster</h3>
                <button className="bg-red-700 px-5 py-2 rounded-full font-semibold hover:bg-red-800 transition">
                  Sell on TradeIndia →
                </button>
              </div>

            </div>
          </div>

          {/* ---------- Value Adds Section ---------- */}
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold mb-5">More Value Adds</h2>

            <div className="grid grid-cols-4 gap-5">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="bg-gray-100 p-4 rounded-xl hover:bg-gray-200 transition"
                >
                  <p className="text-red-500 font-bold">TradeIndia</p>
                  <p className="text-gray-700">Link Title {i + 1}</p>
                  <p className="text-gray-500 mt-1 text-sm">Learn more →</p>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Banner;
