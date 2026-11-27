import express from 'express'
import cors from 'cors'
import { env } from './config/env.js'
import routes from './routes/index.js'
import { rutaNoEncontrada, errorHandler } from './middlewares/errorHandler.js'

const app = express()

app.use(cors({ origin: env.corsOrigin }))
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ message: 'API funcionando' })
})

app.use('/api', routes)

// Van al final: solo se alcanzan si ninguna ruta respondió
app.use(rutaNoEncontrada)
app.use(errorHandler)

export default app
