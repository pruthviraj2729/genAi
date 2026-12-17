import express from 'express'

const app = express()

app.get('/name', (req, res) => {

    const hi = req.body
    res.status(200).json({
        message: "pruthvirajjjj"
    })

    
})

// server is not running on new changes use bind mount for this

app.get('/', (req, res) => {
    res.status(200).json({
        message: "Hello  world"
    })
})

export default app