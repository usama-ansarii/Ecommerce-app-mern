require('dotenv').config();
const nodemailer = require("nodemailer");
const jwt = require("jsonwebtoken");

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: true,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

async function sendPasswordResetEmail(user) {
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '15m' });

    const resetLink = `${process.env.FRONTEND_URL}/newresetPassword?token=${token}`;

    const mailOptions = {
        from: `<${process.env.SMTP_USER}>`,
        to: user.email,
        subject: "Password Reset",
        html: `
            <h3>Password Reset Request</h3>
            <p>Click the link below to reset your password. This link is valid for 15 minutes.</p>
            <a href="${resetLink}">${resetLink}</a>
        `
    };
    console.log(user.email)

    try {
        await transporter.sendMail(mailOptions);
        console.log('Password reset email sent');
    } catch (error) {
        console.error("Failed to send reset email:", error);
    }
}

module.exports = sendPasswordResetEmail;
