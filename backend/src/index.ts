import express from 'express'

const server = express()
server.use(express.json())


server.listen(process.env.BACKEND_PORT, () => {
    console.log("Server started!")
})