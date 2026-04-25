
const mongoose = require('mongoose');
const dotenv = require('dotenv');

const connectDB = async() => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Mongodb Connected");

    } catch(error) {
        console.error("Failed", error.message);
        process.exit(1)
    }

};

module.exports = connectDB
