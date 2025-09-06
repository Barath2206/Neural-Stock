const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    summary: {
        type: String,
        required: true
    },
    content: String,
    source: {
        type: String,
        required: true
    },
    url: String,
    category: {
        type: String,
        enum: ['market', 'stocks', 'economy', 'policy', 'earnings', 'ipo', 'mutual-funds'],
        default: 'market'
    },
    tags: [String],
    relatedStocks: [String],
    sentiment: {
        type: String,
        enum: ['positive', 'negative', 'neutral'],
        default: 'neutral'
    },
    publishedAt: {
        type: Date,
        required: true
    },
    isActive: {
        type: Boolean,
        default: true
    },
    views: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

// Index for better query performance
newsSchema.index({ publishedAt: -1 });
newsSchema.index({ category: 1 });
newsSchema.index({ relatedStocks: 1 });

module.exports = mongoose.model('News', newsSchema);