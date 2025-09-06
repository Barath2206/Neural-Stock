const mongoose = require('mongoose');

const predictionSchema = new mongoose.Schema({
    symbol: {
        type: String,
        required: true,
        uppercase: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    currentPrice: {
        type: Number,
        required: true
    },
    predictedPrice: {
        type: Number,
        required: true
    },
    timeframe: {
        type: String,
        enum: ['1day', '1week', '1month', '3months', '6months', '1year'],
        required: true
    },
    confidence: {
        type: Number,
        min: 0,
        max: 100,
        required: true
    },
    algorithm: {
        type: String,
        enum: ['LSTM', 'RandomForest', 'LinearRegression', 'ARIMA', 'Ensemble'],
        required: true
    },
    factors: {
        technical: {
            rsi: Number,
            macd: Number,
            movingAverage: Number,
            bollingerBands: Number
        },
        fundamental: {
            pe: Number,
            pb: Number,
            roce: Number,
            debtToEquity: Number
        },
        market: {
            niftyCorrelation: Number,
            sectorPerformance: Number,
            marketSentiment: Number
        }
    },
    status: {
        type: String,
        enum: ['pending', 'active', 'expired', 'validated'],
        default: 'active'
    },
    expiryDate: {
        type: Date,
        required: true
    },
    actualPrice: Number,
    accuracy: Number,
    isValidated: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

// Index for performance
predictionSchema.index({ symbol: 1, userId: 1 });
predictionSchema.index({ expiryDate: 1 });
predictionSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Prediction', predictionSchema);