# NeuralStocks Backend - Complete MongoDB Integration

## 🚀 Project Structure

```
neuralstocks-backend/
├── server.js                 # Main Express server
├── package.json              # Dependencies and scripts
├── .env                      # Environment variables
├── .gitignore               # Git ignore rules
├── models/
│   ├── User.js              # User authentication model
│   ├── Stock.js             # Stock data model
│   ├── Prediction.js        # AI prediction model
│   └── News.js              # Market news model
├── routes/
│   ├── auth.js              # Authentication routes
│   ├── stocks.js            # Stock data APIs
│   ├── predictions.js       # AI prediction APIs
│   └── news.js              # News APIs
├── middleware/
│   └── auth.js              # JWT authentication middleware
├── scripts/
│   └── seedData.js          # Database seeding script
├── public/                  # Frontend files
│   ├── index.html
│   ├── style.css
│   └── app.js
└── utils/                   # Utility functions
    ├── stockAPI.js          # External stock API integration
    └── aiModel.js           # AI prediction algorithms
```

## 📦 Installation & Setup

### 1. Initialize Project
```bash
mkdir neuralstocks-backend
cd neuralstocks-backend
npm init -y
```

### 2. Install Dependencies
```bash
npm install express mongoose cors bcryptjs jsonwebtoken dotenv axios node-cron
npm install --save-dev nodemon
```

### 3. MongoDB Setup

#### Option A: Local MongoDB
```bash
# Install MongoDB Community Edition
# macOS
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB service
brew services start mongodb-community

# Create database
mongosh
use neuralstocks
```

#### Option B: MongoDB Atlas (Cloud)
1. Visit [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create free cluster
3. Get connection string
4. Update `.env` file with connection string

### 4. Environment Configuration

Create `.env` file:
```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/neuralstocks
# For Atlas: mongodb+srv://username:password@cluster.mongodb.net/neuralstocks

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_complex

# Server Configuration
PORT=5000
NODE_ENV=development

# External API Keys (optional)
ALPHA_VANTAGE_API_KEY=your_alpha_vantage_key
POLYGON_API_KEY=your_polygon_key
```

## 🗄️ Database Models

### User Model Features
- **Authentication**: Secure password hashing with bcrypt
- **Profile Management**: User preferences and settings
- **Watchlist**: Personal stock tracking
- **Role-based Access**: User, Premium, Admin roles

### Stock Model Features
- **Real-time Data**: Current prices, changes, volumes
- **Historical Data**: Price history for analysis
- **Market Metrics**: P/E, P/B, ROCE, ROE ratios
- **Exchange Support**: NSE and BSE integration

### Prediction Model Features
- **AI Algorithms**: LSTM, Random Forest, ARIMA support
- **Accuracy Tracking**: Validation and performance metrics
- **Multiple Timeframes**: 1day to 1year predictions
- **Confidence Scores**: Algorithm certainty ratings

### News Model Features
- **Categorization**: Market, stocks, economy, policy
- **Sentiment Analysis**: Positive, negative, neutral
- **Stock Relations**: Link news to specific stocks
- **Source Tracking**: Multiple news source integration

## 🔌 API Endpoints

### Authentication APIs
```
POST /api/auth/register       # User registration
POST /api/auth/login          # User login
GET  /api/auth/me            # Get current user
PUT  /api/auth/profile       # Update profile
POST /api/auth/watchlist/:symbol    # Add to watchlist
DELETE /api/auth/watchlist/:symbol  # Remove from watchlist
```

### Stock APIs
```
GET /api/stocks              # Get all stocks (paginated)
GET /api/stocks/gainers      # Top gaining stocks
GET /api/stocks/losers       # Top losing stocks
GET /api/stocks/trending     # Trending stocks
GET /api/stocks/:symbol      # Get specific stock
GET /api/stocks/:symbol/history   # Historical data
GET /api/stocks/search/:query     # Search stocks
GET /api/stocks/market/overview   # Market overview
```

### Prediction APIs
```
POST /api/predictions/generate    # Generate AI prediction
GET  /api/predictions/my-predictions  # User predictions
GET  /api/predictions/accuracy/:id    # Prediction accuracy
GET  /api/predictions/stats      # User prediction statistics
```

### News APIs
```
GET /api/news                # Latest news (paginated)
GET /api/news/category/:category  # News by category
GET /api/news/stock/:symbol  # Stock-related news
GET /api/news/search/:query  # Search news
POST /api/news/:id/view      # Increment news views
```

## 🧠 AI Prediction System

### Supported Algorithms
1. **LSTM (Long Short-Term Memory)**
   - Deep learning for time series
   - Best for long-term predictions

2. **Random Forest**
   - Ensemble learning method
   - Good for feature importance

3. **Linear Regression**
   - Simple statistical model
   - Fast predictions

4. **ARIMA**
   - Autoregressive Integrated Moving Average
   - Traditional time series analysis

5. **Ensemble Methods**
   - Combines multiple algorithms
   - Higher accuracy potential

### Prediction Factors
- **Technical Indicators**: RSI, MACD, Moving Averages
- **Fundamental Metrics**: P/E, P/B, ROCE, Debt-to-Equity
- **Market Conditions**: Nifty correlation, sector performance

## 🚀 Deployment

### 1. Seed Database
```bash
npm run seed
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Production Deployment

#### Heroku Deployment
```bash
# Install Heroku CLI
npm install -g heroku

# Login and create app
heroku login
heroku create neuralstocks-api

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_atlas_connection_string
heroku config:set JWT_SECRET=your_jwt_secret

# Deploy
git add .
git commit -m "Initial deployment"
git push heroku main
```

#### Docker Deployment
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## 🔧 Configuration

### CORS Setup
The server is configured to handle cross-origin requests for frontend integration.

### Rate Limiting
Consider implementing rate limiting for production:
```bash
npm install express-rate-limit
```

### Security Headers
Add security middleware for production:
```bash
npm install helmet
```

## 📊 Monitoring & Logging

### Database Monitoring
- Connection status logging
- Query performance tracking
- Error logging with timestamps

### API Monitoring
- Request/response logging
- Error rate tracking
- Performance metrics

## 🔐 Security Features

### Authentication Security
- JWT token-based authentication
- Password hashing with bcrypt
- Token expiration handling

### API Security
- Input validation and sanitization
- SQL injection protection
- XSS prevention
- Rate limiting implementation

## 🎯 Integration Examples

### Frontend Integration
```javascript
// Login example
const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        username: 'user@example.com',
        password: 'password123'
    })
});

