import React from 'react';
import './Blogs.css'; // Import the CSS file

// Sample data for the Recent Blogs cards
const blogData = [
  {
    title: 'Top Benefits and Uses of Cargo Lashing Belt',
    image: 'https://www.tradeindia.com/blog/content/images/size/w400/2025/03/Top-7-Reliable-Cargo-Lashing-Belt-Producers-of-2025.webp',
    subText: 'Top 7 Reliable Cargo',
  },
  {
    title: 'Top 5 Roll Hand Pallet Truck Manufacturers in India',
    image: 'https://www.tradeindia.com/blog/content/images/size/w400/2025/03/Top-5-Roll-Hand-Pallet-Truck-Manufacturers-in-India.webp',
    subText: 'Top 5 Roll Hand Pallet Truck Manufacturers',
  },
  {
    title: 'Gacl Hydrogen Peroxide Supplier: What Are the Best Deals?',
    image: 'https://www.tradeindia.com/blog/content/images/size/w400/2025/02/Gacl-Hydrogen-Peroxide-Supplier-What-Are-the-Best-Deals.webp',
    subText: 'Gacl Hydrogen Peroxide Supplier: What Are the Best Deals?',
  },
  
];

const Blogs = () => {
  return (
    <div className="blogs-container">
      <h2 className="blogs-section-title">Recent Blogs</h2>
      
      {/* Blog List Wrapper - Enables horizontal scrolling and spacing */}
      <div className="blog-list-wrapper">
        
        {blogData.map((blog, index) => (
          <div key={index} className="blog-card">
            
            <div className="blog-image-wrapper">
              {/* Image is structured as a background with a potential overlay/text */}
              <div 
                className="blog-image-content"
                style={{ backgroundImage: `url(${blog.image})` }}
              >
                 {/* The small text overlay on the image */}
                 <span className="image-overlay-text">{blog.subText}</span>
              </div>
            </div>
            
            <div className="blog-details">
                <p className="blog-title">{blog.title}</p>
            </div>
          </div>
        ))}
        
      </div>
    </div>
  );
};

export default Blogs;