import React from 'react';
import './Footer2.css'; // Import the CSS file

// Data structure for the footer columns
const footerLinksData = [
  {
    title: 'Customer Support',
    links: [
      'Help Center', 'User Guide', 'Return & Cancellation Policy', 'Shipping & Delivery Policy'
    ]
  },
  {
    title: 'About Us',
    links: [
      'About Our Company', 'Success Stories', 'TradeIndia Blog', 'TradeIndia in News', 
      'Jobs & Careers', 'Contact Us', 'Partner with Us', 'Make a Payment', 'Weekly Newsletter'
    ]
  },
  {
    title: 'Our Services',
    links: [
      'Advertise with Us', 'Book Domains', 'TI Pay', 'Trade khata', 
      'Business Loans', 'Catalog Templates', 'Appoint Distributors'
    ]
  },
  {
    title: 'For Sellers',
    links: [
      'Display New Products', 'Buy Trade Leads', 'Subscribe Buy Trade Alerts'
    ]
  },
  {
    title: 'For Buyers',
    links: [
      'Post Your Requirement', 'Browse Suppliers', 'Subscribe sell Trade Alerts'
    ]
  },
  {
    title: 'Directory',
    links: [
      'Manufacturers', 'Industry Hubs', 'Country Suppliers', 'Featured Products'
    ]
  },
];

// Data for the bottom copyright/country bar
const countryLinks = [
  'Japan', 'China', 'Taiwan', 'Thailand', 'Malaysia', 'Indonesia', 'UAE', 
  'Saudi Arabia', 'USA', 'Iran', 'Other Countries'
];
const policyLinks = [
  'Grievances', 'Privacy Policy', 'Terms & Conditions'
];

const Footer2 = () => {
  return (
    <footer className="footer2-container">
      
      {/* 1. Main Links Grid */}
      <div className="footer-links-grid">
        {footerLinksData.map((column, colIndex) => (
          <div key={colIndex} className="footer-column">
            <h4 className="footer-column-title">{column.title}</h4>
            <ul className="footer-link-list">
              {column.links.map((link, linkIndex) => (
                <li key={linkIndex} className="footer-list-item">
                  <a href={`#${link.toLowerCase().replace(/ & /g, '').replace(/ /g, '-')}`} className="footer-link">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* 2. Divider */}
      <hr className="footer-divider" />

      {/* 3. Bottom Navigation Bar */}
      <div className="footer-bottom-nav">
        <div className="footer-countries">
          {countryLinks.map((country, index) => (
            <React.Fragment key={index}>
              <a 
                href={`#${country.toLowerCase().replace(/ /g, '-')}`} 
                className={`country-link ${country === 'Other Countries' ? 'highlight' : ''}`}
              >
                {country}
              </a>
              {index < countryLinks.length - 1 && <span className="separator">|</span>}
            </React.Fragment>
          ))}
        </div>
        
        <div className="footer-policy-links">
          {policyLinks.map((policy, index) => (
            <React.Fragment key={index}>
              <a href={`#${policy.toLowerCase().replace(/ /g, '-')}`} className="policy-link">
                {policy}
              </a>
              {index < policyLinks.length - 1 && <span className="separator">|</span>}
            </React.Fragment>
          ))}
        </div>
      </div>
      
      {/* Fixed Quote Button (to mimic the image placement) */}
      <button className="fixed-quote-btn-footer">
        Get Instant Quote
      </button>

      {/* 4. Copyright */}
      <div className="footer-copyright">
        © 1999-2025 Infocom Network Private Limited. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer2;