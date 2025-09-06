// NeuralStocks Professional Application JavaScript

// Enhanced Market Data with Real-time Simulation
const professionalMarketData = {
  indices: {
    nifty50: {
      symbol: "NIFTY",
      name: "Nifty 50",
      value: 24876.85,
      change: -156.75,
      changePercent: -0.63,
      dayHigh: 25045.30,
      dayLow: 24820.15,
      volume: "2.45B",
      status: "CLOSED",
      chartData: [24900, 24950, 24920, 24880, 24876]
    },
    sensex: {
      symbol: "SENSEX",
      name: "Sensex",
      value: 81748.57,
      change: -581.79,
      changePercent: -0.71,
      dayHigh: 82456.20,
      dayLow: 81650.30,
      volume: "1.87B",
      status: "CLOSED",
      chartData: [81900, 82100, 81950, 81800, 81748]
    },
    banknifty: {
      symbol: "BANKNIFTY",
      name: "Bank Nifty",
      value: 55149.40,
      change: -598.60,
      changePercent: -1.07,
      dayHigh: 55890.25,
      dayLow: 54980.15,
      volume: "875M",
      status: "CLOSED",
      chartData: [55300, 55500, 55200, 55100, 55149]
    }
  },
  
  topGainers: [
    {
      symbol: "SENORES",
      name: "Senores Pharmaceuticals Ltd",
      price: 724.25,
      change: 25.9,
      changePercent: 3.71,
      volume: "1.25M",
      marketCap: "1850.50 Cr",
      pe: 18.5,
      dayHigh: 730.00,
      dayLow: 698.00,
      weekHigh52: 945.30,
      weekLow52: 425.80,
      exchange: "NSE",
      sector: "Healthcare"
    },
    {
      symbol: "SEMAC",
      name: "Semac Construction Ltd",
      price: 548.70,
      change: 19.6,
      changePercent: 3.7,
      volume: "890K",
      marketCap: "985.20 Cr",
      pe: 22.1,
      exchange: "NSE",
      sector: "Construction"
    },
    {
      symbol: "POONAWALLA",
      name: "Poonawalla Fincorp Ltd",
      price: 465.50,
      change: 14.75,
      changePercent: 3.27,
      volume: "2.45M",
      marketCap: "7825.60 Cr",
      pe: 16.8,
      exchange: "NSE",
      sector: "Finance"
    },
    {
      symbol: "SMARTWORKS",
      name: "Smartworks Coworking Spaces Ltd",
      price: 491.10,
      change: 15.5,
      changePercent: 3.26,
      volume: "675K",
      marketCap: "1245.30 Cr",
      pe: 25.4,
      exchange: "NSE",
      sector: "Real Estate"
    },
    {
      symbol: "BHARTIHEXA",
      name: "Bharti Hexacom Ltd",
      price: 1859.60,
      change: 58.2,
      changePercent: 3.23,
      volume: "1.56M",
      marketCap: "15420.80 Cr",
      pe: 32.7,
      exchange: "NSE",
      sector: "Telecom"
    }
  ],

  topLosers: [
    {
      symbol: "HINDNATGLS",
      name: "Hindusthan National Glass & Industries Ltd",
      price: 12.05,
      change: -0.63,
      changePercent: -4.97,
      volume: "450K",
      marketCap: "125.50 Cr",
      pe: 15.2,
      exchange: "NSE",
      sector: "Materials"
    },
    {
      symbol: "INDERGR",
      name: "Indergiri Finance Ltd",
      price: 26.97,
      change: -1.41,
      changePercent: -4.97,
      volume: "325K",
      marketCap: "245.80 Cr",
      pe: 12.8,
      exchange: "NSE",
      sector: "Finance"
    },
    {
      symbol: "PFLINFOTC",
      name: "PFL Infotech Ltd",
      price: 10.33,
      change: -0.54,
      changePercent: -4.97,
      volume: "280K",
      marketCap: "185.40 Cr",
      pe: 18.6,
      exchange: "NSE",
      sector: "Technology"
    },
    {
      symbol: "BHUDEVI",
      name: "Bhudevi Infra Projects Ltd",
      price: 266.00,
      change: -13.9,
      changePercent: -4.97,
      volume: "1.12M",
      marketCap: "890.25 Cr",
      pe: 28.4,
      exchange: "NSE",
      sector: "Infrastructure"
    },
    {
      symbol: "MERCURYLAB",
      name: "Mercury Laboratories Ltd",
      price: 843.95,
      change: -41.05,
      changePercent: -4.64,
      volume: "765K",
      marketCap: "2150.75 Cr",
      pe: 22.3,
      exchange: "NSE",
      sector: "Healthcare"
    }
  ],

  trendingStocks: [
    {
      symbol: "SANOFI",
      name: "Sanofi Consumer",
      price: 5163.6,
      marketCap: "11892.09 Cr",
      roce: 111.44,
      volume: "45K",
      change: 125.40,
      changePercent: 2.49,
      exchange: "NSE",
      heatLevel: "hot"
    },
    {
      symbol: "OSWAL",
      name: "Oswal Pumps",
      price: 873.8,
      marketCap: "9959.35 Cr",
      roce: 77.89,
      volume: "235K",
      change: -15.20,
      changePercent: -1.71,
      exchange: "NSE",
      heatLevel: "warm"
    },
    {
      symbol: "PAGE",
      name: "Page Industries",
      price: 45655.0,
      marketCap: "50923.01 Cr",
      roce: 59.4,
      volume: "12K",
      change: 850.75,
      changePercent: 1.90,
      exchange: "NSE",
      heatLevel: "hot"
    },
    {
      symbol: "ANAND",
      name: "Anand Rathi Wealth",
      price: 2806.2,
      marketCap: "23297.25 Cr",
      roce: 56.26,
      volume: "158K",
      change: 67.80,
      changePercent: 2.48,
      exchange: "NSE",
      heatLevel: "warm"
    },
    {
      symbol: "GILLETTE",
      name: "Gillette India",
      price: 10395.0,
      marketCap: "33877.31 Cr",
      roce: 56.06,
      volume: "8K",
      change: -185.50,
      changePercent: -1.75,
      exchange: "NSE",
      heatLevel: "cool"
    }
  ],

  liveNews: [
    {
      id: "news001",
      title: "Nifty in short-term uptrend mode, buy UNO Minda, Lupin shares",
      summary: "Rupak De of LKP Securities maintains a bullish outlook on Nifty, anticipating a rise to 25,000-25,250 if it holds above 24,800.",
      time: "11 hours ago",
      category: "Technical Analysis",
      sentiment: "positive",
      source: "Economic Times",
      isBreaking: false,
      relatedStocks: ["NIFTY", "UNOMINDA", "LUPIN"]
    },
    {
      id: "news002",
      title: "IPO Calendar: Another busy week for IPOs as 10 companies to raise nearly Rs 1,200 crore",
      summary: "The Indian primary market is set for a busy week with 10 companies launching IPOs, aiming to raise over Rs 1,190 crore.",
      time: "13 hours ago",
      category: "IPO",
      sentiment: "positive",
      source: "MoneyControl",
      isBreaking: true,
      relatedStocks: []
    },
    {
      id: "news003",
      title: "Indian equities drop as investors book profits amid US tariff concerns",
      summary: "Indian equities closed lower on Friday, ending a six-day rally due to profit booking and concerns over impending US tariffs.",
      time: "17 hours ago",
      category: "Market News",
      sentiment: "negative",
      source: "Reuters",
      isBreaking: false,
      relatedStocks: ["NIFTY", "SENSEX"]
    },
    {
      id: "news004",
      title: "RBI keeps repo rate unchanged at 6.5% in August policy review",
      summary: "The Reserve Bank of India maintains status quo on policy rates, citing inflation concerns and growth stability.",
      time: "2 hours ago",
      category: "Policy",
      sentiment: "neutral",
      source: "PTI",
      isBreaking: true,
      relatedStocks: ["BANKNIFTY"]
    },
    {
      id: "news005",
      title: "Reliance Industries Q1 results: Net profit rises 12% to Rs 18,951 crore",
      summary: "RIL reports strong quarterly results driven by robust performance in retail and digital services segments.",
      time: "4 hours ago",
      category: "Earnings",
      sentiment: "positive",
      source: "Economic Times",
      isBreaking: false,
      relatedStocks: ["RELIANCE"]
    },
    {
      id: "news006",
      title: "GST exemption could take a toll on insurers health",
      summary: "If GST exemptions remove input tax credits, insurers will have to bear additional expenses in protection products.",
      time: "23.5 hours ago",
      category: "Policy",
      sentiment: "neutral",
      source: "Business Standard",
      isBreaking: false,
      relatedStocks: []
    }
  ]
};

