// src/utils/mail.js
import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const { EMAIL_USER, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, REFRESH_TOKEN } = process.env;

// Create transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    type: "OAuth2",
    user: EMAIL_USER,
    clientId: GOOGLE_CLIENT_ID,
    clientSecret: GOOGLE_CLIENT_SECRET,
    refreshToken: REFRESH_TOKEN,
  },
});

// Verify transporter
transporter.verify((error, success) => {
  if (error) console.error("Email transporter error:", error);
  else console.log("Email server ready to send messages");
});

// Send email
export const sendEmail = async (to, subject, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Your App Name" <${EMAIL_USER}>`,
      to,
      subject,
      html,
    });
    console.log("Email sent:", info.messageId);
  } catch (error) {
    console.error("Error sending email:", error);
  }
};

// Send OTP email
export const sendOtpMail = async (to, otp) => {
  await sendEmail(
    to,
    "Reset Your Password",
    `<p>Your OTP for password reset is <b>${otp}</b>. It expires in 5 minutes.</p>`
  );
};