const data = await response.json();
localStorage.setItem('authToken', data.token);
```

### Stock Data Fetching
```javascript
// Get top gainers
const gainers = await fetch('/api/stocks/gainers?limit=10', {
    headers: {
        'Authorization': `Bearer ${token}`
    }
});

const topGainers = await gainers.json();
```

### AI Prediction Generation
```javascript
// Generate stock prediction
const prediction = await fetch('/api/predictions/generate', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({
        symbol: 'RELIANCE',
        timeframe: '1month'
    })
});

const result = await prediction.json();
```

## 🔄 Data Updates

### Real-time Data Integration
The system can be enhanced with real-time stock data feeds:

```javascript
// WebSocket integration for real-time updates
const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8080 });

wss.on('connection', (ws) => {
    // Send real-time stock updates
    setInterval(() => {
        ws.send(JSON.stringify({
            type: 'stockUpdate',
            data: latestStockData
        }));
    }, 1000);
});
```

### Automated News Fetching
```javascript
// Cron job for news updates
const cron = require('node-cron');

cron.schedule('*/15 * * * *', async () => {
    // Fetch latest news every 15 minutes
    await updateMarketNews();
});
```

## 🧪 Testing

### Unit Tests
```bash
npm install --save-dev jest supertest
npm test
```

### API Testing
Use tools like Postman or Insomnia to test API endpoints.

## 📈 Performance Optimization

### Database Indexing
- Symbol and exchange indexing for fast queries
- Date-based indexing for historical data
- Text indexing for search functionality

### Caching Strategy
```javascript
// Redis caching for frequently accessed data
const redis = require('redis');
const client = redis.createClient();

// Cache stock data for 1 minute
await client.setex(`stock:${symbol}`, 60, JSON.stringify(stockData));
```

This comprehensive backend system provides a robust foundation for the NeuralStocks application with full MongoDB integration, authentication, real-time data handling, and AI prediction capabilities.