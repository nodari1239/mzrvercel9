const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: true 
    },
    content: { 
        type: String, 
        required: true 
    },
    imageData: { 
        type: Buffer, 
        required: true 
    },
    imageMimeType: { 
        type: String, 
        required: true 
    },
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User' 
    },
    createdAt: { 
        type: Date, 
        default: Date.now 
    },
    category: { 
        type: String, 
        enum: ['electronics', 'clothing', 'books', 'house-pets', 'other'],
        required: true 
    }


    
});

module.exports = mongoose.model('Post', postSchema);