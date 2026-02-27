// Quick test: connect to MongoDB Atlas and exit
require('dotenv').config();
const mongoose = require('mongoose');

const uri = process.env.MONGODB_URI;
console.log('Connecting to MongoDB Atlas...');
console.log('URI prefix:', uri ? uri.substring(0, 40) + '...' : 'NOT SET');

mongoose.connect(uri, { dbName: 'nath-dental-care' })
    .then(() => {
        console.log('SUCCESS: Connected to MongoDB Atlas!');
        console.log('Database: nath-dental-care');
        return mongoose.connection.close();
    })
    .then(() => {
        console.log('Connection closed. TEST PASSED.');
        process.exit(0);
    })
    .catch((err) => {
        console.error('FAILED:', err.message);
        process.exit(1);
    });
