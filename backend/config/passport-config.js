const CustomStrategy = require('passport-custom').Strategy;
const User = require('../models/User');
const bcrypt = require('bcrypt');

// This function will be exported and called in server.js
module.exports = function(passport) {

    // --- Strategy 1: Login with Phone Number and OTP ---
    passport.use('phone-otp', new CustomStrategy(
        async (req, done) => {
            const { phoneNumber, otp } = req.body;

            // Basic validation
            if (!phoneNumber || !otp) {
                return done(null, false, { message: 'Phone number and OTP are required.' });
            }

            try {
                // Find user by their phone number
                const user = await User.findOne({ phoneNumber });

                if (!user) {
                    return done(null, false, { message: 'No user found with that phone number.' });
                }

                // Check if OTP matches and has not expired
                if (user.otp !== otp || user.otpExpires < Date.now()) {
                    return done(null, false, { message: 'OTP is incorrect or has expired.' });
                }

                // --- Success ---
                // Clear the OTP fields after successful login
                user.otp = undefined;
                user.otpExpires = undefined;
                await user.save();

                // Pass the authenticated user to the next step
                return done(null, user);
            } catch (error) {
                return done(error); // Handle server errors
            }
        }
    ));

    // --- Strategy 2: Login with Email and OTP ---
    passport.use('email-otp', new CustomStrategy(
        async (req, done) => {
            // This strategy is nearly identical to the phone strategy, but uses email
            const { email, otp } = req.body;

            if (!email || !otp) {
                return done(null, false, { message: 'Email and OTP are required.' });
            }

            try {
                const user = await User.findOne({ email: email.toLowerCase() });

                if (!user) {
                    return done(null, false, { message: 'No user found with that email address.' });
                }

                if (user.otp !== otp || user.otpExpires < Date.now()) {
                    return done(null, false, { message: 'OTP is incorrect or has expired.' });
                }

                user.otp = undefined;
                user.otpExpires = undefined;
                await user.save();

                return done(null, user);
            } catch (error) {
                return done(error);
            }
        }
    ));
    
    // --- Strategy 3: (Optional Bonus) Traditional Username & Password ---
    // This demonstrates how a traditional login strategy would look
    passport.use('local-password', new CustomStrategy(
        async (req, done) => {
            const { username, password } = req.body;
            try {
                const user = await User.findOne({ username });
                if (!user) {
                    return done(null, false, { message: 'Incorrect username.' });
                }
                const isMatch = await bcrypt.compare(password, user.password);
                if (!isMatch) {
                    return done(null, false, { message: 'Incorrect password.' });
                }
                return done(null, user);
            } catch (error) {
                return done(error);
            }
        }
    ));


    // --- Session Management ---
    // Called when a user is authenticated. It saves the user's ID to the session.
    passport.serializeUser((user, done) => {
        done(null, user.id);
    });

    // Called on every subsequent request. It uses the ID from the session to find
    // the user in the database and attach them to the request object (req.user).
    passport.deserializeUser(async (id, done) => {
        try {
            const user = await User.findById(id);
            done(null, user);
        } catch (error) {
            done(error);
        }
    });
};
