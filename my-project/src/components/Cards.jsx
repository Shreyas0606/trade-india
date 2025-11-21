import React from 'react';
import './Cards.css'; // Import the CSS file

// Sample data for the category cards
const categories = [
  {
    title: 'Air Purifiers',
    image: 'https://cpimg.tistatic.com/09176569/b/4/ABS-Plastic-HEPA-Air-Purifier.jpg',
    items: ['Indoor Air Purifier', 'Portable Air Purifier', 'Home Air Purifier', 'Car Air Purifier'],
  },
  {
    title: 'Air Purifier Filter',
    image: 'https://cpimg.tistatic.com/07662614/b/4/Mini-Pleated-HEPA-Filter.jpg',
    items: ['Hepa Filters', 'Mini Pleat Hepa Filter', 'Air Purifier Filter', 'Bag House Filter'],
  },
  {
    title: 'Air Cleaning Devices',
    image: 'https://cpimg.tistatic.com/08402876/b/4/Electronic-Air-Cleaner.jpg',
    items: ['Air Dust Cleaner', 'Air Filtering System', 'Air Deodorizers', 'Electrostatic Air Cleaner'],
  },
  {
    title: 'Air Cleaner',
    image: 'https://cpimg.tistatic.com/05987887/b/4/Air-Cleaner.jpg',
    items: ['Electronic Air Cleaners', 'Air Cleaning Systems', 'Air Care Systems', 'Clean Air System'],
  },
  {
    title: 'Industrial Air Cleaner',
     image: 'https://tiimg.tistatic.com/new_website1/micro_cate_images/2/b/01/146101.jpg',
    items: ['Laminar Air Flow Unit', 'Mini Dust Collector', 'Mini Duster', 'Air Purification System'],
  },
  {
    title: 'Air Washer Units',
     image: 'https://cpimg.tistatic.com/08540645/b/4/Industrial-Air-washer-Units.jpg',
    items: ['Air Washer', 'Treated Fresh Air Units', 'Air Treatment Unit'],
  },
];

const Cards = () => {
  return (
    <div className="air-cleaning-container">
      <h2 className="air-cleaning-title">Air Cleaning Equipment</h2>
      
      {/* Category List Wrapper - Enables horizontal scrolling if needed */}
      <div className="category-list-wrapper">
        
        {categories.map((category, index) => (
          <div key={index} className="category-card">
            
            {/* Image Area */}
            <div className="category-image-wrapper">
              <img 
                src={category.image} 
                alt={category.title} 
                className="category-image"
              />
            </div>
            
            {/* Title */}
            <h3 className="category-card-title">{category.title}</h3>
            
            {/* Sub-Categories List */}
            <div className="sub-category-list">
              {category.items.map((item, itemIndex) => (
                <div key={itemIndex} className="sub-category-item">
                  {item}
                </div>
              ))}
            </div>
            
            
          </div>
        ))}
        
      </div>
      
    </div>
  );
};

export default Cards;