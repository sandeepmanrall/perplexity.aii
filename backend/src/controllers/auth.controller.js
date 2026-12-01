import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken"
import { sendEmail } from "../services/mail.service.js";
import { config } from "../config/config.js"
import redis from "../config/cache.js"

export async function register(req, res) {
    try {

        const { username, email, password } = req.body;

        const isUserAlreadyExists = await userModel.findOne(
            { email }
        )

    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: "User with this email already exists",
            success: false,
            err: "User already exists"
        })
    }

    const user = await userModel.create({ username, email, password })

    const emailVerificationToken = jwt.sign({
        email: user.email,
    }, config.JWT_SECRET)

    await sendEmail({
        to: email,
        subject: "Welcome to Perplexity!",
        html: `
                <p>Hi ${username},</p>
                <p>Thank you for registering at <strong>Perplexity</strong>. We're excited to have you on board!</p>
                <p>Please verify your email address by clicking the link below:</p>
                <a href="http://localhost:3000/api/auth/verify-email?token=${emailVerificationToken}">Verify Email</a>
                <p>If you did not create an account, please ignore this email.</p>
                <p>Best regards,<br>The Perplexity Team</p>
        `
    })

    res.status(201).json({
        message: "User registered successfully",
        success: true,
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    });
} catch (err) {
    console.log(err)
    res.status(500).json({
        message: "Internal server error",
        status: false
    })
}
}

export async function login(req, res) {
    try {

        const { email, password } = req.body;

        const user = await userModel.findOne({ email }).select("+password");

        if (!user) {
            return res.status(400).json({
                message: "Invalid email or password",
                success: false,
                err: "User not found"
            })
        }

        if (!user.password) {
            return res.status(400).json({
                message: "You registered using Google. Please continue with Google sign-in."
            });
        }


        const isPasswordMatch = await user.comparePassword(password);

        if (!isPasswordMatch) {
            return res.status(400).json({
                message: "Invalid email or password",
                success: false,
                err: "Incorrect password"
            })
        }

        if (!user.verified) {
            return res.status(400).json({
                message: "Please verify your email before logging in",
                success: false,
                err: "Email not verified"
            })
        }

        const token = jwt.sign({
            id: user._id,
            username: user.username,
        }, config.JWT_SECRET, { expiresIn: '1d' })

        res.cookie("token", token)

        res.status(200).json({
            message: "Login successful",
            success: true,
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        })
    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: "Invalid server error",
            status: false
        })
    }
}

export async function verifyEmail(req, res) {
    const { token } = req.query;

    try {


        const decoded = jwt.verify(token, process.env.JWT_SECRET);


        const user = await userModel.findOne({ email: decoded.email });

        if (!user) {
            return res.status(400).json({
                message: "Invalid token",
                success: false,
                err: "User not found"
            })
        }

        user.verified = true;

        await user.save();

        const html =
            `
        <h1>Email Verified Successfully!</h1>
        <p>Your email has been verified. You can now log in to your account.</p>
        <a href="http://localhost:3000/login">Go to Login</a>
    `

        return res.send(html);
    } catch (err) {
        return res.status(400).json({
            message: "Invalid or expired token",
            success: false,
        })
    }

}

export async function getMe(req, res) {
    try {
        const userId = req.user.id;

        const user = await userModel.findById(userId).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found",
                success: false,
                err: "User not found"
            })
        }

        res.status(200).json({
            message: "User details fetched successfully",
            success: true,
            user
        })
    } catch (err) {
        res.status(500).json({
            message: "Internal server error",
            status: false
        })
    }
}

export const googleCallback = async (req, res) => {
    try {

        const { id, displayName, emails, photos } = req.user
        const email = emails[0].value
        const displayPic = photos[0].value

        let user = await userModel.findOne({ email })


        if (!user) {
            user = await userModel.create({
                email,
                username: displayName,
                googleId: id,
                profilePic: displayPic
            })
        }

        const token = jwt.sign({
            id: user._id,
            role: user.role

        }, config.JWT_SECRET, {
            expiresIn: "1d"
        })


        // res.cookie("token", token)

        res.cookie("token", token, {
            // httpOnly: true,
            // secure: true,        // ZAROORI: Kyunki Vercel aur Render HTTPS use karte hain
            // sameSite: "none",    // ZAROORI: Yeh browser ko cross-domain cookie allow karne deta hai
            maxAge: 1 * 24 * 60 * 60 * 1000 // 1 din tak login rahega
        });



        return res.redirect(config.NODE_ENV === "production" ? "https://perplexity-aii.vercel.app/" : "http://localhost:5173/");

    } catch (err) {
        console.log(err)
        return res.status(500).json({
            message: "Internal server error",
            status: false
        })
    }
}

export const logout = async (req, res) => {
    try {

        const token = req.cookies.token;

        res.clearCookie("token");

        await redis.set(token, Date.now().toString(), "EX", 24 * 60 * 60)

        return res.status(200).json({
            message: "User logged out successfully",
            success: true
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            message: "Server error during logout",
            success: false
        });
    }
}



