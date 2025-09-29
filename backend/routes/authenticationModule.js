const express = require('express');
const passport = require('passport');
const User = require('../models/User');
const otpService = require('../services/otpService');

const router = express.Router();

// --- 1. User Registration ---
// Path: POST /api/auth/register
router.post('/register', async (req, res) => {
    const { username, password, email, phoneNumber } = req.body;

    // Basic validation
    if (!username || !password || (!email && !phoneNumber)) {
        return res.status(400).json({ message: 'Username, password, and either email or phone number are required.' });
    }

    try {
        // Check if user already exists
        const existingUser = await User.findOne({
            $or: [{ username }, { email }, { phoneNumber }]
        });

        if (existingUser) {
            return res.status(409).json({ message: 'Username, email, or phone number already exists.' });
        }

        // Create a new user instance
        const newUser = new User({
            username,
            password, // Password will be hashed by the 'pre-save' hook in the model
            email: email ? email.toLowerCase() : null,
            phoneNumber
        });

        // Save the user to the database
        await newUser.save();
        res.status(201).json({ message: 'User registered successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Server error during registration.', error: error.message });
    }
});


// --- 2. Request OTP (Login Step 1) ---
// Path: POST /api/auth/request-otp
router.post('/request-otp', async (req, res) => {
    const { email, phoneNumber } = req.body;

    if (!email && !phoneNumber) {
        return res.status(400).json({ message: 'Please provide an email or phone number.' });
    }

    try {
        // Determine if login is via email or phone
        const findCriteria = email ? {email: email.toLowerCase() } : { phoneNumber };
        const user = await User.findOne(findCriteria);

        if (!user) {
            return res.status(404).json({ message: 'User not found.' });
        }

        // Generate OTP and set expiration (e.g., 5 minutes from now)
        const otp = otpService.generateOtp();
        user.otp = otp;
        user.otpExpires = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes
        await user.save();

        // Send the OTP (simulated)
        if (email) {
            await otpService.sendOtpByEmail(email, otp);
        } else {
            await otpService.sendOtpBySms(phoneNumber, otp);
        }

        res.status(200).json({ message: `OTP sent successfully to ${email || phoneNumber}` });
    } catch (error) {
        res.status(500).json({ message: 'Server error.', error: error.message });
    }
});


// --- 3. Verify OTP and Login (Login Step 2) ---
// This route uses Passport to handle the actual authentication.
// Path: POST /api/auth/verify-otp
router.post('/verify-otp', (req, res, next) => {
    // Determine which strategy to use based on the input
    const strategy = req.body.email ? 'email-otp' : 'phone-otp';

    passport.authenticate(strategy, (err, user, info) => {
        if (err) {
            return next(err); // Handle server errors
        }
        if (!user) {
            // Authentication failed, send back the info message (e.g., 'Incorrect OTP')
            return res.status(401).json({ message: info.message || 'Authentication failed.' });
        }
        // --- Success ---
        // Manually log the user in to establish a session
        req.logIn(user, (err) => {
            if (err) {
                return next(err);
            }
            return res.status(200).json({ message: 'Login successful!', user: { id: user.id, username: user.username } });
        });
    })(req, res, next); // This is required for custom callbacks in Passport
});


// --- 4. Logout ---
// Path: POST /api/auth/logout
router.post('/logout', (req, res, next) => {
    req.logout((err) => {
        if (err) { return next(err); }
        res.status(200).json({ message: 'Logged out successfully.' });
    });
});


// --- 5. Protected Route Example ---
// Path: GET /api/auth/profile
// This is an example of a route that only logged-in users can access.
router.get('/profile', (req, res) => {
    // req.isAuthenticated() is a Passport function that returns true if a user is logged in
    if (req.isAuthenticated()) {
        // req.user contains the deserialized user object from the session
        res.status(200).json({
            message: 'You are authenticated!',
            user: {
                id: req.user.id,
                username: req.user.username,
                email: req.user.email,
                phoneNumber: req.user.phoneNumber
            }
        });
    } else {
        res.status(401).json({ message: 'You are not authorized to view this page.' });
    }
});

module.exports = router;
