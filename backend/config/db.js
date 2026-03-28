const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.warn('Continuing without database connection. Please ensure MongoDB is running or update MONGO_URI in .env');
        // process.exit(1); // Removed so server doesn't crash
    }
};

module.exports = connectDB;
