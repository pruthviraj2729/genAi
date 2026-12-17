import app from "./app/app.js"
import connectDb from "./config/db.js"
import "./config/redis.js"

await connectDb()

app.listen(3000, () => {
    console.log("Server is running on port 3000")
})
