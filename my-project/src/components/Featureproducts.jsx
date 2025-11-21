import React from 'react';
import './Featureproducts.css'; // Import the CSS file

// Sample data for the featured products
const products = [
  {
    name: 'Surface Protection Chemicals',
    price: null,
    unit: 'ENGINEERING...',
    image: 'https://tiimg.tistatic.com/fp/1/001/187/surface-protection-chemicals-422.jpg',
    supplier: '',
  },
  {
    name: 'Automatic Potato Planter - High...',
    price: '280000 INR (Approx.)',
    unit: 'Unit/Units',
    image: 'https://tiimg.tistatic.com/fp/1/009/099/designer-printed-bandhani-suit-material-008.jpg',
    supplier: 'M/S JANDU...',
  },
  {
    name: 'Designer Printed Bandhani Suit -...',
    price: '500 INR (Approx.)',
    unit: 'Piece/Pieces',
    image: 'https://tiimg.tistatic.com/fp/2/008/533/laundry-liquid-detergent-500ml-728.jpg',
    supplier: 'JAYSHREE BANDHEJ',
  },
  {
    name: 'Laundry Liquid Detergent - 500Ml...',
    price: '45.00 INR (Approx.)',
    unit: 'Liter/Liters',
    image: 'https://tiimg.tistatic.com/fp/2/008/533/laundry-liquid-detergent-500ml-728.jpg',
    supplier: 'TRUE ESSENCE FOO...',
  },
  {
    name: 'Epoxy Hardener - Liquid Form, Drum...',
    price: null,
    unit: 'NOVEL CHEM',
    image: 'https://tiimg.tistatic.com/fp/1/004/822/top-rated-epoxy-hardener-577.jpg',
    supplier: '',
  },
  
];

const FeaturedProducts = () => {
  // Check if the last product needs the 'Get Instant Quote' button
  const lastIndex = products.length - 1;

  return (
    <div className="featured-products-container">
      <h2 className="products-title">Featured Products</h2>
      
      <div className="products-grid">
        {products.map((product, index) => (
          <div key={index} className="product-card">
            
            {/* Image Area */}
            <div className="product-image-wrapper">
              <img 
                src={product.image} 
                alt={product.name} 
                className="product-image"
              />
            </div>
            
            {/* Text Content Area */}
            <div className="product-details">
              <p className="product-name">{product.name}</p>
              
              {product.price && (
                <p className="product-price">{product.price}</p>
              )}
              
              <p className="product-unit">{product.unit}</p>
              
              {product.supplier && (
                <p className="product-supplier">{product.supplier}</p>
              )}
              
            </div>
            <button class="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
  Click Me
</button>

          
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProducts;