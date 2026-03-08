// API Configuration
// Change this based on environment

const API_CONFIG = {
  // Local development
  LOCAL: 'http://localhost:3000',
  
  // Production (Render, Heroku, etc.)
  PRODUCTION: 'https://luviana-backend.render.com',
  
  // Get appropriate URL based on environment
  getURL: function() {
    // If running on localhost, use local API
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      return this.LOCAL;
    }
    
    // If we have an environment variable (from Netlify)
    if (typeof process !== 'undefined' && process.env && process.env.REACT_APP_API_URL) {
      return process.env.REACT_APP_API_URL;
    }
    
    // Default to production
    return this.PRODUCTION;
  },
  
  // Construct full API endpoint
  endpoint: function(path) {
    return this.getURL() + path;
  }
};

// Make it globally available
window.API_CONFIG = API_CONFIG;
