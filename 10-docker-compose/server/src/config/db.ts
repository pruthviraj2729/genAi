import mongoose from "mongoose"
import ENV from "./env.js"

export default async function () {
    try {
        await mongoose.connect(ENV.MONGO_URL)
        console.log("Connected to MongoDB successfully")
    } catch (error) {
        console.log("Failed to connect to MongoDB:", error)
        console.log("Shutting the server")
        process.exit(1) 
    }
}