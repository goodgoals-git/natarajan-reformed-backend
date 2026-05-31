const express = require('express');
const connectDB = require('./config/db');
const corsPolicy = require('./middleware/corsPolicy');
const authRoutes = require('./routes/auth');
const chatRoutes = require('./routes/chats');

const app = express();

// Initialize MongoDB Atlas connection engine
connectDB();

// Global Middlewares
app.use(corsPolicy);
app.use(express.json());

// Main Route Allocations
app.use('/api/auth', authRoutes);
app.use('/api/chats', chatRoutes);

// Base Check endpoint
app.get('/', (req, res) => {
    res.status(200).json({ status: 'Online', engine: 'NatarajanAI Reformed Base Core' });
});

// Port Binding (Respects Hugging Face environment routing rules exactly)
const PORT = process.env.PORT || 7860;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 NatarajanAI Gateway Orchestrator actively monitoring traffic on public port ${PORT}`);
});