import express from 'express'
import { createServer } from 'node:http'
import { Server } from 'socket.io'


const app = express()
const server = createServer(app)
const io = new Server(server)

app.use(express.static('public'))

app.get('/', (req, res) => {
  return res.sendFile('index.html', { root: 'public' })
})

io.on('connection', (socket) => {
  console.log('A User Connected : ' + socket.id)

  socket.on('message', (msg) => {
    console.log(msg)
    io.emit('message', msg)
  })
})

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000')
})