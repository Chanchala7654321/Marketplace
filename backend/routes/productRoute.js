const express = require('express');
const router = express.Router();
const Product = require('../models/Product'); // Ensure the path is correct

// @route   POST api/products/add
// @desc    Add a new product or service listing
router.post('/add', async (req, res) => {
    try {
        const {
            name,
            detail,
            category,
            subcategory,
            country,
            state,
            city,
            area,
            price
        } = req.body;

        // 1. Create a new product instance with the data
        const newProduct = new Product({
            name,
            detail,
            category,
            subcategory,
            country,
            state,
            city,
            area,
            price
        });

        // 2. Save to Database
        const savedProduct = await newProduct.save();

        // 3. Return success response
        res.status(201).json({
            message: "Listing added successfully!",
            product: savedProduct
        });

    } catch (err) {
        console.error("Error adding product:", err.message);
        res.status(500).json({ error: "Server Error: Could not add product" });
    }
});


// --- 1. READ ALL (For main listing page) ---
router.get('/all', async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- 2. READ SINGLE (For Product Detail page) ---
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });
        res.json(product);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- 3. UPDATE (Edit Ad details or Price) ---
router.put('/update/:id', async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            { $set: req.body }, // Updates only the fields sent in the request
            { new: true }       // Returns the updated document
        );

        if (!updatedProduct) return res.status(404).json({ message: "Product not found" });
        res.status(200).json({ message: "Product updated!", product: updatedProduct });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- 4. DELETE (Remove an Ad) ---
router.delete('/delete/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });
        res.json({ message: "Product deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- 5. SEARCH/FILTER (City + Category Wise) ---
router.get('/search/filter', async (req, res) => {
    try {
        const { city, category } = req.query;
        let query = {};

        if (city) query.city = city;
        if (category) query.category = category;

        const results = await Product.find(query).sort({ createdAt: -1 });
        res.json(results);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});




module.exports = router;