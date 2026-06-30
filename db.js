const mongoose = require('mongoose');


let isConnected = false; 

const connectDB = async () => {
    
    if (isConnected) {
        console.log('=> Using existing database connection');
        return;
    }

    console.log('=> Creating fresh database connection');
    try {
        const db = await mongoose.connect(process.env.DB_CONNECTION_STRING);
        isConnected = db.connections[0].readyState;
        console.log('MongoDB connected successfully!');
    } catch (err) {
        console.error('MongoDB connection error:', err);
       
        if (process.env.NODE_ENV === 'production') {
            throw err; 
        }
    }
}

module.exports = connectDB;