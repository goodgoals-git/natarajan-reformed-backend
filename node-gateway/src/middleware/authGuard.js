const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ error: 'Access Denied: Missing cryptographic identity token.' });
        }

        const token = authHeader.split(' ')[1];
        const secret = process.env.JWT_SECRET || 'fallback-ultra-premium-secret-key';
        
        const verified = jwt.verify(token, secret);
        req.user = verified; // Appends { id: ... } to the request pipeline
        next();
    } catch (error) {
        return res.status(403).json({ error: 'Session Expired: Invalid or corrupt token validation.' });
    }
};