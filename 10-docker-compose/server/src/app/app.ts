import express from "express"
import morgan from "morgan"
import sendResponse from "../utils/response.utils"


const app = express()

app.use(morgan("dev"))
app.use(express.json())

app.get('/api/health', (req, res) => {
    sendResponse(res, 200, "ok")
})

export default app