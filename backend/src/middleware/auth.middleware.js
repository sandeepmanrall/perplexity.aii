import jwt from "jsonwebtoken";
import redis from "../config/cache.js"



export async function authUser(req, res, next) {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                message: "Unauthorized",
                success: false,
                err: "No token provided"
            })
        }

        const isTokenBlacklisted = await redis.get(token)
        console.log(isTokenBlacklisted)

        if (isTokenBlacklisted) {

            return res.status(401).json({
                message: "Invalid token",
                success: false

            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();

    } catch (err) {
        return res.status(401).json({
            message: "Unauthorized",
            success: false,
            err: "Invalid token"
        })
    }

}