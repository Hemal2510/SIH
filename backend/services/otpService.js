// Load environment variables from the .env file
require('dotenv').config();

const twilio = require('twilio');
const nodemailer = require('nodemailer');

// --- 1. Initialize API Clients ---
const twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

const nodemailerTransporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: process.env.EMAIL_PORT == 465, // true for port 465, false for others
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// --- 2. OTP Generation (Unchanged) ---
function generateOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// --- 3. Real SMS Sending Function ---
async function sendOtpBySms(phoneNumber, otp) {
    try {
        const message = await twilioClient.messages.create({
            body: `Your verification code for My Awesome App is: ${otp}`,
            from: process.env.TWILIO_PHONE_NUMBER,
            to: phoneNumber
        });
        console.log(`SMS sent successfully. Message SID: ${message.sid}`);
    } catch (error) {
        console.error('Error sending SMS via Twilio:', error);
        throw new Error('Failed to send OTP via SMS.');
    }
}

// --- 4. Real Email Sending Function ---
async function sendOtpByEmail(email, otp) {
    const mailOptions = {
        from: `"My Awesome App" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: 'Your Verification Code',
        text: `Your verification code is: ${otp}`,
        html: `<b>Your verification code is: ${otp}</b><p>This code will expire in 5 minutes.</p>`
    };

    try {
        const info = await nodemailerTransporter.sendMail(mailOptions);
        console.log(`Email sent successfully. Message ID: ${info.messageId}`);
    } catch (error) {
        console.error('Error sending email via Nodemailer:', error);
        throw new Error('Failed to send OTP via Email.');
    }
}

// --- 5. Exports ---
module.exports = {
    generateOtp,
    sendOtpBySms,
    sendOtpByEmail
};

