import express from 'express'
import { cardsRouter } from './routers/cards.router'

const server = express()
server.use(express.json())

server.use('/cards',cardsRouter)


server.listen(process.env.BACKEND_PORT, () => {
    console.log("Server started!")
})