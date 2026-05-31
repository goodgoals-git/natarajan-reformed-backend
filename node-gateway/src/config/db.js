const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Fallback to a local URI string if MONGO_URI isn't injected in Space settings yet
        const connURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/natarajanai';
        
        const conn = await mongoose.connect(connURI, {
            autoIndex: true, // Forces index creation for strict uniqueness constraints
        });
        
        console.log(`◉ MongoDB Connected Successfully: ${conn.connection.host}`);
    } catch (error) {
        console.error(`𐄂 MongoDB Connection Failure: ${error.message}`);
        process.exit(1); // Force-terminate container if data layer is dead
    }
};

module.exports = connectDB;