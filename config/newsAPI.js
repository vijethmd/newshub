const axios = require('axios');

class NewsAPI {
    constructor() {
        this.apiKey = process.env.NEWS_API_KEY;
        this.baseURL = 'https://newsapi.org/v2';
        
        console.log('🔧 NewsAPI Constructor - API Key:', this.apiKey ? '✅ Present' : '❌ Missing');
    }

    async getTopHeadlines(country = 'us', category = null, pageSize = 20) {
        try {
            if (!this.apiKey) {
                throw new Error('NewsAPI key is missing. Please check your .env file');
            }

            let url = `${this.baseURL}/top-headlines?country=${country}&pageSize=${pageSize}&apiKey=${this.apiKey}`;
            
            if (category) {
                url += `&category=${category}`;
            }

            console.log('📡 Fetching news from NewsAPI...');
            
            const response = await axios.get(url);
            
            if (response.data.status !== 'ok') {
                throw new Error(response.data.message || 'Failed to fetch news');
            }
            
            console.log(`✅ Successfully fetched ${response.data.articles.length} articles`);
            return response.data;
        } catch (error) {
            console.error('❌ Error in getTopHeadlines:', error.message);
            
            // Return empty articles instead of throwing error for now
            return { articles: [] };
        }
    }

    async getEverything(query, pageSize = 20) {
    try {
        if (!this.apiKey) {
            throw new Error('NewsAPI key is missing');
        }

        if (!query || query.trim() === '') {
            return { articles: [] };
        }

        const url = `${this.baseURL}/everything?q=${encodeURIComponent(query)}&pageSize=${pageSize}&sortBy=publishedAt&apiKey=${this.apiKey}`;
        
        console.log('🔍 Searching news:', url.replace(this.apiKey, 'HIDDEN_API_KEY'));
        
        const response = await axios.get(url);
        
        if (response.data.status !== 'ok') {
            throw new Error(response.data.message || 'Failed to search news');
        }

        console.log(`✅ Found ${response.data.articles.length} articles for: ${query}`);
        return response.data;
    } catch (error) {
        console.error('❌ Error in getEverything:', error.message);
        
        if (error.response) {
            if (error.response.status === 401) {
                throw new Error('Invalid API key. Please check your NewsAPI key.');
            } else if (error.response.status === 429) {
                throw new Error('API rate limit exceeded. Please try again later.');
            } else if (error.response.data && error.response.data.message) {
                throw new Error(error.response.data.message);
            }
        }
        
        // Return empty results instead of throwing error
        return { articles: [] };
    }
}

    async getNewsByCategory(category, country = 'us') {
        return this.getTopHeadlines(country, category, 20);
    }
}

// Export the CLASS, not an instance
module.exports = NewsAPI;