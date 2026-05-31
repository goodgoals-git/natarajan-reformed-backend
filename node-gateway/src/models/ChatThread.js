const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
    role: {
        type: String,
        enum: ['user', 'assistant'],
        required: true
    },
    content: {
        type: String,
        required: true
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

const ChatThreadSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    threadId: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    title: {
        type: String,
        default: 'untitled thread'
    },
    groupName: {
        type: String,
        default: 'uncategorized',
        index: true
    },
    messages: [MessageSchema]
}, {
    timestamps: true // Automatically tracks 'createdAt' and 'updatedAt' structures
});

module.exports = mongoose.model('ChatThread', ChatThreadSchema);