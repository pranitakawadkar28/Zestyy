import express from "express";
import * as authController from "../controllers/auth.controller.js"; 
import passport from "../config/passport.js"; // ✅ add this

const router = express.Router();

router.post("/signup", authController.signUp);
router.post("/signin", authController.signIn);
router.get("/signout", authController.signOut);
router.post("/send-otp", authController.sendOtp)
router.post("/verify-otp", authController.verifyOtp)
router.post("/reset-password", authController.resetPassword)
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));
// Google OAuth callback
router.get("/google/callback", passport.authenticate("google", { session: false }), authController.googleCallback);

export default router;