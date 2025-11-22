require('dotenv').config();

console.log('🧪 Testing NewsAPI...');

const NewsAPI = require('./config/newsAPI');
const newsAPI = new NewsAPI();

async function testAPI() {
    try {
        console.log('📡 Testing getTopHeadlines...');
        const news = await newsAPI.getTopHeadlines('us', null, 5);
        console.log('✅ API Test Successful!');
        console.log(`📰 Found ${news.articles.length} articles`);
        
        if (news.articles.length > 0) {
            console.log('Sample article:', news.articles[0].title);
        }
    } catch (error) {
        console.error('❌ API Test Failed:', error.message);
    }
}

testAPI();