// Popular Indian stocks for enhanced search
const popularStocks = [
  'RELIANCE', 'TCS', 'INFY', 'HDFCBANK', 'ICICIBANK', 'BHARTIARTL', 'SBIN', 'ITC',
  'LT', 'HCLTECH', 'BAJFINANCE', 'ASIANPAINT', 'MARUTI', 'KOTAKBANK', 'HINDUNILVR',
  'AXISBANK', 'TECHM', 'SUNPHARMA', 'ULTRACEMCO', 'WIPRO', 'NESTLEIND', 'POWERGRID',
  'NTPC', 'TATAMOTORS', 'JSWSTEEL', 'INDUSINDBK', 'BAJAJFINSV', 'ONGC', 'GRASIM',
  'COALINDIA', 'TITAN', 'DRREDDY', 'EICHERMOT', 'BRITANNIA', 'ADANIPORTS', 'HEROMOTOCO'
];

// Application State
let applicationState = {
  isLoggedIn: false,
  currentUser: 'Pro Trader',
  watchlist: [],
  notifications: [],
  newsUpdateInterval: null,
  priceUpdateInterval: null,
  currentSection: 'overview',
  marketStatus: 'CLOSED',
  miniCharts: {}
};

// Professional Application Controller
class NeuralStocksApp {
  constructor() {
    this.init();
  }

  init() {
    console.log('🧠 NeuralStocks Pro initializing...');
    this.setupEventListeners();
    this.initializeProfessionalComponents();
    this.showLandingPage();
  }

  setupEventListeners() {
    // Login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => this.handleLogin(e));
    }

