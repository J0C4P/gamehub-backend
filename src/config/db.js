import mongoose from 'mongoose'
import { env } from './env.js'

export async function conectarDB() {
  await mongoose.connect(env.mongoUri)
  console.log(`MongoDB conectado: ${mongoose.connection.name}`)
}
