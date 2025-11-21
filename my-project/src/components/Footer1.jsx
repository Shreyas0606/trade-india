import React from 'react';
import './Footer1.css'; // Import the CSS file

const Footer1 = () => {
  // Placeholder social media icons (using text/emoji as a simple representation)
  const socialMedia = [
    { name: 'Facebook', icon: 'f' },
    { name: 'LinkedIn', icon: 'in' },
    { name: 'Twitter', icon: 'X' },
    { name: 'YouTube', icon: 'YT' },
  ];

  return (
    <div className="footer1-container">
      <div className="footer1-content-wrapper">
        
        {/* Left Section: Logos */}
        <div className="footer-logos">
          
          {/* TradeIndia Logo */}
          <div className="tradeindia-logo-box">
            <span className="tradeindia-text tradeindia-trade">trade</span>
            <span className="tradeindia-text tradeindia-india">india.</span>
            <span className="tradeindia-r">&reg;</span>
          </div>

          {/* Google Partner Logo */}
          <div className="google-partner-box">
            <span className="google-partner-google">Google</span>
            <span className="google-partner-partner">Partner</span>
          </div>
        </div>

        {/* Right Section: Social Links and Contact Button */}
        <div className="footer-right-section">
          <span className="follow-us-text">Follow us on</span>
          
          <div className="social-links">
            {socialMedia.map((platform, index) => (
              <a 
                key={index} 
                href={`#${platform.name.toLowerCase()}`} 
                aria-label={`Follow us on ${platform.name}`}
                className="social-icon-wrapper"
              >
                {/* In a real application, you would use an SVG or Font Awesome icon here */}
                <span className="social-icon">{platform.icon}</span>
              </a>
            ))}
          </div>

          <button className="contact-us-button">
            Contact Us <span className="arrow-icon">&gt;</span>
          </button>
        </div>
        
      </div>
    </div>
  );
};

export default Footer1;