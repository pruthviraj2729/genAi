import { Redis } from "ioredis"
import ENV from "./env.js"

const redis = new Redis(ENV.REDIS_URL)

redis.once("connect" ,() => {
    console.log("Connected to redis successfully")
})

redis.on("connecting" ,() => {
    console.log("Connecting to Redis...")
})

redis.on("error", (error) => {
    console.log("Redis error:", error)
})

export default redis