const mongoose = require('mongoose');

const stockSchema = new mongoose.Schema({
    symbol: {
        type: String,
        required: true,
        unique: true,
        uppercase: true
    },
    name: {
        type: String,
        required: true
    },
    exchange: {
        type: String,
        enum: ['NSE', 'BSE'],
        required: true
    },
    sector: {
        type: String,
        required: true
    },
    industry: String,
    marketCap: {
        type: Number,
        default: 0
    },
    currentPrice: {
        type: Number,
        required: true
    },
    previousClose: {
        type: Number,
        required: true
    },
    change: {
        type: Number,
        required: true
    },
    changePercent: {
        type: Number,
        required: true
    },
    dayHigh: Number,
    dayLow: Number,
    volume: Number,
    avgVolume: Number,
    pe: Number,
    pb: Number,
    roce: Number,
    roe: Number,
    dividendYield: Number,
    lastUpdated: {
        type: Date,
        default: Date.now
    },
    isActive: {
        type: Boolean,
        default: true
    },
    historicalPrices: [{
        date: Date,
        open: Number,
        high: Number,
        low: Number,
        close: Number,
        volume: Number
    }]
}, {
    timestamps: true
});

// Index for better query performance
stockSchema.index({ symbol: 1, exchange: 1 });
stockSchema.index({ changePercent: -1 });
stockSchema.index({ marketCap: -1 });

module.exports = mongoose.model('Stock', stockSchema);