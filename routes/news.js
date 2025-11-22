const express = require('express');
const router = express.Router();

console.log('🔄 Initializing news routes...');

// Import and instantiate NewsAPI
let newsAPI;
try {
    const NewsAPI = require('../config/newsAPI');
    newsAPI = new NewsAPI();
    console.log('✅ NewsAPI instantiated successfully');
} catch (error) {
    console.error('❌ Failed to load NewsAPI:', error.message);
    // Create fallback
    newsAPI = {
        getTopHeadlines: async () => ({ articles: [] }),
        getEverything: async () => ({ articles: [] }),
        getNewsByCategory: async () => ({ articles: [] })
    };
}

// Home page
router.get('/', async (req, res, next) => {
    try {
        console.log('🏠 Home page requested');
        const news = await newsAPI.getTopHeadlines('us', null, 12);
        
        res.render('pages/home', {
            title: 'Top News Headlines',
            articles: news.articles || [],
            category: 'general'
        });
    } catch (error) {
        console.error('Home page error:', error.message);
        next(error);
    }
});

// Category pages
router.get('/category/:category', async (req, res, next) => {
    try {
        const category = req.params.category;
        console.log(`📂 Category page requested: ${category}`);
        
        // Validate category
        const validCategories = ['business', 'technology', 'sports', 'entertainment', 'health', 'science', 'general'];
        if (!validCategories.includes(category)) {
            return res.status(404).render('pages/error', {
                title: 'Category Not Found',
                message: `Category "${category}" not found. Available categories: ${validCategories.join(', ')}`
            });
        }

        const news = await newsAPI.getNewsByCategory(category);
        
        res.render('pages/category', {
            title: `${category.charAt(0).toUpperCase() + category.slice(1)} News`,
            articles: news.articles || [],
            category: category
        });
    } catch (error) {
        console.error(`Category page error for ${req.params.category}:`, error.message);
        res.status(500).render('pages/error', {
            title: 'Error',
            message: `Failed to load ${req.params.category} news: ${error.message}`
        });
    }
});

// Search functionality
router.get('/search', async (req, res, next) => {
    try {
        const query = req.query.q;
        if (!query || query.trim() === '') {
            return res.redirect('/');
        }

        console.log(`🔍 Search requested: ${query}`);
        const news = await newsAPI.getEverything(query.trim(), 20);
        
        res.render('pages/search', {
            title: `Search Results for "${query}"`,
            articles: news.articles || [],
            searchQuery: query,
            resultsCount: news.articles ? news.articles.length : 0
        });
    } catch (error) {
        console.error('Search error:', error.message);
        
        // Even if there's an error, show the search page with no results
        res.render('pages/search', {
            title: `Search Results for "${req.query.q}"`,
            articles: [],
            searchQuery: req.query.q,
            resultsCount: 0
        });
    }
});

// Add these routes after your existing routes

// About page
router.get('/about', (req, res) => {
    res.render('pages/about', {
        title: 'About Us',
        currentPage: 'about'
    });
});

// Contact page
router.get('/contact', (req, res) => {
    res.render('pages/contact', {
        title: 'Contact Us',
        currentPage: 'contact'
    });
});

// Privacy Policy page
router.get('/privacy', (req, res) => {
    res.render('pages/privacy', {
        title: 'Privacy Policy',
        currentPage: 'privacy'
    });
});

console.log('✅ News routes initialized');
module.exports = router;