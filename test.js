const path = require('path');
require('dotenv').config();

console.log('🧪 Testing module loading...');

// Test 1: Check if config/newsAPI loads
try {
    const newsAPI = require('./config/newsAPI');
    console.log('✅ config/newsAPI.js loaded successfully');
} catch (error) {
    console.error('❌ config/newsAPI.js failed to load:', error.message);
}

// Test 2: Check if routes/news loads
try {
    const newsRoutes = require('./routes/news');
    console.log('✅ routes/news.js loaded successfully');
} catch (error) {
    console.error('❌ routes/news.js failed to load:', error.message);
}

// Test 3: Check environment variables
console.log('🔑 NEWS_API_KEY:', process.env.NEWS_API_KEY ? '✅ Set' : '❌ Missing');