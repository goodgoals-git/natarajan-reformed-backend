const cors = require('cors');

const corsOptions = {
    origin: (origin, callback) => {
        // Allows server-to-server tools/Puter backend requests or your specific GitHub Pages site
        const allowedOrigins = [
            'http://localhost:3000', // For your local frontend testing
            'http://localhost:5173', // Vite default port
            'https://yourusername.github.io' // Replace with your exact GitHub Pages URL
        ];
        
        if (!origin || allowedOrigins.indexOf(origin) !== -1) {
            callback(null, true);
        } else {
            callback(new Error('𐄂 Security Violation: Request blocked by NatarajanAI CORS Policy.'));
        }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
};

module.exports = cors(corsOptions);