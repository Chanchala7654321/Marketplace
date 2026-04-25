const express = require('express');
const connectDB = require('./config/db');
const dotenv = require('dotenv');
const authRoute = require('./routes/authRoute');
const productRoute = require('./routes/productRoute');
const cors = require('cors'); // Re-enable this!

// 1. Initialize dotenv BEFORE anything else
dotenv.config();

const app = express();

// 2. Connect to Database
connectDB();

// 3. Middleware
app.use(cors()); // Critical if you are connecting from a frontend
app.use(express.json());

// 4. Routes
app.use('/api/auth', authRoute);
app.use('/api/products', productRoute);


// 5. Start Server with a Fallback Port
const PORT = process.env.PORT || 5000; 
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});












































    // // Middleware
    // app.use(express.json()); // Parses incoming JSON requests
    // app.use(cors());         // Allows your frontend to talk to your backend
    
    
    
    
    // ////////////////////Connect to MongoDB
    // mongoose.connect(process.env.MONGO_URI)
    //   .then(() => console.log("✅ MongoDB Connected"))
    //   .catch(err => console.error("❌ Connection Error:", err));
    ///////////////////////////////////////////
    
    
    //                    // Routes (We will define these next)
    //                     app.get('/', (req, res) => res.send('Marketplace API is running...'));