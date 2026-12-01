import dotenv from "dotenv"
dotenv.config()

if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not defined in .env file")
}


if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not defined in .env file")
}

if (!process.env.GOOGLE_CLIENT_ID) {
    throw new Error("GOOGLE_CLIENT_ID is not defined in .env file")
}


if (!process.env.GOOGLE_REFRESH_TOKEN) {
    throw new Error("GOOGLE_REFRESH_TOKEN is not defined in .env file")
}

if (!process.env.GOOGLE_CLIENT_SECRET) {
    throw new Error("GOOGLE_CLIENT_SECRET is not defined in .env file")
}

if (!process.env.GOOGLE_USER) {
    throw new Error("GOOGLE_USER is not defined in .env file")
}


if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined in .env file")
}

if (!process.env.REDIS_HOST) {
    throw new Error("REDIS_HOST is not defined in .env file")
}
if (!process.env.REDIS_PORT) {
    throw new Error("REDIS PORT is not defined in .env file")
}
if (!process.env.REDIS_PASSWORD) {
    throw new Error("REDIS_PASSWORD is not defined in .env file")
}

if (!process.env.GOOGLE_GEMINI_API_KEY) {
    throw new Error("GOOGLE_GEMINI_API_KEY is not defined in .env file")
}

if (!process.env.MISTRAL_API_KEY) {
    throw new Error("MISTRAL_API_KEY is not defined in .env file")
}

if (!process.env.TAVILY_API_KEY) {
    throw new Error("TAVILY_API_KEY is not defined in .env file")
}
if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is not defined in .env file")
}

export const config = {
    MONGO_URI: process.env.MONGO_URI,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_REFRESH_TOKEN: process.env.GOOGLE_REFRESH_TOKEN,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
    GOOGLE_USER: process.env.GOOGLE_USER,
    JWT_SECRET: process.env.JWT_SECRET,
    NODE_ENV: process.env.NODE_ENV || "development",
    REDIS_HOST: process.env.REDIS_HOST,
    REDIS_PORT: process.env.REDIS_PORT,
    REDIS_PASSWORD: process.env.REDIS_PASSWORD,
    GOOGLE_GEMINI_API_KEY: process.env.GOOGLE_GEMINI_API_KEY,
    MISTRAL_API_KEY: process.env.MISTRAL_API_KEY,
    TAVILY_API_KEY: process.env.TAVILY_API_KEY,
    GROQ_API_KEY: process.env.GROQ_API_KEY,
}