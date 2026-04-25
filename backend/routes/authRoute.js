const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User'); // Check this path!

router.post('/register', async (req, res) => {
    try {
        const { fullName, email, phoneNumber, password } = req.body;

        // 1. Basic Validation
        if (!fullName || !email || !phoneNumber || !password) {
            return res.status(400).json({ message: "Please fill all fields" });
        }

        // 2. Check if user exists
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: "User already exists" });

        // 3. Hash Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 4. Create User
        user = new User({
            fullName,
            email,
            phoneNumber,
            password: hashedPassword
        });

        await user.save();
        res.status(201).json({ message: "User registered successfully!" });

    } catch (err) {
        console.error("Registration Error:", err.message); // This prints the REAL error in your terminal
        res.status(500).json({ error: err.message });
    }


});


router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check if user exists
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid Credentials" });

        // Validate password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid Credentials" });

        // Create Token (Lasts for 1 day)
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.json({
            token,
            user: { id: user._id, fullName: user.fullName, email: user.email }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- 2. READ (Get User Profile) ---
router.get('/profile/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password'); // Don't send password back!
        if (!user) return res.status(404).json({ message: "User not found" });
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- 3. UPDATE (Update User Info) ---
router.put('/update/:id', async (req, res) => {
    try {
        const { fullName, phoneNumber } = req.body;
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            { fullName, phoneNumber },
            { new: true } // Returns the updated document
        ).select('-password');

        res.json(updatedUser);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- 4. DELETE (Remove Account) ---
router.delete('/delete/:id', async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: "User deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;