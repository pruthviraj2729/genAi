import express from "express";

const app = express()

app.get("/", (req, res) => {
    res.send("surver running successfully")
})
// app.get("/", (req, res) => {
//     res.status(200).json({
//         message: ("server is running successfully")
//     })
// })

export default app