    // Logout
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => this.handleLogout());
    }

    // Navigation
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const section = item.dataset.section;
        this.navigateToSection(section);
      });
    });

    // Sidebar toggle
    const sidebarToggle = document.getElementById('sidebar-toggle');
    if (sidebarToggle) {
      sidebarToggle.addEventListener('click', () => this.toggleSidebar());
    }

    // AI Prediction
    const predictBtn = document.getElementById('predict-btn-pro');
    if (predictBtn) {
      predictBtn.addEventListener('click', () => this.generateAIPrediction());
    }

    // Stock search with suggestions
    const stockSearch = document.getElementById('stock-search-pro');
    if (stockSearch) {
      stockSearch.addEventListener('input', (e) => this.handleStockSearch(e));
      stockSearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') this.generateAIPrediction();
      });
    }

    // Global search
    const globalSearch = document.getElementById('global-search');
    if (globalSearch) {
      globalSearch.addEventListener('input', (e) => this.handleGlobalSearch(e));
    }

    // Header actions
    const refreshBtn = document.getElementById('refresh-btn');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => this.refreshData());
    }

    const notificationsBtn = document.getElementById('notifications-btn');
    if (notificationsBtn) {
      notificationsBtn.addEventListener('click', () => this.showNotifications());
    }

    // Breaking news close
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('breaking-close')) {
        this.closeBreakingNews();
      }
    });

    // News category filter
    const newsFilter = document.getElementById('news-category-filter');
    if (newsFilter) {
      newsFilter.addEventListener('change', (e) => this.filterNews(e.target.value));
    }
  }

  initializeProfessionalComponents() {
    this.initializeNotificationSystem();
    this.checkBreakingNews();
  }

  initializeCharts() {
    // Initialize mini charts for indices - only when dashboard is shown
    const indices = ['nifty', 'sensex', 'banknifty'];
    indices.forEach(index => {
      const canvas = document.getElementById(`${index}-mini-chart`);
      if (canvas) {
        this.createMiniChart(canvas, professionalMarketData.indices[`${index}50`] || professionalMarketData.indices[index]);
      }
    });
  }

  createMiniChart(canvas, indexData) {
    const ctx = canvas.getContext('2d');
    const chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['', '', '', '', ''],
        datasets: [{
          data: indexData.chartData,
          borderColor: indexData.change >= 0 ? '#1FB8CD' : '#DB4545',
          backgroundColor: indexData.change >= 0 ? 'rgba(31, 184, 205, 0.1)' : 'rgba(219, 69, 69, 0.1)',
          borderWidth: 2,
          pointRadius: 0,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: { display: false },
          y: { display: false }
        },
        interaction: { intersect: false },
        animation: {
          duration: 750,
          easing: 'easeInOutQuart'
        }
      }
    });
    
    applicationState.miniCharts[canvas.id] = chart;
  }

  initializeNotificationSystem() {
    applicationState.notifications = [
      {
        id: 1,
        title: 'Market Alert',
        message: 'Nifty approaching resistance at 25,000',
        type: 'info',
        time: new Date().toLocaleTimeString(),
        read: false
      },
      {
        id: 2,
        title: 'AI Prediction',
        message: 'RELIANCE shows bullish signals for next week',
        type: 'success',
        time: new Date().toLocaleTimeString(),
        read: false
      },
      {
        id: 3,
        title: 'Breaking News',
        message: 'RBI policy decision announced',
        type: 'error',
        time: new Date().toLocaleTimeString(),
        read: false
      }
    ];
    
    this.updateNotificationBadge();
  }

  checkBreakingNews() {
    const breakingNews = professionalMarketData.liveNews.find(news => news.isBreaking);
    if (breakingNews && Math.random() > 0.7) {
      setTimeout(() => {
        this.showBreakingNews(breakingNews);
      }, 2000);
    }
  }

  showBreakingNews(news) {
    const alertDiv = document.getElementById('breaking-news-alert');
    const textSpan = alertDiv.querySelector('.breaking-text');
    
    if (alertDiv && textSpan) {
      textSpan.textContent = news.title;
      alertDiv.classList.remove('hidden');
      
      // Auto hide after 10 seconds
      setTimeout(() => {
        this.closeBreakingNews();
      }, 10000);
    }
  }

  closeBreakingNews() {
    const alertDiv = document.getElementById('breaking-news-alert');
    if (alertDiv) {
      alertDiv.classList.add('hidden');
    }
  }

  handleLogin(e) {
    e.preventDefault();
    console.log('🔐 Processing login...');
    
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    
    if (!usernameInput || !passwordInput) {
      console.error('Login form elements not found');
      return;
    }
    
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    
    // Simple validation
    if (!username || !password) {
      this.showToast('Please enter both username and password', 'error');
      return;
    }
    
    const submitBtn = e.target.querySelector('.btn-pro--primary');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    
    // Show loading state
    btnText.textContent = 'Authenticating...';
    btnLoader.classList.remove('hidden');
    submitBtn.disabled = true;
    
    // Simulate authentication with shorter timeout
    setTimeout(() => {
      console.log('✅ Login successful');
      applicationState.isLoggedIn = true;
      this.transitionToDashboard();
    }, 1500);
  }

  transitionToDashboard() {
    console.log('🚀 Transitioning to dashboard...');
    
    // Show loading overlay
    this.showLoadingOverlay();
    
    setTimeout(() => {
      this.showDashboard();
    }, 2000);
  }

  handleLogout() {
    applicationState.isLoggedIn = false;
    this.clearIntervals();
    this.showLandingPage();
    this.showToast('Logged out successfully', 'info');
  }

  showLandingPage() {
    console.log('📄 Showing landing page...');
    const landingPage = document.getElementById('landing-page');
    const dashboard = document.getElementById('dashboard');
    
    if (landingPage && dashboard) {
      dashboard.classList.add('hidden');
      landingPage.classList.remove('hidden');
      
      // Reset login form
      const loginForm = document.getElementById('login-form');
      if (loginForm) {
        loginForm.reset();
        const submitBtn = loginForm.querySelector('.btn-pro--primary');
        if (submitBtn) {
          const btnText = submitBtn.querySelector('.btn-text');
          const btnLoader = submitBtn.querySelector('.btn-loader');
          
          if (btnText) btnText.textContent = 'Access Dashboard';
          if (btnLoader) btnLoader.classList.add('hidden');
          submitBtn.disabled = false;
        }
      }
    }
  }

  showDashboard() {
    console.log('🏢 Loading professional dashboard...');
    
    const landingPage = document.getElementById('landing-page');
    const dashboard = document.getElementById('dashboard');
    
    if (landingPage && dashboard) {
      landingPage.classList.add('hidden');
      dashboard.classList.remove('hidden');
      
      // Initialize dashboard components
      setTimeout(() => {
        this.populateDashboardData();
        this.initializeCharts();
        this.startRealTimeUpdates();
        this.startNewsTicker();
        this.hideLoadingOverlay();
        
        console.log('✨ Dashboard loaded successfully');
        this.showToast('Welcome to NeuralStocks Pro!', 'success');
      }, 500);
    }
  }

  showLoadingOverlay() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
      overlay.classList.remove('hidden');
    }
  }

  hideLoadingOverlay() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
      overlay.classList.add('hidden');
    }
  }

  populateDashboardData() {
    console.log('📊 Populating professional dashboard data...');
    
    this.updateMarketIndices();
    this.populateStockLists();
    this.populateNewsHub();
    this.populateTrendingStocks();
    this.updateMarketStatus();
  }

  updateMarketIndices() {
    // Update Nifty
    this.updateIndexCard('nifty', professionalMarketData.indices.nifty50);
    this.updateIndexCard('sensex', professionalMarketData.indices.sensex);
    this.updateIndexCard('banknifty', professionalMarketData.indices.banknifty);
  }

  updateIndexCard(indexKey, data) {
    const valueEl = document.getElementById(`${indexKey}-value`);
    const changeEl = document.getElementById(`${indexKey}-change`);
    
    if (valueEl && changeEl) {
      valueEl.textContent = `₹${data.value.toLocaleString()}`;
      
      const changeClass = data.change >= 0 ? 'positive' : 'negative';
      const changeSymbol = data.change >= 0 ? '↗' : '↓';
      const changeSign = data.change >= 0 ? '+' : '';
      
      changeEl.className = `index-change-pro ${changeClass}`;
      changeEl.innerHTML = `
        <span class="change-arrow">${changeSymbol}</span>
        <span class="change-value">${changeSign}₹${Math.abs(data.change)}</span>
        <span class="change-percent">(${changeSign}${Math.abs(data.changePercent)}%)</span>
      `;
      
      // Add animation effect
      valueEl.style.animation = 'none';
      setTimeout(() => {
        valueEl.style.animation = 'pulse 0.5s ease';
      }, 10);
    }
  }

  populateStockLists() {
    this.populateStockList('top-gainers-pro', professionalMarketData.topGainers, 'gainer');
    this.populateStockList('top-losers-pro', professionalMarketData.topLosers, 'loser');
  }

  populateStockList(containerId, stocks, type) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    stocks.forEach((stock, index) => {
      const stockElement = this.createProfessionalStockItem(stock, type, index);
      container.appendChild(stockElement);
    });
  }

  createProfessionalStockItem(stock, type, index) {
    const div = document.createElement('div');
    div.className = 'stock-item-pro';
    div.style.animationDelay = `${index * 0.1}s`;
    
    const changeClass = type === 'gainer' ? 'positive' : 'negative';
    const changeSymbol = type === 'gainer' ? '+' : '';
    
    div.innerHTML = `
      <div class="stock-info-pro">
        <div class="stock-symbol">${stock.symbol}</div>
        <div class="stock-name">${stock.name}</div>
      </div>
      <div class="stock-metrics-pro">
        <div class="stock-price-pro">₹${stock.price.toLocaleString()}</div>
        <div class="stock-change-pro ${changeClass}">
          ${changeSymbol}₹${Math.abs(stock.change)} (${changeSymbol}${Math.abs(stock.changePercent)}%)
        </div>
      </div>
    `;
    
    // Add click handler for watchlist
    div.addEventListener('click', () => this.addToWatchlist(stock));
    
    return div;
  }

  populateNewsHub() {
    const newsFeed = document.getElementById('news-feed-pro');
    if (!newsFeed) return;
    
    newsFeed.innerHTML = '';
    
    professionalMarketData.liveNews.slice(0, 6).forEach((news, index) => {
      const newsElement = this.createProfessionalNewsItem(news, index);
      newsFeed.appendChild(newsElement);
    });
  }

  createProfessionalNewsItem(news, index) {
    const div = document.createElement('div');
    div.className = `news-item-pro ${news.isBreaking ? 'breaking' : ''}`;
    div.style.animationDelay = `${index * 0.1}s`;
    
    div.innerHTML = `
      <div class="news-header-pro">
        <div class="news-time-pro">${news.time}</div>
      </div>
      <h4 class="news-title-pro">${news.isBreaking ? '🚨 ' : ''}${news.title}</h4>
      <p class="news-summary-pro">${news.summary}</p>
      <div class="news-footer-pro">
        <span class="news-category-pro">${news.category}</span>
        <span class="news-sentiment-pro ${news.sentiment}">${news.sentiment.toUpperCase()}</span>
      </div>
    `;
    
    div.addEventListener('click', () => {
      this.showToast(`Opening: ${news.title}`, 'info');
    });
    
    return div;
  }

  populateTrendingStocks() {
    const trendingGrid = document.getElementById('trending-stocks-pro');
    if (!trendingGrid) return;
    
    trendingGrid.innerHTML = '';
    
    professionalMarketData.trendingStocks.forEach((stock, index) => {
      const trendingElement = this.createTrendingStockItem(stock, index);
      trendingGrid.appendChild(trendingElement);
    });
  }

  createTrendingStockItem(stock, index) {
    const div = document.createElement('div');
    div.className = 'trending-item';
    div.style.animationDelay = `${index * 0.1}s`;
    
    div.innerHTML = `
      <div class="trending-symbol">${stock.symbol}</div>
      <div class="trending-price">₹${stock.price.toLocaleString()}</div>
      <div class="heat-indicator ${stock.heatLevel}"></div>
    `;
    
    div.addEventListener('click', () => this.addToWatchlist(stock));
    
    return div;
  }

  startRealTimeUpdates() {
    console.log('🔴 Starting real-time market updates...');
    
    // Update prices every 5 seconds
    applicationState.priceUpdateInterval = setInterval(() => {
      this.simulateRealTimeData();
    }, 5000);
    
    // Update news every 30 seconds
    applicationState.newsUpdateInterval = setInterval(() => {
      this.updateNewsContent();
    }, 30000);
  }

  simulateRealTimeData() {
    if (!applicationState.isLoggedIn) return;
    
    // Simulate market indices updates
    Object.keys(professionalMarketData.indices).forEach(key => {
      const index = professionalMarketData.indices[key];
      const fluctuation = (Math.random() - 0.5) * 0.02; // ±1%
      
      index.value *= (1 + fluctuation);
      index.change += index.value * fluctuation;
      index.changePercent = (index.change / (index.value - index.change)) * 100;
      
      // Update chart data
      index.chartData.shift();
      index.chartData.push(index.value);
    });
    
    // Simulate stock price updates
    const allStocks = [
      ...professionalMarketData.topGainers,
      ...professionalMarketData.topLosers,
      ...professionalMarketData.trendingStocks
    ];
    
    allStocks.forEach(stock => {
      const fluctuation = (Math.random() - 0.5) * 0.03; // ±1.5%
      stock.price *= (1 + fluctuation);
      if (stock.change !== undefined) {
        stock.change += stock.price * fluctuation;
        stock.changePercent = (stock.change / (stock.price - stock.change)) * 100;
      }
    });
    
    // Update UI
    this.updateMarketIndices();
    this.populateStockLists();
    this.populateTrendingStocks();
    
    // Update mini charts
    this.updateMiniCharts();
  }

  updateMiniCharts() {
    Object.keys(applicationState.miniCharts).forEach(chartId => {
      const chart = applicationState.miniCharts[chartId];
      const indexKey = chartId.replace('-mini-chart', '');
      const indexData = professionalMarketData.indices[`${indexKey}50`] || professionalMarketData.indices[indexKey];
      
      if (chart && indexData) {
        chart.data.datasets[0].data = indexData.chartData;
        chart.data.datasets[0].borderColor = indexData.change >= 0 ? '#1FB8CD' : '#DB4545';
        chart.data.datasets[0].backgroundColor = indexData.change >= 0 ? 'rgba(31, 184, 205, 0.1)' : 'rgba(219, 69, 69, 0.1)';
        chart.update('none');
      }
    });
  }

  startNewsTicker() {
    const tickerContent = document.getElementById('ticker-content');
    if (!tickerContent) return;
    
    const newsItems = professionalMarketData.liveNews
      .map(news => `${news.title} • `)
      .join('');
    
    tickerContent.innerHTML = `
      <span class="ticker-item">${newsItems}</span>
      <span class="ticker-item">${newsItems}</span>
    `;
  }

  updateNewsContent() {
    // Simulate new news arrival
    if (Math.random() > 0.7) {
      const newNews = {
        id: `news${Date.now()}`,
        title: `Market Update: ${['Nifty', 'Sensex', 'Bank Nifty'][Math.floor(Math.random() * 3)]} shows ${Math.random() > 0.5 ? 'positive' : 'negative'} momentum`,
        summary: "Real-time market analysis shows significant trading activity in key sectors.",
        time: "Just now",
        category: "Market Update",
        sentiment: Math.random() > 0.5 ? "positive" : "negative",
        source: "NeuralStocks AI",
        isBreaking: Math.random() > 0.8,
        relatedStocks: []
      };
      
      professionalMarketData.liveNews.unshift(newNews);
      this.populateNewsHub();
      
      if (newNews.isBreaking) {
        this.showBreakingNews(newNews);
      }
      
      // Update ticker
      this.startNewsTicker();
    }
  }

  updateMarketStatus() {
    const statusEl = document.getElementById('market-status');
    if (statusEl) {
      const now = new Date();
      const hour = now.getHours();
      const isMarketOpen = (hour >= 9 && hour < 16) && (now.getDay() >= 1 && now.getDay() <= 5);
      
      const statusDot = statusEl.querySelector('.status-dot');
      const statusText = statusEl.querySelector('.status-text');
      
      if (isMarketOpen) {
        statusDot.classList.add('open');
        statusText.textContent = 'MARKET OPEN';
        applicationState.marketStatus = 'OPEN';
      } else {
        statusDot.classList.remove('open');
        statusText.textContent = 'MARKET CLOSED';
        applicationState.marketStatus = 'CLOSED';
      }
    }
  }

  handleStockSearch(e) {
    const query = e.target.value.toUpperCase();
    const suggestionsDiv = document.getElementById('search-suggestions');
    
    if (!query || !suggestionsDiv) {
      if (suggestionsDiv) suggestionsDiv.style.display = 'none';
      return;
    }
    
    const matches = popularStocks.filter(stock => 
      stock.includes(query)
    ).slice(0, 8);
    
    if (matches.length > 0) {
      suggestionsDiv.innerHTML = matches
        .map(stock => `<div class="suggestion-item" data-symbol="${stock}">${stock}</div>`)
        .join('');
      
      suggestionsDiv.style.display = 'block';
      
      // Add click handlers
      suggestionsDiv.querySelectorAll('.suggestion-item').forEach(item => {
        item.addEventListener('click', () => {
          e.target.value = item.dataset.symbol;
          suggestionsDiv.style.display = 'none';
        });
      });
    } else {
      suggestionsDiv.style.display = 'none';
    }
  }

  generateAIPrediction() {
    const searchInput = document.getElementById('stock-search-pro');
    const modelSelector = document.getElementById('model-selector');
    const timeframeSelector = document.getElementById('timeframe-selector');
    const predictBtn = document.getElementById('predict-btn-pro');
    const resultDiv = document.getElementById('prediction-result-pro');
    
    if (!searchInput || !searchInput.value.trim()) {
      this.showToast('Please enter a stock symbol', 'error');
      return;
    }
    
    const symbol = searchInput.value.trim().toUpperCase();
    const model = modelSelector ? modelSelector.value : 'lstm';
    const timeframe = timeframeSelector ? timeframeSelector.value : '1m';
    
    // Show loading state
    const btnText = predictBtn.querySelector('.btn-text');
    const btnLoader = predictBtn.querySelector('.btn-loader');
    
    if (btnText) btnText.textContent = 'Analyzing Neural Networks...';
    if (btnLoader) btnLoader.classList.remove('hidden');
    predictBtn.disabled = true;
    
    // Hide suggestions
    const suggestions = document.getElementById('search-suggestions');
    if (suggestions) suggestions.style.display = 'none';
    
    setTimeout(() => {
      const prediction = this.generateAdvancedPrediction(symbol, model, timeframe);
      this.displayPredictionResult(prediction);
      
      // Reset button
      if (btnText) btnText.textContent = 'Generate AI Prediction';
      if (btnLoader) btnLoader.classList.add('hidden');
      predictBtn.disabled = false;
      
      if (resultDiv) {
        resultDiv.classList.remove('hidden');
        resultDiv.scrollIntoView({ behavior: 'smooth' });
      }
    }, 3000);
  }

  generateAdvancedPrediction(symbol, model, timeframe) {
    const basePrice = Math.random() * 3000 + 200;
    const isPositive = Math.random() > 0.3;
    const confidenceBase = Math.random() * 25 + 70; // 70-95%
    const volatility = Math.random() * 0.2 + 0.05; // 5-25%
    
    const timeframeMultiplier = {
      '1d': 0.5,
      '1w': 1.5,
      '1m': 3.0,
      '3m': 8.0
    };
    
    const modelAccuracy = {
      'lstm': 0.95,
      'random-forest': 0.88,
      'ensemble': 0.92,
      'transformer': 0.97
    };
    
    const multiplier = timeframeMultiplier[timeframe] || 3.0;
    const accuracy = modelAccuracy[model] || 0.90;
    
    const maxReturn = 20 * multiplier;
    const returnPercent = isPositive ? 
      Math.random() * maxReturn + 2 : 
      -(Math.random() * (maxReturn * 0.6) + 1);
    
    const targetPrice = basePrice * (1 + returnPercent / 100);
    const confidence = Math.min(95, confidenceBase * accuracy);
    
    const riskLevel = Math.abs(returnPercent) > 15 ? 'High' : 
                     Math.abs(returnPercent) > 8 ? 'Medium' : 'Low';
    
    return {
      symbol,
      model: model.toUpperCase().replace('-', ' '),
      timeframe,
      currentPrice: basePrice,
      targetPrice: targetPrice,
      expectedReturn: returnPercent.toFixed(2),
      confidence: Math.round(confidence),
      riskLevel,
      volatility: (volatility * 100).toFixed(1),
      direction: isPositive ? 'up' : 'down',
      analysis: this.generateAIAnalysis(symbol, model, isPositive, returnPercent),
      technicalFactors: this.generateTechnicalFactors(isPositive),
      fundamentalFactors: this.generateFundamentalFactors(isPositive),
      marketSentiment: isPositive ? 'Bullish' : 'Bearish',
      supportLevel: (basePrice * 0.95).toFixed(2),
      resistanceLevel: (basePrice * 1.05).toFixed(2)
    };
  }

  generateAIAnalysis(symbol, model, isPositive, returnPercent) {
    const modelDescriptions = {
      'lstm': 'Long Short-Term Memory neural network',
      'random-forest': 'Random Forest ensemble algorithm',
      'ensemble': 'Multi-model ensemble approach',
      'transformer': 'Advanced Transformer architecture'
    };
    
    const bullishAnalyses = [
      `${modelDescriptions[model]} analysis indicates strong upward momentum for ${symbol} with favorable risk-adjusted returns expected.`,
      `Advanced pattern recognition shows ${symbol} breaking key resistance levels with increasing volume confirmation.`,
      `Multi-timeframe analysis suggests ${symbol} is entering a bullish phase supported by technical and fundamental convergence.`
    ];
    
    const bearishAnalyses = [
      `${modelDescriptions[model]} signals indicate potential downward pressure on ${symbol} due to deteriorating market conditions.`,
      `Risk assessment models show elevated volatility for ${symbol} with probability of price correction in selected timeframe.`,
      `Quantitative analysis suggests ${symbol} may face headwinds with multiple resistance factors identified.`
    ];
    
    const analyses = isPositive ? bullishAnalyses : bearishAnalyses;
    return analyses[Math.floor(Math.random() * analyses.length)];
  }

  generateTechnicalFactors(isPositive) {
    const bullishFactors = [
      'Golden Cross Formation', 'Volume Breakout', 'RSI Oversold Recovery',
      'MACD Bullish Divergence', 'Support Level Bounce', 'Ascending Triangle'
    ];
    
    const bearishFactors = [
      'Death Cross Pattern', 'Volume Decline', 'RSI Overbought',
      'MACD Bearish Divergence', 'Resistance Rejection', 'Descending Triangle'
    ];
    
    const factors = isPositive ? bullishFactors : bearishFactors;
    return factors.slice(0, 3 + Math.floor(Math.random() * 2));
  }

  generateFundamentalFactors(isPositive) {
    const bullishFactors = [
      'Earnings Growth', 'Revenue Expansion', 'Sector Momentum',
      'Market Share Gain', 'Cost Optimization', 'Innovation Pipeline'
    ];
    
    const bearishFactors = [
      'Earnings Decline', 'Revenue Pressure', 'Sector Headwinds',
      'Competition Intensity', 'Rising Costs', 'Regulatory Concerns'
    ];
    
    const factors = isPositive ? bullishFactors : bearishFactors;
    return factors.slice(0, 2 + Math.floor(Math.random() * 2));
  }

  displayPredictionResult(prediction) {
    const resultDiv = document.getElementById('prediction-result-pro');
    if (!resultDiv) return;
    
    const confidenceColor = prediction.confidence > 80 ? '#1FB8CD' : 
                           prediction.confidence > 60 ? '#FFC185' : '#B4413C';
    
    const returnColor = parseFloat(prediction.expectedReturn) >= 0 ? '#1FB8CD' : '#DB4545';
    const riskColor = prediction.riskLevel === 'Low' ? '#1FB8CD' : 
                     prediction.riskLevel === 'Medium' ? '#FFC185' : '#B4413C';
    
    resultDiv.innerHTML = `
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 24px;">
        <div style="text-align: center; padding: 20px; background: var(--color-background); border-radius: 12px; border: 2px solid ${confidenceColor};">
          <h3 style="margin: 0 0 8px 0; color: var(--color-text);">AI Confidence</h3>
          <div style="font-size: 2rem; font-weight: bold; color: ${confidenceColor};">${prediction.confidence}%</div>
          <div style="font-size: 0.8rem; color: var(--color-text-secondary);">${prediction.model} Model</div>
        </div>
        
        <div style="text-align: center; padding: 20px; background: var(--color-background); border-radius: 12px; border: 2px solid ${returnColor};">
          <h3 style="margin: 0 0 8px 0; color: var(--color-text);">Expected Return</h3>
          <div style="font-size: 2rem; font-weight: bold; color: ${returnColor};">${prediction.expectedReturn}%</div>
          <div style="font-size: 0.8rem; color: var(--color-text-secondary);">${prediction.timeframe.toUpperCase()} Target</div>
        </div>
      </div>
      
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 24px;">
        <div>
          <strong>Current Price:</strong><br>
          <span style="font-size: 1.2rem; color: var(--color-text);">₹${prediction.currentPrice.toLocaleString()}</span>
        </div>
        <div>
          <strong>Target Price:</strong><br>
          <span style="font-size: 1.2rem; color: ${returnColor};">₹${prediction.targetPrice.toLocaleString()}</span>
        </div>
        <div>
          <strong>Risk Level:</strong><br>
          <span style="color: ${riskColor}; font-weight: bold;">${prediction.riskLevel}</span>
        </div>
        <div>
          <strong>Volatility:</strong><br>
          <span style="color: var(--color-text);">${prediction.volatility}%</span>
        </div>
      </div>
      
      <div style="background: var(--color-bg-1); padding: 16px; border-radius: 8px; margin-bottom: 20px;">
        <strong>🧠 AI Analysis (${prediction.model}):</strong><br>
        <p style="margin: 8px 0; line-height: 1.5;">${prediction.analysis}</p>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 16px;">
          <div>
            <strong>📊 Technical Factors:</strong>
            <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px;">
              ${prediction.technicalFactors.map(factor => 
                `<span style="background: var(--color-secondary); padding: 4px 8px; border-radius: 4px; font-size: 0.7rem;">${factor}</span>`
              ).join('')}
            </div>
          </div>
          
          <div>
            <strong>💼 Fundamental Factors:</strong>
            <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px;">
              ${prediction.fundamentalFactors.map(factor => 
                `<span style="background: var(--color-secondary); padding: 4px 8px; border-radius: 4px; font-size: 0.7rem;">${factor}</span>`
              ).join('')}
            </div>
          </div>
        </div>
      </div>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; margin-bottom: 20px; font-size: 0.9rem;">
        <div><strong>Market Sentiment:</strong> <span style="color: ${returnColor};">${prediction.marketSentiment}</span></div>
        <div><strong>Support:</strong> ₹${prediction.supportLevel}</div>
        <div><strong>Resistance:</strong> ₹${prediction.resistanceLevel}</div>
      </div>
      
      <div style="display: flex; gap: 12px; justify-content: center; margin-top: 20px;">
        <button class="btn-pro btn-pro--primary btn-pro--sm" onclick="neuralStocksApp.addToWatchlist({symbol: '${prediction.symbol}', name: '${prediction.symbol}', price: ${prediction.currentPrice}})">
          Add to Watchlist
        </button>
        <button class="btn-pro btn-pro--outline btn-pro--sm" onclick="neuralStocksApp.setPriceAlert('${prediction.symbol}', ${prediction.targetPrice})">
          Set Price Alert
        </button>
      </div>
    `;
  }

  addToWatchlist(stock) {
    const exists = applicationState.watchlist.find(item => item.symbol === stock.symbol);
    
    if (!exists) {
      applicationState.watchlist.push({
        symbol: stock.symbol,
        name: stock.name || stock.symbol,
        price: stock.price,
        addedAt: new Date().toLocaleString(),
        alertPrice: null
      });
      
      this.showToast(`${stock.symbol} added to watchlist`, 'success');
    } else {
      this.showToast(`${stock.symbol} is already in watchlist`, 'info');
    }
  }

  setPriceAlert(symbol, targetPrice) {
    const watchlistItem = applicationState.watchlist.find(item => item.symbol === symbol);
    
    if (watchlistItem) {
      watchlistItem.alertPrice = targetPrice;
      this.showToast(`Price alert set for ${symbol} at ₹${targetPrice.toLocaleString()}`, 'success');
    } else {
      this.addToWatchlist({ symbol, name: symbol, price: targetPrice });
      this.setPriceAlert(symbol, targetPrice);
    }
  }

  navigateToSection(section) {
    applicationState.currentSection = section;
    
    // Update active navigation
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
    });
    
    const activeNavItem = document.querySelector(`[data-section="${section}"]`);
    if (activeNavItem) {
      activeNavItem.classList.add('active');
    }
    
    // Update page title
    const pageTitle = document.getElementById('page-title');
    const currentSection = document.getElementById('current-section');
    
    const sectionTitles = {
      overview: 'Market Overview',
      predictions: 'AI Predictions',
      watchlist: 'Watchlist',
      analytics: 'Analytics',
      news: 'News Hub',
      alerts: 'Price Alerts'
    };
    
    if (pageTitle) pageTitle.textContent = sectionTitles[section] || 'Dashboard';
    if (currentSection) currentSection.textContent = sectionTitles[section] || section;
    
    // Handle section-specific actions
    switch (section) {
      case 'predictions':
        const stockSearch = document.getElementById('stock-search-pro');
        if (stockSearch) {
          stockSearch.focus();
          stockSearch.select();
        }
        break;
        
      case 'watchlist':
        this.showWatchlistSection();
        break;
        
      case 'news':
        const newsWidget = document.getElementById('news-hub-widget');
        if (newsWidget) {
          newsWidget.scrollIntoView({ behavior: 'smooth' });
        }
        break;
    }
  }

  showWatchlistSection() {
    if (applicationState.watchlist.length === 0) {
      this.showToast('Your watchlist is empty. Add stocks to get started!', 'info');
      return;
    }
    
    const watchlistHtml = applicationState.watchlist.map(stock => 
      `• ${stock.symbol} - ₹${stock.price.toLocaleString()} ${stock.alertPrice ? `(Alert: ₹${stock.alertPrice.toLocaleString()})` : ''}`
    ).join('\n');
    
    this.showToast(`Your Watchlist (${applicationState.watchlist.length} items):\n\n${watchlistHtml}`, 'info');
  }

  toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
      sidebar.classList.toggle('collapsed');
    }
  }

  handleGlobalSearch(e) {
    const query = e.target.value.toLowerCase();
    if (query.length < 2) return;
    
    // Simple search implementation
    console.log('🔍 Global search:', query);
    
    // In a real implementation, this would search across stocks, news, etc.
    if (query.includes('news')) {
      this.navigateToSection('news');
    } else if (query.includes('predict')) {
      this.navigateToSection('predictions');
    } else if (popularStocks.some(stock => stock.toLowerCase().includes(query))) {
      this.navigateToSection('predictions');
      setTimeout(() => {
        const stockSearch = document.getElementById('stock-search-pro');
        if (stockSearch) {
          stockSearch.value = query.toUpperCase();
        }
      }, 500);
    }
  }

  refreshData() {
    this.showToast('Refreshing market data...', 'info');
    
    // Simulate data refresh
    setTimeout(() => {
      this.simulateRealTimeData();
      this.populateNewsHub();
      this.updateMarketStatus();
      
      this.showToast('Market data updated successfully', 'success');
    }, 1000);
    
    // Add refresh animation
    const refreshBtn = document.getElementById('refresh-btn');
    if (refreshBtn) {
      refreshBtn.style.animation = 'spin 1s linear';
      setTimeout(() => {
        refreshBtn.style.animation = '';
      }, 1000);
    }
  }

  showNotifications() {
    const unreadCount = applicationState.notifications.filter(n => !n.read).length;
    
    if (unreadCount === 0) {
      this.showToast('No new notifications', 'info');
      return;
    }
    
    const notificationsList = applicationState.notifications
      .filter(n => !n.read)
      .map(n => `${n.type.toUpperCase()}: ${n.title} - ${n.message}`)
      .join('\n');
    
    this.showToast(`Notifications (${unreadCount}):\n\n${notificationsList}`, 'info');
    
    // Mark as read
    applicationState.notifications.forEach(n => n.read = true);
    this.updateNotificationBadge();
  }

  updateNotificationBadge() {
    const badge = document.querySelector('.notification-badge');
    const unreadCount = applicationState.notifications.filter(n => !n.read).length;
    
    if (badge) {
      if (unreadCount > 0) {
        badge.textContent = unreadCount;
        badge.style.display = 'block';
      } else {
        badge.style.display = 'none';
      }
    }
  }

  filterNews(category) {
    const newsItems = category === 'all' 
      ? professionalMarketData.liveNews 
      : professionalMarketData.liveNews.filter(news => news.category === category);
    
    const newsFeed = document.getElementById('news-feed-pro');
    if (!newsFeed) return;
    
    newsFeed.innerHTML = '';
    
    newsItems.slice(0, 6).forEach((news, index) => {
      const newsElement = this.createProfessionalNewsItem(news, index);
      newsFeed.appendChild(newsElement);
    });
    
    this.showToast(`Filtered news: ${category === 'all' ? 'All Categories' : category}`, 'info');
  }

  showToast(message, type = 'info', duration = 4000) {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    toast.innerHTML = `
      <div style="display: flex; align-items: start; gap: 12px;">
        <div style="font-size: 1.2rem;">
          ${type === 'success' ? '✅' : type === 'error' ? '❌' : type === 'warning' ? '⚠️' : 'ℹ️'}
        </div>
        <div style="flex: 1;">
          <div style="font-weight: 600; margin-bottom: 4px; color: var(--color-text);">
            ${type.toUpperCase()}
          </div>
          <div style="font-size: 0.9rem; color: var(--color-text-secondary); white-space: pre-line;">
            ${message}
          </div>
        </div>
        <button onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; color: var(--color-text-secondary); cursor: pointer; font-size: 1.2rem; padding: 0; margin: 0;">×</button>
      </div>
    `;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
      if (toast.parentElement) {
        toast.remove();
      }
    }, duration);
  }

  clearIntervals() {
    if (applicationState.priceUpdateInterval) {
      clearInterval(applicationState.priceUpdateInterval);
    }
    if (applicationState.newsUpdateInterval) {
      clearInterval(applicationState.newsUpdateInterval);
    }
  }
}

// Initialize the professional application
let neuralStocksApp;

document.addEventListener('DOMContentLoaded', function() {
  console.log('🧠 NeuralStocks Professional - Initializing...');
  neuralStocksApp = new NeuralStocksApp();
  
  // Global error handler
  window.addEventListener('error', function(e) {
    console.error('Application error:', e.error);
    if (neuralStocksApp) {
      neuralStocksApp.showToast('An error occurred. Please refresh the page.', 'error');
    }
  });
});

// PWA Service Worker Registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    // In a real implementation, you would register a service worker here
    console.log('🔧 PWA capabilities detected');
  });
}