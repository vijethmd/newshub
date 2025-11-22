const express = require('express');
const path = require('path');

// Load environment variables FIRST
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

console.log('🚀 Starting News Website...');
console.log('🔑 API Key Status:', process.env.NEWS_API_KEY ? '✅ Present' : '❌ Missing');

// Set EJS as template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Test route - check if server works
app.get('/test', (req, res) => {
    res.json({ 
        message: 'Server is working!',
        apiKey: process.env.NEWS_API_KEY ? 'Present' : 'Missing',
        timestamp: new Date().toISOString()
    });
});

// Import and use routes
console.log('📂 Loading news routes...');
const newsRoutes = require('./routes/news');
app.use('/', newsRoutes);
console.log('✅ Routes loaded successfully');

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Server Error:', err.message);
    res.status(500).render('pages/error', { 
        title: 'Server Error',
        message: err.message
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).render('pages/404', { 
        title: 'Page Not Found'
    });
});

app.listen(PORT, () => {
    console.log(`📍 News website running on http://localhost:${PORT}`);
    console.log(`🔗 Test server: http://localhost:${PORT}/test`);
    console.log(`🏠 Home page: http://localhost:${PORT}/`);
});