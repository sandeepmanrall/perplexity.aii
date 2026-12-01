import { Router } from "express"
import passport from "passport";
import { config } from "../config/config.js"
import { authUser } from "../middleware/auth.middleware.js";
import { register, verifyEmail, login, logout, getMe, googleCallback } from "../controllers/auth.controller.js";
import { registerValidator, loginValidator } from "../validators/auth.validator.js";
const authRouter = Router()


/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public
 * @body { username, email, password }
 */
authRouter.post("/register", registerValidator, register);


/**
 * @route POST /api/auth/login
 * @desc Login user and return JWT token
 * @access Public
 * @body { email, password }
 */
authRouter.post("/login", loginValidator, login)


/**
 * @route GET /api/auth/verify-email
 * @desc Verify user's email address
 * @access Public
 * @query { token }
 */
authRouter.get('/verify-email', verifyEmail)

/**
 * @route GET /api/auth/get-me
 * @desc Get current logged in user's details
 * @access Private
 */
authRouter.get('/get-me', authUser, getMe)

authRouter.post("/logout", authUser, logout)

authRouter.get('/google',
    passport.authenticate('google', { scope: ['profile', 'email'] })
);

// Callback route that Google will redirect to after authentication
authRouter.get('/google/callback',
    passport.authenticate('google', {
        session: false,
        failureRedirect: config.NODE_ENV === "production" ? 'https://perplexity-aii.vercel.app/login' : "http://localhost:5173/login"
    }),
    googleCallback
);




export default authRouter