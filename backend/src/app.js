import express from "express"
import { config } from "./config/config.js"
import cookieParser from "cookie-parser"
import cors from "cors"
import morgan from "morgan"
import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import authRouter from "./routes/auth.routes.js"
import chatRouter from "./routes/chat.routes.js"
const app = express()

app.set("trust proxy", 1);

app.use(passport.initialize());
app.use(express.json())
app.use(cookieParser())
app.use(morgan("dev"))

app.use(cors({
    origin: "https://perplexity-aii.vercel.app",
    credentials: true
}))

passport.use(new GoogleStrategy({
    clientID: config.GOOGLE_CLIENT_ID,
    clientSecret: config.GOOGLE_CLIENT_SECRET,
    callbackURL: '/api/auth/google/callback',
}, (accessToken, refreshToken, profile, done) => {
    // Here, you would typically find or create a user in your database
    // For this example, we'll just return the profile
    return done(null, profile);
}));





app.use("/api/auth", authRouter)
app.use("/api/chats", chatRouter);


export default app