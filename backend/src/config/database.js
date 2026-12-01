import mongoose from "mongoose"
import { config } from "./config.js"
async function connectToDB() {
    try {
        await mongoose.connect(config.MONGO_URI)
        console.log("connected to mongoDB")
    } catch (err) {
        console.log("failed to connect to mongoDB", err)
    }
}

export default connectToDB